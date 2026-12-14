"""Local web application for PQViewer."""

from __future__ import annotations

from contextlib import asynccontextmanager
import os
from pathlib import Path, PurePosixPath
import secrets
from tempfile import TemporaryDirectory
from threading import RLock
from typing import Any, Callable, Literal, Mapping

from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import PlainTextResponse, Response
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from starlette.concurrency import run_in_threadpool
from starlette.datastructures import UploadFile
from starlette.exceptions import HTTPException as StarletteHTTPException
from starlette.formparsers import MultiPartException, MultiPartParser

from .analysis import register_analysis_routes
from ._terminal import event_log
from .data import EmptyTrajectoryDataset
from .delivery import FastDelivery
from .packet import encode_frame
from .recipe import recipe_copy
from .sources import RunDataset, open_run_dataset


# Phones over a VPN pause often; reconnecting costs a full round trip.
KEEP_ALIVE_SECONDS = 75
TRAJECTORY_ENV = "PQVIEWER_TRAJECTORY"
ENERGY_ENV = "PQVIEWER_ENERGY"
INFO_ENV = "PQVIEWER_INFO"
FORCES_ENV = "PQVIEWER_FORCES"
VELOCITIES_ENV = "PQVIEWER_VELOCITIES"
CHARGES_ENV = "PQVIEWER_CHARGES"
MOLDESCRIPTOR_ENV = "PQVIEWER_MOLDESCRIPTOR"
TOPOLOGY_ENV = "PQVIEWER_TOPOLOGY"
RECIPE_ENV = "PQVIEWER_RECIPE"

MAX_UPLOAD_FILES = 8
MAX_UPLOAD_FILE_BYTES = 2 * 1024**3
MAX_UPLOAD_TOTAL_BYTES = 4 * 1024**3
UPLOAD_CHUNK_BYTES = 1024**2
DATASET_GENERATION_FIELD = "dataset_generation"
STALE_DATASET_DETAIL = "Trajectory changed. Reload the manifest."

_UPLOAD_FIELDS = {
    "files",
    "input",
    "trajectory",
    "forces",
    "velocities",
    "charges",
    "energy",
    "info",
    "moldescriptor",
    "topology",
}
_UPLOAD_EXTENSIONS = {
    "input": (".in",),
    "trajectory": (
        ".extended.xyz",
        ".extxyz",
        ".xyz",
        ".traj",
        ".rst",
        ".cif",
        ".pdb",
        ".vasp",
        ".poscar",
        ".contcar",
        ".cube",
    ),
    "forces": (".force", ".frc", ".forces"),
    "velocities": (".vel", ".velocs", ".velocity"),
    "charges": (".charge", ".chrg", ".charges"),
    "energy": (".en",),
    "info": (".info",),
}


class _OpenServerFile(BaseModel):
    path: str


def _browse_path(root: Path, name: str) -> Path:
    relative = Path(name)
    if relative.is_absolute() or any(part.startswith(".") for part in relative.parts) or "\0" in name:
        raise ValueError("Choose a path inside the launch folder.")
    path = (root / relative).resolve()
    if not path.is_relative_to(root) or any(part.startswith(".") for part in path.relative_to(root).parts):
        raise ValueError("Choose a path inside the launch folder.")
    return path


def _is_openable(name: str) -> bool:
    lowered = name.lower()
    return lowered in {"poscar", "contcar"} or lowered.endswith(
        _UPLOAD_EXTENSIONS["trajectory"] + _UPLOAD_EXTENSIONS["input"]
    )


def _browse_entries(root: Path, folder: Path) -> list[dict[str, Any]]:
    entries = []
    for child in folder.iterdir():
        if child.name.startswith("."):
            continue
        try:
            target = _browse_path(root, str(child.relative_to(root)))
            directory = target.is_dir()
            if directory or (
                _is_openable(child.name) and _is_openable(target.name) and target.is_file()
            ):
                entries.append({"name": child.name, "directory": directory})
        except (OSError, RuntimeError, ValueError):
            continue
    return sorted(entries, key=lambda entry: (not entry["directory"], entry["name"].casefold()))


class _UploadLimitExceeded(MultiPartException):
    """Raised while parsing an oversized multipart upload."""


class _LimitedMultiPartParser(MultiPartParser):
    """Enforce file limits while the request stream is parsed."""

    def __init__(
        self,
        *args: Any,
        max_file_bytes: int,
        max_total_bytes: int,
        **kwargs: Any,
    ) -> None:
        super().__init__(*args, **kwargs)
        self.max_file_bytes = max_file_bytes
        self.max_total_bytes = max_total_bytes
        self._current_file_bytes = 0
        self._total_file_bytes = 0

    def on_part_begin(self) -> None:
        super().on_part_begin()
        self._current_file_bytes = 0

    def on_part_data(self, data: bytes, start: int, end: int) -> None:
        if self._current_part.file is not None:
            chunk_bytes = end - start
            self._current_file_bytes += chunk_bytes
            self._total_file_bytes += chunk_bytes
            if self._current_file_bytes > self.max_file_bytes:
                raise _UploadLimitExceeded("Upload file is too large")
            if self._total_file_bytes > self.max_total_bytes:
                raise _UploadLimitExceeded("Upload is too large")
        super().on_part_data(data, start, end)


class SPAStaticFiles(StaticFiles):
    """Serve the SPA entry point for browser-side routes."""

    async def get_response(self, path: str, scope: dict[str, Any]) -> Response:
        try:
            response = await super().get_response(path, scope)
        except StarletteHTTPException as error:
            if error.status_code != 404:
                raise
            response = None

        if response is not None and response.status_code != 404:
            return response
        if not self._is_browser_route(path, scope):
            if response is not None:
                return response
            raise StarletteHTTPException(status_code=404)
        return await super().get_response("index.html", scope)

    @staticmethod
    def _is_browser_route(path: str, scope: dict[str, Any]) -> bool:
        if scope["method"] not in {"GET", "HEAD"}:
            return False
        if path == "api" or path.startswith("api/"):
            return False
        return not PurePosixPath(path).suffix


def create_app(
    trajectory_path: Any | None = None,
    *,
    energy_path: str | Path | None = None,
    info_path: str | Path | None = None,
    forces_path: str | Path | None = None,
    velocities_path: str | Path | None = None,
    charges_path: str | Path | None = None,
    moldescriptor_path: str | Path | None = None,
    topology_path: str | Path | None = None,
    dataset: Any | None = None,
    initial_recipe: Mapping[str, Any] | None = None,
    frame_encoder: Callable[[Any], bytes] = encode_frame,
    static_dir: str | Path | None = None,
    browse_root: str | Path | None = None,
) -> FastAPI:
    """Create an application with optional initial data."""

    if dataset is None:
        sidecar_paths = (
            energy_path,
            info_path,
            forces_path,
            velocities_path,
            charges_path,
            moldescriptor_path,
            topology_path,
        )
        if trajectory_path is None and any(path is not None for path in sidecar_paths):
            raise ValueError("Sidecar files require an initial trajectory.")
        dataset = (
            open_run_dataset(
                trajectory_path,
                energy_path=energy_path,
                info_path=info_path,
                forces_path=forces_path,
                velocities_path=velocities_path,
                charges_path=charges_path,
                moldescriptor_path=moldescriptor_path,
                topology_path=topology_path,
            )
            if trajectory_path is not None
            else EmptyTrajectoryDataset()
        )

    @asynccontextmanager
    async def lifespan(app: FastAPI):
        try:
            yield
        finally:
            _cleanup_upload(app)

    application = FastAPI(title="PQViewer", lifespan=lifespan)
    application.add_middleware(FastDelivery)
    application.state.dataset = dataset
    application.state.source_stamp = _source_stamp(dataset)
    application.state.dataset_lock = RLock()
    application.state.dataset_generation = _new_dataset_generation()
    application.state.upload_temp = None
    application.state.open_generation = 0
    application.state.initial_recipe = recipe_copy(initial_recipe)

    @application.get("/api/health")
    def health() -> dict[str, str]:
        return {"status": "ok"}

    @application.get("/api/manifest")
    def manifest(response: Response) -> dict[str, Any]:
        response.headers["Cache-Control"] = "no-store"
        with application.state.dataset_lock:
            return _manifest_with_generation(
                application.state.dataset.manifest(),
                application.state.dataset_generation,
            )

    @application.get("/api/initial-recipe")
    def initial_recipe(response: Response) -> dict[str, Any] | None:
        response.headers["Cache-Control"] = "no-store"
        return recipe_copy(application.state.initial_recipe)

    @application.get("/api/frames/{frame_index}")
    def frame(
        frame_index: int,
        dataset_generation: str | None = None,
        coordinates: Literal["source", "unwrapped"] = "source",
    ) -> Response:
        try:
            with application.state.dataset_lock:
                if (
                    dataset_generation is not None
                    and dataset_generation != application.state.dataset_generation
                ):
                    raise HTTPException(
                        status_code=409,
                        detail=STALE_DATASET_DETAIL,
                    )
                generation = application.state.dataset_generation
                if coordinates == "source":
                    value = application.state.dataset.get_frame(frame_index)
                else:
                    value = application.state.dataset.get_frame(
                        frame_index,
                        coordinates=coordinates,
                    )
        except IndexError as error:
            raise HTTPException(status_code=404, detail="Frame not found.") from error

        return Response(
            frame_encoder(value),
            media_type="application/octet-stream",
            # Lets a frame fetched before the manifest prove which dataset it is from.
            headers={"Cache-Control": "no-store", "X-Dataset-Generation": generation},
        )

    @application.post("/api/refresh")
    def refresh(
        response: Response, watch_generation: str | None = None
    ) -> Any:
        response.headers["Cache-Control"] = "no-store"
        log = event_log(application)
        try:
            with application.state.dataset_lock:
                current = application.state.dataset
                generation = application.state.dataset_generation
                if watch_generation is not None and watch_generation != generation:
                    return _manifest_with_generation(current.manifest(), generation)
                stamp = _source_stamp(current)
                if watch_generation is not None and stamp == application.state.source_stamp:
                    return Response(status_code=204, headers={"Cache-Control": "no-store"})
                added_frames = current.refresh()
                application.state.source_stamp = stamp
                application.state.dataset_generation = _new_dataset_generation()
                refreshed_manifest = _manifest_with_generation(
                    current.manifest(),
                    application.state.dataset_generation,
                )
        except Exception as error:
            log.error("Refresh failed: %s", error)
            raise
        if added_frames:
            log.info(
                "Added %s frame%s (%s total)",
                added_frames,
                "" if added_frames == 1 else "s",
                refreshed_manifest["frame_count"],
            )
        else:
            log.debug("No new frames")
        refreshed_manifest["added_frames"] = added_frames
        response.headers["Cache-Control"] = "no-store"
        return refreshed_manifest

    launch_folder = Path(browse_root).resolve() if browse_root is not None else None

    @application.get("/api/open/folder")
    def browse_folder(response: Response, path: str = "") -> dict[str, Any]:
        response.headers["Cache-Control"] = "no-store"
        if launch_folder is None:
            return {"entries": None}
        try:
            folder = _browse_path(launch_folder, path)
            return {"entries": _browse_entries(launch_folder, folder)}
        except (OSError, RuntimeError, ValueError) as error:
            raise HTTPException(status_code=400, detail="Could not browse that folder.") from error

    def claim_open() -> int:
        with application.state.dataset_lock:
            application.state.open_generation += 1
            return application.state.open_generation

    @application.post("/api/open/server")
    def open_server_file(selection: _OpenServerFile, response: Response) -> dict[str, Any]:
        if launch_folder is None:
            raise HTTPException(status_code=404, detail="Launch folder browsing is unavailable.")
        generation = claim_open()
        try:
            path = _browse_path(launch_folder, selection.path)
            if not path.is_file() or not _is_openable(path.name):
                raise ValueError("Choose a supported structure, trajectory, or PQ input.")
            candidate = open_run_dataset(path, allowed_root=launch_folder)
            opened_manifest = candidate.manifest()
        except Exception as error:
            event_log(application).warning("Could not open server file: %s", error)
            raise HTTPException(
                status_code=400,
                detail="Could not open that file. Check that its run files are inside the launch folder.",
            ) from error
        return finish_open(candidate, opened_manifest, generation, response)

    @application.post("/api/open")
    async def open_dataset(request: Request, response: Response) -> dict[str, Any]:
        log = event_log(application)
        generation = claim_open()
        form = None
        try:
            parser = _LimitedMultiPartParser(
                request.headers,
                request.stream(),
                max_files=MAX_UPLOAD_FILES,
                max_fields=0,
                max_part_size=UPLOAD_CHUNK_BYTES,
                max_file_bytes=MAX_UPLOAD_FILE_BYTES,
                max_total_bytes=MAX_UPLOAD_TOTAL_BYTES,
            )
            form = await parser.parse()
            uploads = _uploaded_files(form.multi_items())
            temporary = TemporaryDirectory(prefix="pqviewer-upload-")
            try:
                paths = await _store_uploads(uploads, Path(temporary.name))
                candidate, opened_manifest = await run_in_threadpool(
                    _open_uploaded_dataset,
                    paths,
                )
            except BaseException:
                temporary.cleanup()
                raise
        except _UploadLimitExceeded as error:
            log.warning("Upload rejected: %s", error.message)
            raise HTTPException(status_code=413, detail=error.message) from error
        except MultiPartException as error:
            log.warning("Upload rejected: %s", error.message)
            raise HTTPException(status_code=400, detail=error.message) from error
        except HTTPException as error:
            log.warning("Upload rejected: %s", error.detail)
            raise
        except ValueError as error:
            log.warning("Upload rejected: %s", error)
            raise HTTPException(status_code=400, detail=str(error)) from error
        except Exception as error:
            log.warning("Could not open files: %s", error)
            raise HTTPException(
                status_code=400,
                detail=f"Could not open files: {error}",
            ) from error
        finally:
            if form is not None:
                await form.close()

        return finish_open(candidate, opened_manifest, generation, response, temporary)

    def finish_open(
        candidate: RunDataset,
        opened_manifest: dict[str, Any],
        generation: int,
        response: Response,
        temporary: TemporaryDirectory | None = None,
    ) -> dict[str, Any]:
        log = event_log(application)
        with application.state.dataset_lock:
            if generation != application.state.open_generation:
                if temporary is not None:
                    temporary.cleanup()
                log.debug("Open superseded by a newer open request")
                raise HTTPException(
                    status_code=409,
                    detail="A newer open request superseded this one.",
                )
            previous_temp = application.state.upload_temp
            application.state.dataset = candidate
            application.state.source_stamp = _source_stamp(candidate)
            application.state.dataset_generation = _new_dataset_generation()
            application.state.upload_temp = temporary
            application.state.initial_recipe = None
            opened_manifest = _manifest_with_generation(
                opened_manifest,
                application.state.dataset_generation,
            )
        if previous_temp is not None:
            previous_temp.cleanup()
        log.info(
            "Opened %s (atoms: %s, frames: %s)",
            opened_manifest["name"],
            opened_manifest.get("topology", {}).get("atom_count", 0),
            opened_manifest["frame_count"],
        )
        response.headers["Cache-Control"] = "no-store"
        return opened_manifest

    register_analysis_routes(application)

    frontend = (
        Path(static_dir)
        if static_dir is not None
        else Path(__file__).with_name("static")
    )
    if (frontend / "index.html").is_file():
        application.mount("/", SPAStaticFiles(directory=frontend, html=True), name="frontend")
    else:

        @application.get("/", include_in_schema=False)
        def missing_frontend() -> PlainTextResponse:
            return PlainTextResponse(
                "PQViewer frontend is not built.",
                status_code=503,
            )

    return application


def _source_stamp(dataset: object) -> dict[Path, tuple[int, ...] | None]:
    if not isinstance(dataset, RunDataset):
        return {}
    paths = {
        path
        for segment in dataset.segments
        for path in (segment.path, *(segment.files or {}).values())
        if path is not None
    }
    stamp: dict[Path, tuple[int, ...] | None] = {}
    for path in paths:
        try:
            info = path.stat()
        except FileNotFoundError:
            stamp[path] = None
        else:
            stamp[path] = (info.st_dev, info.st_ino, info.st_size, info.st_mtime_ns, info.st_ctime_ns)
    return stamp


def _new_dataset_generation() -> str:
    return secrets.token_urlsafe(18)


def _manifest_with_generation(
    manifest: dict[str, Any],
    generation: str,
) -> dict[str, Any]:
    result = dict(manifest)
    result[DATASET_GENERATION_FIELD] = generation
    return result


def create_app_from_env(*, browse_root: Path | None = None) -> FastAPI:
    """Create the application configured by the CLI environment."""

    trajectory_path = os.environ.get(TRAJECTORY_ENV) or None
    initial_recipe = None
    recipe_dataset = None
    recipe_path = os.environ.get(RECIPE_ENV)
    if recipe_path:
        from .recipe import open_figure_recipe_dataset

        initial_recipe, recipe_dataset = open_figure_recipe_dataset(recipe_path)
        trajectory_path = None
    return create_app(
        trajectory_path,
        energy_path=os.environ.get(ENERGY_ENV),
        info_path=os.environ.get(INFO_ENV),
        forces_path=os.environ.get(FORCES_ENV),
        velocities_path=os.environ.get(VELOCITIES_ENV),
        charges_path=os.environ.get(CHARGES_ENV),
        moldescriptor_path=os.environ.get(MOLDESCRIPTOR_ENV),
        topology_path=os.environ.get(TOPOLOGY_ENV),
        dataset=recipe_dataset,
        initial_recipe=initial_recipe,
        browse_root=browse_root,
    )


def _uploaded_files(items: list[tuple[str, Any]]) -> dict[str, UploadFile]:
    uploads: dict[str, UploadFile] = {}
    for field, value in items:
        if field not in _UPLOAD_FIELDS:
            raise ValueError(f"Unknown upload field: {field}")
        if not isinstance(value, UploadFile):
            raise ValueError(f"Upload field {field} must be a file")
        role = _classify_upload(value.filename) if field == "files" else field
        if role in uploads:
            raise ValueError(f"More than one {role} file was provided")
        uploads[role] = value
    if "trajectory" not in uploads:
        if "input" not in uploads:
            raise ValueError("A trajectory or PQ input file is required")
    if "info" in uploads and "energy" not in uploads:
        raise ValueError("An info file requires an energy file")
    return uploads


def _classify_upload(filename: str | None) -> str:
    name = _safe_name(filename)
    lowered = name.lower()
    if lowered in {"poscar", "contcar"}:
        return "trajectory"
    for role, extensions in _UPLOAD_EXTENSIONS.items():
        if any(lowered.endswith(extension) for extension in extensions):
            return role
    if lowered.endswith((".top", ".topology")):
        return "topology"
    if "moldescriptor" in lowered or lowered.endswith((".mol", ".moldescriptor")):
        return "moldescriptor"
    raise ValueError(f"Unsupported upload file: {name}")


async def _store_uploads(
    uploads: dict[str, UploadFile],
    directory: Path,
) -> dict[str, Path]:
    names: set[str] = set()
    paths: dict[str, Path] = {}
    total = 0
    trajectory = uploads.get("trajectory")
    trajectory_stem = (
        _validated_stem(
            "trajectory",
            _safe_name(trajectory.filename),
        )
        if trajectory is not None
        else None
    )

    for field, upload in uploads.items():
        name = _safe_name(upload.filename)
        stem = _validated_stem(field, name)
        if (
            trajectory_stem is not None
            and field in {"forces", "velocities", "charges", "energy", "info"}
        ):
            if stem.casefold() != trajectory_stem.casefold():
                raise ValueError(f"{field} file must match the trajectory name")
        normalized_name = name.casefold()
        if normalized_name in names:
            raise ValueError(f"Duplicate upload filename: {name}")
        names.add(normalized_name)

        target = directory / name
        written = 0
        with target.open("xb") as handle:
            while chunk := await upload.read(UPLOAD_CHUNK_BYTES):
                written += len(chunk)
                total += len(chunk)
                if written > MAX_UPLOAD_FILE_BYTES:
                    raise HTTPException(status_code=413, detail=f"{field} file is too large")
                if total > MAX_UPLOAD_TOTAL_BYTES:
                    raise HTTPException(status_code=413, detail="Upload is too large")
                handle.write(chunk)
        paths[field] = target
    return paths


def _open_uploaded_dataset(
    paths: dict[str, Path],
) -> tuple[RunDataset, dict[str, Any]]:
    candidate = open_run_dataset(
        paths.get("input") or paths["trajectory"],
        energy_path=paths.get("energy"),
        info_path=paths.get("info"),
        forces_path=paths.get("forces"),
        velocities_path=paths.get("velocities"),
        charges_path=paths.get("charges"),
        moldescriptor_path=paths.get("moldescriptor"),
        topology_path=paths.get("topology"),
        allowed_root=(
            paths["input"].parent if paths.get("input") is not None else None
        ),
    )
    return candidate, candidate.manifest()


def _safe_name(filename: str | None) -> str:
    name = PurePosixPath((filename or "").replace("\\", "/")).name
    if not name or name in {".", ".."} or len(name.encode("utf-8")) > 255:
        raise ValueError("Upload filename is invalid")
    if any(ord(character) < 32 for character in name):
        raise ValueError("Upload filename is invalid")
    return name


def _validated_stem(field: str, filename: str) -> str:
    extensions = _UPLOAD_EXTENSIONS.get(field)
    if extensions is None:
        return Path(filename).stem
    lowered = filename.lower()
    if field == "trajectory" and lowered in {"poscar", "contcar"}:
        return filename
    for extension in extensions:
        if lowered.endswith(extension):
            return filename[: -len(extension)]
    expected = ", ".join(extensions)
    raise ValueError(f"{field} file must use one of: {expected}")


def _cleanup_upload(application: FastAPI) -> None:
    temporary = getattr(application.state, "upload_temp", None)
    if temporary is not None:
        temporary.cleanup()
        application.state.upload_temp = None
