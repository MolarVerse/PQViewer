import { appApi, runEmbedded } from "./runEmbed";
import { FolderOpen, Image, Toolbox, Trash2 } from "lucide-react";
import {
  AppHeader,
  AutoRefreshButton,
  HeaderStatus,
  HelpButton,
  SearchTrigger,
  ThemeToggle,
  useHealthProbe,
  useResolvedScheme,
} from "@molarverse/pq-design";
import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from "react";
import {
  DatasetChangedError,
  frameArray,
  FrameCache,
  getFrame,
  getInitialRecipe,
  getManifest,
  watchTrajectory,
  getSelectedPositions,
  isStaticDemoMode,
  normalizeSeries,
  openFiles,
  openServerFile,
  runRdfAnalysis,
} from "./api";
import type { RdfAnalysisResult } from "./api";
import { MeasurementPlot, PlotShelf } from "./MeasurementPlot";
import {
  calculateMeasurementComparison,
  calculateMeasurementSeries,
  measurementComparisonPlotData,
  measurementSeriesCsv,
  measurementSeriesPdf,
  measurementSeriesSvg,
  plotShelfCsv,
  plotShelfPdf,
  plotShelfSvg,
} from "./measurementSeries";
import type { MeasurementSeriesProgress } from "./measurementSeries";
import {
  cloneFigureRecipe,
  figureFrameFingerprint,
  figureSourceFromManifest,
  parseFigureRecipe,
  parseFigureRecipeJson,
  recipeMatchesManifestSource,
  sameFrameKey,
  stringifyFigureRecipe,
} from "./figureRecipe";
import type {
  FigureAnnotation,
  FigureOutput,
  FigureRecipe,
} from "./figureRecipe";
import {
  hasFrameCell,
  MoleculeScene,
  POLYHEDRA_REQUIREMENT,
  sceneCapabilities,
} from "./RendererScene";
import type {
  TrajectoryOverlays,
  FigureExportOptions,
  MoleculeSceneHandle,
  RenderedSceneInfo,
  ViewPreset,
} from "./RendererScene";
import { RdfSetup } from "./RdfSetup";
import type {
  AnalysisSelectionOption,
  RdfSetupValue,
} from "./RdfSetup";
import {
  advanceFrameIndex,
  resolveVimNavigation,
  shortcutLabelsForPlatform,
} from "./keyboard";
import type { VimNavigationAction, VimPrefix } from "./keyboard";
import { Icon } from "./Icon";
import { CommandPalette, OpenDialog, ShortcutSheet } from "./WorkspaceDialogs";
import type { CommandAction } from "./WorkspaceDialogs";
import { restoreFocusWhenAvailable } from "./workspaceFocus";
import type { FocusTarget } from "./workspaceFocus";
import { updateSceneSelection } from "./selection";
import { prepareTopology } from "./scene/model";
import type { PreparedTopology } from "./scene/model";
import {
  cloneSelections,
  createNamedSelection,
  createSelectionTopology,
  ELEMENT_NAMES,
  ELEMENT_SYMBOLS,
  mergeSelections,
  parseWithinSelectionCommand,
  parseAtomJumpCommand,
  replaceSelections,
  SelectionIndex,
} from "./scientificSelection";
import {
  frameToExtxyz,
  updateAtomElement,
  updateAtomPosition,
  updateCell,
} from "./structureEditing";
import type {
  NamedSelection,
  SceneSelectionContext,
  ScientificSelectionScope,
  SelectionTopology,
} from "./scientificSelection";
import {
  DEFAULT_PLAYBACK_FPS,
  playbackPrefetchIndices,
  playbackTimerDelay,
  runScheduledPlaybackTick,
  schedulePlaybackFrame,
} from "./trajectory";
import type { PlaybackDirection, PlaybackMode } from "./trajectory";
import {
  frameMark,
  frameMarkLabel,
  initialTrajectoryStudyState,
  trajectoryStudyReducer,
} from "./trajectoryStudy";
import type { TrackingMode } from "./trajectoryStudy";
import {
  MAX_TRACKED_SELECTIONS,
  trackingFrameIndices,
  trackingFrameMismatch,
  trajectoryOverlaysFromPositions,
} from "./trajectoryTracking";
import type {
  AtomSelection,
  CellOffset,
  DisplaySeries,
  FrameData,
  Manifest,
  RepresentationMode,
  ScenePresentation,
} from "./types";
import {
  cloneFigureAnnotations,
  cloneFigureOutput,
  downloadBlob,
  figureFileName,
  figureRecipeFileName,
  isHeadlessFigureMode,
} from "./app/figureFiles";
import {
  atomCountLabel,
  atomSelectionLabel,
  atomSymbol,
  formatNumber,
  frameCountLabel,
  frameDraftKey,
  measurementFileName,
  measurementUnitLabel,
  message,
  normalizeName,
  noticeDurationMs,
  plotFileName,
  representationLabel,
  scopeLabel,
  structureFileName,
} from "./app/format";
import {
  browserPlatform,
  initialVimMode,
  isActivationTarget,
  isTextEditingTarget,
} from "./app/keyboard";
import {
  comparisonPlaceholder,
  propertyPlotData,
  rdfPlaceholder,
  rdfPlotData,
} from "./app/plotData";
import type { RdfPlotContext } from "./app/plotData";
import {
  canUseRepeatCounts,
  cellOriginForFrame,
  compatibleManifestGrowth,
  defaultPeriodicPresentation,
  defaultPresentation,
  initialPresentation,
  repeatImages,
  sameCellOrigin,
  selectedProfilePresentation,
  shouldNormalizePolyhedra,
  structureHasChainColor,
  structureHasHydrogens,
  structureHasResidueColor,
  usesPeriodicFigureContext,
} from "./app/presentationProfiles";
import type { SceneProfile } from "./app/presentationProfiles";
import {
  atomSelectionKey,
  formulaForSelections,
  largestCompatibleMeasurementGroup,
  measurementPbc,
  measurementSelectionTitle,
  positionsForSelections,
  sameAtomSelectionValue,
  sameSelectionList,
  selectedPosition,
  uniqueAtomIndices,
} from "./app/selectionHelpers";
import type { PinnedMeasurement } from "./app/types";
import { AnalyzePanel } from "./panels/AnalyzePanel";
import { FigureSheet } from "./panels/FigureSheet";
import { Inspector } from "./panels/Inspector";
import { CanvasControls, CenteredState, DropOverlay } from "./panels/primitives";
import { ElementColors, ScenePanel } from "./panels/ScenePanel";
import { PinnedMeasurements, SelectionBar } from "./panels/SelectionBar";
import { StructurePanel } from "./panels/StructurePanel";
import { Timeline } from "./panels/Timeline";

type LoadState = "loading" | "ready" | "error";
type WorkbenchTab = "view" | "edit" | "analyze";
type EditTarget = "cell" | "atom";
type SelectionIntent = "measurement" | "set";
type NoticeState = { message: string; tone: "status" | "error" };
type FigureBridgeOverrides = Partial<Pick<
  FigureOutput,
  "format" | "width" | "height" | "dpi"
>> & {
  transparent?: boolean;
};

declare global {
  interface Window {
    pqviewerFigure?: {
      ready: boolean;
      error: string | null;
      export: (overrides?: FigureBridgeOverrides) => Promise<void>;
    };
  }
}

const DATASET_CHANNEL = "pqviewer-dataset";
const MAX_FIGURE_RECIPE_BYTES = 1_048_576;
const MAX_RDF_SELECTION_ATOMS = 4_096;

const defaultFigureOutput: FigureOutput = {
  format: "png",
  width: 2400,
  height: 1800,
  dpi: 300,
  background: { kind: "solid", color: "#ffffff" },
  projection: "orthographic",
  fit: true,
  padding: 0.08,
  periodicContext: true,
};

// Shared so clearing overlays on every frame is a no-op for React.
const EMPTY_OVERLAYS: TrajectoryOverlays = { trails: [], displacements: [] };

function isViewerHealth(value: unknown): value is { status: "ok" } {
  return Boolean(value && typeof value === "object" && "status" in value && value.status === "ok");
}

export default function App() {
  const staticDemo = isStaticDemoMode();
  const health = useHealthProbe(staticDemo ? null : appApi("/api/health"), isViewerHealth);
  const [graphicsError, setGraphicsError] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(runEmbedded);
  const [watchFailed, setWatchFailed] = useState(false);
  const [manifest, setManifest] = useState<Manifest | null>(null);
  const [loadState, setLoadState] = useState<LoadState>("loading");
  const [loadError, setLoadError] = useState("");
  const [requestKey, setRequestKey] = useState(0);
  const [frameIndex, setFrameIndex] = useState(0);
  const [loadedFrame, setLoadedFrame] = useState<{ index: number; data: FrameData } | null>(null);
  const [frameError, setFrameError] = useState("");
  const [frameLoading, setFrameLoading] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [playbackFps, setPlaybackFps] = useState(DEFAULT_PLAYBACK_FPS);
  const [playbackStride, setPlaybackStride] = useState(1);
  const [playbackMode, setPlaybackMode] = useState<PlaybackMode>("loop");
  const [playbackDirection, setPlaybackDirection] = useState<PlaybackDirection>(1);
  const [playbackPulse, setPlaybackPulse] = useState(0);
  const [playbackOptionsOpen, setPlaybackOptionsOpen] = useState(false);
  const [presentation, setPresentation] = useState<ScenePresentation>(initialPresentation);
  const appearance = useResolvedScheme();
  const [profile, setProfile] = useState<SceneProfile>("auto");
  const [selectedAtoms, setSelectedAtoms] = useState<AtomSelection[]>([]);
  const [selectionIntent, setSelectionIntent] = useState<SelectionIntent>("measurement");
  const [selectionAnchor, setSelectionAnchor] = useState<AtomSelection | null>(null);
  const [selectionContext, setSelectionContext] = useState<SceneSelectionContext | null>(null);
  const [namedSelections, setNamedSelections] = useState<NamedSelection[]>([]);
  const [pinnedMeasurements, setPinnedMeasurements] = useState<PinnedMeasurement[]>([]);
  const [minimumImage, setMinimumImage] = useState(true);
  const [measurementPlotOpen, setMeasurementPlotOpen] = useState(false);
  const [measurementSeries, setMeasurementSeries] = useState<MeasurementSeriesProgress | null>(null);
  const [study, dispatchStudy] = useReducer(
    trajectoryStudyReducer,
    initialTrajectoryStudyState,
  );
  const [trajectoryOverlays, setTrajectoryOverlays] = useState<TrajectoryOverlays>(EMPTY_OVERLAYS);
  const [rdfSetupOpen, setRdfSetupOpen] = useState(false);
  const [rdfInitialView, setRdfInitialView] = useState<"rdf" | "coordination">("rdf");
  const [rdfResult, setRdfResult] = useState<RdfAnalysisResult | null>(null);
  const [rdfView, setRdfView] = useState<"rdf" | "coordination">("rdf");
  const [rdfRunning, setRdfRunning] = useState(false);
  const [rdfContext, setRdfContext] = useState<RdfPlotContext | null>(null);
  const [workbenchTab, setWorkbenchTab] = useState<WorkbenchTab | null>(null);
  const [editTarget, setEditTarget] = useState<EditTarget>("cell");
  const [workbenchExpanded, setWorkbenchExpanded] = useState(false);
  const [settingTarget, setSettingTarget] = useState<string | null>(null);
  const [canvasHintDismissed, setCanvasHintDismissed] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [helpPopup, setHelpPopup] = useState<"help" | "shortcuts" | null>(null);
  const [vimMode, setVimMode] = useState(initialVimMode);
  const [resetSignal, setResetSignal] = useState(0);
  const [showElementColors, setShowElementColors] = useState(false);
  const [viewPreset, setViewPreset] = useState<ViewPreset>("perspective");
  const [viewSignal, setViewSignal] = useState(0);
  const [sceneRevision, setSceneRevision] = useState(0);
  const [rendering, setRendering] = useState(false);
  const [figureSheetOpen, setFigureSheetOpen] = useState(false);
  const [figureOutput, setFigureOutput] = useState<FigureOutput>(defaultFigureOutput);
  const [figureAnnotations, setFigureAnnotations] = useState<FigureAnnotation[]>([]);
  const [recipeApplying, setRecipeApplying] = useState(false);
  const [figureBridgeError, setFigureBridgeError] = useState("");
  const [forceScale, setForceScale] = useState(1);
  const [velocityScale, setVelocityScale] = useState(1);
  const [recentCommandIds, setRecentCommandIds] = useState<string[]>([]);
  const [dropActive, setDropActive] = useState(false);
  const [opening, setOpening] = useState(false);
  const [uploadPercent, setUploadPercent] = useState<number | null>(null);
  const [notice, setNotice] = useState<NoticeState | null>(null);
  const [sceneInfo, setSceneInfo] = useState<RenderedSceneInfo | null>(null);
  const [sceneTopology, setSceneTopology] = useState<{
    manifest: Manifest;
    value: PreparedTopology;
  } | null>(null);
  const [editedFrames, setEditedFrames] = useState<Set<number>>(() => new Set());
  const [omittedAtom, setOmittedAtom] = useState<number | null>(null);
  const [topologyEdited, setTopologyEdited] = useState(false);
  const cache = useRef(new FrameCache());
  const moleculeSceneRef = useRef<MoleculeSceneHandle>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const recipeInputRef = useRef<HTMLInputElement>(null);
  const toolsButtonRef = useRef<HTMLButtonElement>(null);
  const exportButtonRef = useRef<HTMLButtonElement>(null);
  const workbenchRef = useRef<HTMLElement>(null);
  const vimSequenceRef = useRef<{ prefix: VimPrefix; at: number }>({ prefix: null, at: 0 });
  const dragDepth = useRef(0);
  const autoProfileKey = useRef("");
  const openRequest = useRef(0);
  const openController = useRef<AbortController | null>(null);
  const measurementRequest = useRef(0);
  const studyRequest = useRef(0);
  const studyController = useRef<AbortController | null>(null);
  const trackingController = useRef<AbortController | null>(null);
  const rdfController = useRef<AbortController | null>(null);
  const recipeRequest = useRef(0);
  const pendingFigureRecipe = useRef<FigureRecipe | null>(null);
  const nextPinnedMeasurement = useRef(1);
  const selectionAnchorAudit = useRef<{ selections: AtomSelection[] | null; key: string }>({
    selections: null,
    key: "",
  });
  const datasetReloadPending = useRef(false);
  const datasetCheckPending = useRef(false);
  const manifestGeneration = useRef("");
  const activeManifest = useRef<Manifest | null>(null);
  const originalManifest = useRef<Manifest | null>(null);
  const frameDrafts = useRef(new Map<string, FrameData>());
  const sceneTopologyRef = useRef<{
    manifest: Manifest;
    value: PreparedTopology;
  } | null>(null);
  const datasetChannel = useRef<BroadcastChannel | null>(null);
  const playbackClock = useRef<{ key: string; requestTimeMs: number | null }>({
    key: "",
    requestTimeMs: null,
  });
  const frameCoordinateMode = presentation.wrap === "unwrapped" ? "unwrapped" : "source";
  const frameCoordinateModeRef = useRef<"source" | "unwrapped">("source");
  const playbackState = useRef({
    playing,
    mode: playbackMode,
    direction: playbackDirection,
    stride: playbackStride,
  });
  playbackState.current = {
    playing,
    mode: playbackMode,
    direction: playbackDirection,
    stride: playbackStride,
  };
  const shortcutLabels = useMemo(() => shortcutLabelsForPlatform(browserPlatform()), []);

  const activateManifest = useCallback((
    value: Manifest,
    preserveStudyMarks = false,
  ) => {
    recipeRequest.current += 1;
    studyRequest.current += 1;
    studyController.current?.abort();
    studyController.current = null;
    trackingController.current?.abort();
    trackingController.current = null;
    rdfController.current?.abort();
    rdfController.current = null;
    cache.current.clear();
    cache.current = new FrameCache({ datasetGeneration: value.dataset_generation });
    frameCoordinateModeRef.current = "source";
    datasetReloadPending.current = false;
    manifestGeneration.current = value.dataset_generation ?? "";
    activeManifest.current = value;
    originalManifest.current = value;
    frameDrafts.current.clear();
    sceneTopologyRef.current = null;
    setSceneTopology(null);
    setSceneRevision(0);
    setEditedFrames(new Set());
    setOmittedAtom(null);
    setTopologyEdited(false);
    setManifest(value);
    setFrameIndex(0);
    setLoadedFrame(null);
    setSelectedAtoms([]);
    setSelectionIntent("measurement");
    setSelectionAnchor(null);
    setSelectionContext(null);
    setNamedSelections([]);
    setPinnedMeasurements([]);
    setMinimumImage(true);
    setMeasurementPlotOpen(false);
    setMeasurementSeries(null);
    dispatchStudy({ type: "reset", preserveMarks: preserveStudyMarks });
    setTrajectoryOverlays(EMPTY_OVERLAYS);
    setRdfSetupOpen(false);
    setRdfResult(null);
    setRdfRunning(false);
    setRdfContext(null);
    setPlaying(false);
    setPlaybackDirection(1);
    setPlaybackOptionsOpen(false);
    setWorkbenchTab(null);
    setCommandOpen(false);
    setHelpPopup(null);
    setFigureSheetOpen(false);
    setFigureOutput(cloneFigureOutput(defaultFigureOutput));
    setFigureAnnotations([]);
    setRecipeApplying(false);
    setFigureBridgeError("");
    pendingFigureRecipe.current = null;
    setSceneInfo(null);
    setForceScale(1);
    setVelocityScale(1);
    setPresentation(defaultPresentation);
    setLoadState("ready");
    setLoadError("");
    setProfile("auto");
    autoProfileKey.current = "";
    document.title = `${value.name || "Trajectory"} · PQViewer`;
  }, []);

  const stageFigureRecipe = useCallback((
    input: FigureRecipe,
    dataset: Manifest,
  ) => {
    const recipe = cloneFigureRecipe(input);
    if (!recipeMatchesManifestSource(recipe, dataset)) {
      throw new Error("This figure recipe belongs to a different source");
    }
    if (recipe.frame.index >= dataset.frame_count) {
      throw new Error("The saved frame is outside this trajectory");
    }
    if (recipe.scene.selection.atoms.some(
      ({ atom }) => atom >= dataset.topology.atom_count,
    )) {
      throw new Error("The saved selection is outside this structure");
    }
    if (recipe.annotations.some(
      (annotation) => annotation.kind === "atom-label"
        && annotation.atom.atom >= dataset.topology.atom_count,
    )) {
      throw new Error("The saved atom labels are outside this structure");
    }
    const request = recipeRequest.current + 1;
    recipeRequest.current = request;
    pendingFigureRecipe.current = null;
    setRecipeApplying(true);
    setFigureBridgeError("");
    void getFrame(
      recipe.frame.index,
      undefined,
      dataset.dataset_generation,
      recipe.scene.presentation.wrap === "unwrapped"
        ? "unwrapped"
        : "source",
    )
      .then((candidate) => {
        if (recipeRequest.current !== request) return;
        if (!sameFrameKey(candidate.header.frame_key, recipe.frame.key)) {
          throw new Error("The saved frame no longer matches this trajectory");
        }
        if (
          figureFrameFingerprint(dataset, candidate)
          !== recipe.frame.fingerprint
        ) {
          throw new Error("The saved frame content changed");
        }
        const activeTopology = sceneTopologyRef.current?.manifest === dataset
          ? sceneTopologyRef.current.value
          : null;
        const requestedTopology = activeTopology
          ?? prepareTopology(dataset, candidate);
        if (!requestedTopology) {
          throw new Error("The molecular topology is unavailable");
        }
        const requestedCapabilities = sceneCapabilities(
          dataset,
          candidate,
          recipe.scene.presentation,
          requestedTopology,
        );
        if (
          recipe.scene.presentation.mode === "polyhedra"
          && !requestedCapabilities.polyhedra
        ) {
          throw new Error(
            `Polyhedra unavailable · ${requestedCapabilities.polyhedraReason}`,
          );
        }
        if (!activeTopology) {
          const entry = { manifest: dataset, value: requestedTopology };
          sceneTopologyRef.current = entry;
          setSceneTopology(entry);
        }
        setPlaying(false);
        setPlaybackOptionsOpen(false);
        setMeasurementPlotOpen(false);
        setMeasurementSeries(null);
        studyRequest.current += 1;
        studyController.current?.abort();
        studyController.current = null;
        trackingController.current?.abort();
        trackingController.current = null;
        rdfController.current?.abort();
        rdfController.current = null;
        dispatchStudy({ type: "reset" });
        setTrajectoryOverlays(EMPTY_OVERLAYS);
        setRdfSetupOpen(false);
        setRdfResult(null);
        setRdfRunning(false);
        setRdfContext(null);
        setWorkbenchTab(null);
        setCommandOpen(false);
        setHelpPopup(null);
        setFigureSheetOpen(false);
        setProfile("custom");
        autoProfileKey.current = `${dataset.name}:${dataset.topology.atom_count}`;
        setPresentation(recipe.scene.presentation);
        setSelectedAtoms(cloneSelections(recipe.scene.selection.atoms));
        setSelectionIntent(recipe.scene.selection.intent);
        setMinimumImage(recipe.scene.selection.minimumImage);
        setForceScale(recipe.scene.vectors.forceScale);
        setVelocityScale(recipe.scene.vectors.velocityScale);
        setFigureOutput(cloneFigureOutput(recipe.output));
        setFigureAnnotations(cloneFigureRecipe(recipe).annotations);
        setFrameError("");
        setFrameIndex(recipe.frame.index);
        pendingFigureRecipe.current = recipe;
      })
      .catch((error: unknown) => {
        if (recipeRequest.current !== request) return;
        const detail = message(error);
        setRecipeApplying(false);
        setFigureBridgeError(detail);
        setNotice({
          message: `Figure recipe unavailable · ${detail}`,
          tone: "error",
        });
      });
  }, []);

  const reloadChangedDataset = useCallback(() => {
    if (datasetReloadPending.current) return;
    recipeRequest.current += 1;
    studyRequest.current += 1;
    studyController.current?.abort();
    studyController.current = null;
    trackingController.current?.abort();
    trackingController.current = null;
    rdfController.current?.abort();
    rdfController.current = null;
    datasetReloadPending.current = true;
    manifestGeneration.current = "";
    activeManifest.current = null;
    sceneTopologyRef.current = null;
    setSceneTopology(null);
    cache.current.clear();
    frameCoordinateModeRef.current = "source";
    setManifest(null);
    setFrameIndex(0);
    setLoadedFrame(null);
    setFrameError("");
    setFrameLoading(false);
    setSelectedAtoms([]);
    setSelectionIntent("measurement");
    setSelectionAnchor(null);
    setSelectionContext(null);
    setNamedSelections([]);
    setPinnedMeasurements([]);
    setMeasurementPlotOpen(false);
    setMeasurementSeries(null);
    dispatchStudy({ type: "reset" });
    setTrajectoryOverlays(EMPTY_OVERLAYS);
    setRdfSetupOpen(false);
    setRdfResult(null);
    setRdfRunning(false);
    setRdfContext(null);
    setPlaying(false);
    setPlaybackDirection(1);
    setPlaybackOptionsOpen(false);
    setWorkbenchTab(null);
    setCommandOpen(false);
    setHelpPopup(null);
    setFigureSheetOpen(false);
    setFigureAnnotations([]);
    setRecipeApplying(false);
    setFigureBridgeError("");
    pendingFigureRecipe.current = null;
    setSceneInfo(null);
    setLoadState("loading");
    setLoadError("");
    setNotice({ message: "Trajectory changed in another tab · reloading", tone: "status" });
    setRequestKey((value) => value + 1);
  }, []);

  useEffect(() => {
    if (typeof window.BroadcastChannel !== "function") return;
    const channel = new BroadcastChannel(DATASET_CHANNEL);
    datasetChannel.current = channel;
    channel.onmessage = (event: MessageEvent<unknown>) => {
      const generation = (
        typeof event.data === "object"
        && event.data !== null
        && "datasetGeneration" in event.data
        && typeof event.data.datasetGeneration === "string"
      )
        ? event.data.datasetGeneration
        : "";
      if (
        generation
        && manifestGeneration.current
        && generation !== manifestGeneration.current
      ) {
        reloadChangedDataset();
      }
    };
    return () => {
      if (datasetChannel.current === channel) datasetChannel.current = null;
      channel.close();
    };
  }, [reloadChangedDataset]);

  const revalidateDataset = useCallback(async () => {
    const expectedGeneration = manifestGeneration.current;
    if (
      !expectedGeneration
      || datasetCheckPending.current
      || datasetReloadPending.current
    ) {
      return;
    }
    datasetCheckPending.current = true;
    try {
      const current = await getManifest();
      if (manifestGeneration.current !== expectedGeneration) return;
      if (current.dataset_generation !== expectedGeneration) {
        activateManifest(
          current,
          compatibleManifestGrowth(activeManifest.current, current),
        );
        setNotice({ message: "Trajectory changed · updated", tone: "status" });
        datasetChannel.current?.postMessage({
          datasetGeneration: current.dataset_generation,
        });
      }
    } catch {
      // A transient focus check should not replace the loaded trajectory.
    } finally {
      datasetCheckPending.current = false;
    }
  }, [activateManifest]);

  useEffect(() => {
    const onFocus = () => {
      void revalidateDataset();
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") void revalidateDataset();
    };
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [revalidateDataset]);

  useEffect(() => {
    try {
      window.localStorage.setItem("pqviewer-presentation", JSON.stringify({
        mode: presentation.mode,
        water: presentation.water,
        cell: presentation.cell,
        bonds: presentation.bonds,
        forces: presentation.forces,
        velocities: presentation.velocities,
      }));
    } catch {}
  }, [presentation]);

  useEffect(() => {
    try {
      window.localStorage.setItem("pqviewer-vim-navigation", String(vimMode));
    } catch {}
  }, [vimMode]);

  useEffect(() => {
    let active = true;
    setLoadState("loading");
    setLoadError("");
    Promise.all([
      getManifest(),
      getInitialRecipe(),
    ])
      .then(([value, initialRecipe]) => {
        if (!active) return;
        activateManifest(value);
        if (initialRecipe !== null) {
          try {
            stageFigureRecipe(parseFigureRecipe(initialRecipe), value);
          } catch (error) {
            const detail = message(error);
            setFigureBridgeError(detail);
            setNotice({ message: `Figure recipe unavailable · ${detail}`, tone: "error" });
          }
        }
      })
      .catch((error: unknown) => {
        if (!active) return;
        setLoadError(message(error));
        setLoadState("error");
      });
    return () => {
      active = false;
    };
  }, [activateManifest, requestKey, stageFigureRecipe]);

  useEffect(() => {
    if (!manifest || frameCoordinateModeRef.current === frameCoordinateMode) return;
    cache.current.clear();
    cache.current = new FrameCache({
      datasetGeneration: manifest.dataset_generation,
      coordinates: frameCoordinateMode,
    });
    frameCoordinateModeRef.current = frameCoordinateMode;
    setFrameError("");
  }, [frameCoordinateMode, manifest]);

  useEffect(() => {
    if (!manifest || manifest.frame_count === 0) return;
    if (rendering) return;
    let active = true;
    const playback = playbackState.current;
    const prefetch = playback.playing
      ? playbackPrefetchIndices(frameIndex, manifest.frame_count, {
          mode: playback.mode,
          direction: playback.direction,
          stride: playback.stride,
        })
      : Array.from(
          { length: Math.min(4, manifest.frame_count - 1) },
          (_, ahead) => (frameIndex + ahead + 1) % manifest.frame_count,
        );
    cache.current.cancelPendingExcept(playback.playing ? [frameIndex, ...prefetch] : frameIndex);
    const cached = cache.current.peek(frameIndex);
    if (cached) {
      const draft = frameDrafts.current.get(frameDraftKey(frameCoordinateMode, frameIndex));
      setLoadedFrame({ index: frameIndex, data: draft ?? cached });
      setFrameLoading(false);
      setFrameError("");
      prefetch.forEach((index) => cache.current.prefetch(index, manifest.frame_count));
      return;
    }
    setFrameLoading(true);
    setFrameError("");
    cache.current
      .get(frameIndex)
      .then((data) => {
        if (!active) return;
        const draft = frameDrafts.current.get(frameDraftKey(frameCoordinateMode, frameIndex));
        setLoadedFrame({ index: frameIndex, data: draft ?? data });
        setFrameLoading(false);
        prefetch.forEach((index) => cache.current.prefetch(index, manifest.frame_count));
      })
      .catch((error: unknown) => {
        if (!active) return;
        if (error instanceof DatasetChangedError) {
          reloadChangedDataset();
          return;
        }
        if (frameCoordinateMode === "unwrapped") {
          setPresentation((current) => (
            current.wrap === "unwrapped"
              ? { ...current, wrap: "atom" }
              : current
          ));
          setNotice({
            message: `Unwrapped coordinates unavailable · showing atoms`,
            tone: "error",
          });
          setFrameLoading(false);
          setPlaying(false);
          return;
        }
        setFrameError(message(error));
        setFrameLoading(false);
        setPlaying(false);
      });
    return () => {
      active = false;
    };
  }, [frameCoordinateMode, frameIndex, manifest, reloadChangedDataset, rendering]);

  useEffect(() => {
    const recipe = pendingFigureRecipe.current;
    if (
      !recipe
      || !manifest
      || !loadedFrame
      || loadedFrame.index !== recipe.frame.index
      || frameLoading
    ) {
      return;
    }
    if (!sameFrameKey(loadedFrame.data.header.frame_key, recipe.frame.key)) {
      pendingFigureRecipe.current = null;
      setRecipeApplying(false);
      setFigureBridgeError("The saved frame no longer matches this trajectory");
      setNotice({
        message: "Figure recipe unavailable · saved frame changed",
        tone: "error",
      });
      return;
    }
    if (
      figureFrameFingerprint(manifest, loadedFrame.data)
      !== recipe.frame.fingerprint
    ) {
      pendingFigureRecipe.current = null;
      setRecipeApplying(false);
      setFigureBridgeError("The saved frame content changed");
      setNotice({
        message: "Figure recipe unavailable · saved frame changed",
        tone: "error",
      });
      return;
    }
    try {
      const scene = moleculeSceneRef.current;
      if (!scene) throw new Error("The molecular scene is not ready");
      scene.restoreCamera(recipe.camera);
      pendingFigureRecipe.current = null;
      setRecipeApplying(false);
      setFigureBridgeError("");
      if (!isHeadlessFigureMode()) {
        setNotice({ message: "Figure recipe restored", tone: "status" });
      }
    } catch (error) {
      pendingFigureRecipe.current = null;
      setRecipeApplying(false);
      const detail = message(error);
      setFigureBridgeError(detail);
      setNotice({ message: `Figure recipe unavailable · ${detail}`, tone: "error" });
    }
  }, [
    frameLoading,
    loadedFrame,
    manifest,
    presentation,
    forceScale,
    velocityScale,
  ]);

  const setFrame = useCallback(
    (value: number) => {
      if (!manifest?.frame_count) return;
      setPlaybackDirection(1);
      setFrameIndex(Math.max(0, Math.min(manifest.frame_count - 1, Math.round(value))));
    },
    [manifest?.frame_count],
  );

  const stepFrame = useCallback(
    (delta: number) => {
      if (!manifest?.frame_count) return;
      setPlaybackDirection(1);
      setFrameIndex((current) => advanceFrameIndex(current, delta, manifest.frame_count));
    },
    [manifest?.frame_count],
  );

  const focusWorkbench = useCallback(() => {
    requestAnimationFrame(() => workbenchRef.current?.focus());
  }, []);

  const openWorkbench = useCallback((tab: WorkbenchTab, focus = false) => {
    setPlaybackOptionsOpen(false);
    setFigureSheetOpen(false);
    setMeasurementPlotOpen(false);
    setMeasurementSeries(null);
    setWorkbenchExpanded(false);
    setCanvasHintDismissed(true);
    setWorkbenchTab(tab);
    if (focus) focusWorkbench();
  }, [focusWorkbench]);

  const closeWorkbench = useCallback((restoreFocus = false) => {
    setWorkbenchTab(null);
    setWorkbenchExpanded(false);
    setSettingTarget(null);
    if (restoreFocus) toolsButtonRef.current?.focus({ preventScroll: true });
  }, []);

  const selectAtom = useCallback((selection: AtomSelection | null, additive = false) => {
    setPlaybackOptionsOpen(false);
    setSelectionIntent("measurement");
    if (selection === null) {
      setSelectedAtoms([]);
      setSelectionAnchor(null);
      setMeasurementPlotOpen(false);
      setMeasurementSeries(null);
      setEditTarget("cell");
      return;
    }
    setSelectionAnchor({ atom: selection.atom, image: [...selection.image] });
    const nextSelection = updateSceneSelection(
      selectedAtoms,
      selection,
      additive ? "toggle" : "replace",
    );
    setSelectedAtoms(nextSelection);
    if (!additive) {
      if (workbenchTab === "edit") {
        setEditTarget("atom");
      } else {
        setWorkbenchTab("analyze");
      }
    } else if (workbenchTab === null && nextSelection.length === 1) {
      setWorkbenchTab("analyze");
    } else if (workbenchTab === "edit" && editTarget === "atom" && nextSelection.length !== 1) {
      setWorkbenchTab("analyze");
    }
    setCanvasHintDismissed(true);
  }, [editTarget, selectedAtoms, workbenchTab]);

  const selectManyAtoms = useCallback((
    selections: AtomSelection[],
    additive = false,
  ) => {
    if (selections.length === 0) return;
    setPlaybackOptionsOpen(false);
    setSelectionIntent("set");
    setMeasurementPlotOpen(false);
    setMeasurementSeries(null);
    setSelectedAtoms((current) => (
      additive
        ? mergeSelections(current, selections, "toggle")
        : replaceSelections(selections)
    ));
    const anchor = selections.at(-1);
    if (anchor) setSelectionAnchor({ atom: anchor.atom, image: [...anchor.image] });
    if (workbenchTab === "edit" && editTarget === "atom") setWorkbenchTab("analyze");
    setCanvasHintDismissed(true);
  }, [editTarget, workbenchTab]);

  useEffect(() => {
    if (selectedAtoms.length === 0) {
      setSelectionAnchor(null);
      setEditTarget("cell");
    } else if (
      !selectionAnchor
      || !selectedAtoms.some((selection) => sameAtomSelectionValue(selection, selectionAnchor))
    ) {
      const anchor = selectedAtoms.at(-1)!;
      setSelectionAnchor({ atom: anchor.atom, image: [...anchor.image] });
    }
    if (selectedAtoms.length < 2 || selectedAtoms.length > 4) {
      setMeasurementPlotOpen(false);
      setMeasurementSeries(null);
    }
    if (selectedAtoms.length !== 1 && workbenchTab === "edit" && editTarget === "atom") {
      setWorkbenchTab("analyze");
    }
  }, [editTarget, selectedAtoms, selectionAnchor, workbenchTab]);

  const selectView = useCallback((preset: ViewPreset) => {
    setViewPreset(preset);
    setViewSignal((value) => value + 1);
  }, []);

  const showOpen = useCallback(() => {
    if (rendering) return;
    setCommandOpen(false);
    setHelpPopup(null);
    setFigureSheetOpen(false);
    setPlaybackOptionsOpen(false);
    setWorkbenchTab(null);
    setOpenDialog(true);
  }, [rendering]);

  const showCommands = useCallback(() => {
    if (rendering) return;
    setPlaying(false);
    setHelpPopup(null);
    setFigureSheetOpen(false);
    setPlaybackOptionsOpen(false);
    setCommandOpen(true);
  }, [rendering]);

  const showHelpPopup = useCallback((popup: "help" | "shortcuts") => {
    if (rendering) return;
    setCommandOpen(false);
    setFigureSheetOpen(false);
    setPlaybackOptionsOpen(false);
    setHelpPopup(popup);
  }, [rendering]);

  const showShortcuts = useCallback(() => showHelpPopup("shortcuts"), [showHelpPopup]);

  const exportFigure = useCallback(async (
    options: FigureExportOptions,
    propagateError = false,
  ) => {
    const scene = moleculeSceneRef.current;
    if (!scene || rendering) return null;
    if (frameLoading) {
      setNotice({ message: "Wait for the current frame to finish loading.", tone: "status" });
      return null;
    }
    const format = options.format ?? "png";
    const activeElement = document.activeElement;
    const focusOrigin = activeElement
      && activeElement !== document.body
      && "focus" in activeElement
      ? activeElement as FocusTarget
      : null;
    setPlaying(false);
    setRendering(true);
    setNotice({ message: `Exporting ${format === "tiff" ? "TIFF" : "PNG"}…`, tone: "status" });
    try {
      const blob = await scene.exportFigure(options);
      downloadBlob(
        blob,
        figureFileName(manifest?.name, options.width, options.height, format),
      );
      setNotice({
        message: `Exported ${options.width.toLocaleString()} × ${options.height.toLocaleString()} px`,
        tone: "status",
      });
      return blob;
    } catch (error) {
      setNotice({ message: `Export failed · ${message(error)}`, tone: "error" });
      if (propagateError) throw error;
      return null;
    } finally {
      setRendering(false);
      requestAnimationFrame(() => restoreFocusWhenAvailable(
        focusOrigin?.isConnected ? focusOrigin : exportButtonRef.current,
      ));
    }
  }, [frameLoading, manifest?.name, rendering]);

  const frame = loadedFrame?.data ?? null;
  useEffect(() => {
    if (
      !manifest
      || !frame
      || sceneTopologyRef.current?.manifest === manifest
    ) {
      return;
    }
    const value = prepareTopology(manifest, frame);
    if (!value) return;
    const entry = { manifest, value };
    sceneTopologyRef.current = entry;
    setSceneTopology(entry);
  }, [frame, manifest]);
  const displayedFrameIndex = loadedFrame?.index ?? frameIndex;
  const displayedFrameMark = useMemo(
    () => frameMark(displayedFrameIndex, frame),
    [displayedFrameIndex, frame],
  );
  useEffect(() => {
    if (!displayedFrameMark) return;
    const bookmark = study.bookmarks.find(
      ({ index }) => index === displayedFrameMark.index,
    );
    if (bookmark && !sameFrameKey(bookmark.key, displayedFrameMark.key)) {
      dispatchStudy({ type: "toggle-bookmark", mark: bookmark });
      setNotice({ message: "Removed a stale bookmark", tone: "status" });
    }
    if (
      study.reference?.index === displayedFrameMark.index
      && !sameFrameKey(study.reference.key, displayedFrameMark.key)
    ) {
      dispatchStudy({ type: "clear-reference" });
      setNotice({ message: "Reference frame changed · cleared", tone: "status" });
    }
  }, [displayedFrameMark, study.bookmarks, study.reference]);
  const selectedAtom = selectedAtoms.at(-1)?.atom ?? null;
  const cellAvailable = hasFrameCell(frame);
  const forces = frameArray(frame, ["forces", "force"]);
  const forceAvailable = Boolean(forces && forces.length >= (manifest?.topology.atom_count ?? 0) * 3);
  const velocities = frameArray(frame, ["velocities", "velocity", "vel"]);
  const velocityAvailable = Boolean(velocities && velocities.length >= (manifest?.topology.atom_count ?? 0) * 3);
  const [pbcX, pbcY, pbcZ] = measurementPbc(frame);
  const pbc = useMemo<[boolean, boolean, boolean]>(() => [pbcX, pbcY, pbcZ], [pbcX, pbcY, pbcZ]);
  const periodicCentersNeeded = cellAvailable && (
    workbenchTab === "view"
    || commandOpen
  );
  const structureCellOrigin = useMemo(
    () => periodicCentersNeeded ? cellOriginForFrame(frame) : null,
    [frame, periodicCentersNeeded],
  );
  const selectionCellOrigin = useMemo(
    () => periodicCentersNeeded ? cellOriginForFrame(frame, selectedAtoms) : null,
    [frame, periodicCentersNeeded, selectedAtoms],
  );
  const selectionTopology = useMemo<SelectionTopology | null>(
    () => selectionContext ? createSelectionTopology(selectionContext) : null,
    [
      manifest,
      selectionContext?.atomResidueIndex,
      selectionContext?.bonds,
      selectionContext?.count,
    ],
  );
  const selectionIndex = useMemo(
    () => selectionContext && selectionTopology
      ? new SelectionIndex(selectionContext, selectionTopology)
      : null,
    [selectionContext, selectionTopology],
  );
  const scientificSelectionPositions = useMemo(
    () => selectionIndex && selectedAtoms.length <= 4
      ? positionsForSelections(selectionIndex, selectedAtoms)
      : null,
    [selectedAtoms, selectionIndex],
  );
  const activeSelectionPositions = scientificSelectionPositions;
  const selectionFormula = useMemo(
    () => selectionContext
      ? formulaForSelections(selectionContext, selectedAtoms)
      : "",
    [selectedAtoms, selectionContext?.atomicNumbers],
  );
  const selectionSummary = useMemo(
    () => workbenchTab === "analyze" && selectedAtoms.length > 4
      ? selectionIndex?.summarize(selectedAtoms) ?? null
      : null,
    [selectedAtoms, selectionIndex, workbenchTab],
  );
  const elementColors = presentation.color === "element"
    && presentation.mode !== "ribbon" && presentation.mode !== "lines"
    ? sceneInfo?.elementColors
    : undefined;
  const selectableElements = useMemo(() => {
    if (!selectionContext) return [];
    const numbers = new Set<number>();
    for (let atom = 0; atom < selectionContext.count; atom += 1) {
      const atomicNumber = selectionContext.atomicNumbers[atom];
      if (atomicNumber > 0 && atomicNumber < ELEMENT_SYMBOLS.length) numbers.add(atomicNumber);
    }
    return [...numbers].sort((left, right) => left - right);
  }, [selectionContext?.atomicNumbers, selectionContext?.count]);
  const selectionVisibilityKey = [
    presentation.wrap,
    presentation.water,
    presentation.hydrogens,
    presentation.images.min.join(","),
    presentation.images.max.join(","),
    presentation.cellOrigin.join(","),
  ].join(":");
  useEffect(() => {
    if (!selectionIndex || selectedAtoms.length === 0) return;
    if (
      selectionAnchorAudit.current.selections === selectedAtoms
      && selectionAnchorAudit.current.key === selectionVisibilityKey
    ) return;
    selectionAnchorAudit.current = {
      selections: selectedAtoms,
      key: selectionVisibilityKey,
    };
    if (selectionAnchor && selectionIndex.isVisible(selectionAnchor)) return;
    const visible = [...selectedAtoms].reverse().find((selection) => (
      selectionIndex.isVisible(selection)
    ));
    if (visible) setSelectionAnchor({ atom: visible.atom, image: [...visible.image] });
  }, [
    selectedAtoms,
    selectionAnchor,
    selectionIndex,
    selectionVisibilityKey,
  ]);
  const capabilities = sceneInfo?.capabilities ?? null;
  useEffect(() => {
    if (!shouldNormalizePolyhedra(
      presentation.mode,
      capabilities?.polyhedra ?? null,
      recipeApplying,
    )) {
      return;
    }
    setPresentation((current) => (
      current.mode === "polyhedra"
        ? { ...current, mode: "ball-stick" }
        : current
    ));
    setProfile("custom");
    setNotice({
      message: `Polyhedra unavailable · ${capabilities?.polyhedraReason ?? POLYHEDRA_REQUIREMENT}`,
      tone: "status",
    });
  }, [
    capabilities?.polyhedra,
    capabilities?.polyhedraReason,
    presentation.mode,
    recipeApplying,
  ]);
  const canPlay = (manifest?.frame_count ?? 0) > 1;
  const loadedCoordinateMode = frame?.header.coordinates === "unwrapped"
    ? "unwrapped"
    : "source";
  const canRender = Boolean(
    frame
    && capabilities
    && !frameLoading
    && !recipeApplying
    && loadedCoordinateMode === frameCoordinateMode
  );
  const canPlotMeasurement = canPlay
    && selectionIntent === "measurement"
    && selectedAtoms.length >= 2
    && selectedAtoms.length <= 4
    && selectedAtoms.every(({ atom }) => atom >= 0 && atom < (manifest?.topology.atom_count ?? 0));
  const propertySeries = useMemo(
    () => normalizeSeries(manifest?.series).filter(({ name, values }) => (
      values.length === (manifest?.frame_count ?? 0)
      && !["step", "time"].includes(normalizeName(name))
    )),
    [manifest?.frame_count, manifest?.series],
  );
  const analysisSelectionOptions = useMemo<AnalysisSelectionOption[]>(() => {
    if (!manifest) return [];
    const options: AnalysisSelectionOption[] = [];
    const selected = uniqueAtomIndices(
      selectedAtoms.map(({ atom }) => atom),
      manifest.topology.atom_count,
    );
    if (selected.length > 0 && selected.length <= MAX_RDF_SELECTION_ATOMS) {
      options.push({
        id: "selected",
        label: selectionFormula || "Selection",
        atomIndices: selected,
      });
    }
    namedSelections.forEach((named, index) => {
      const atoms = uniqueAtomIndices(
        named.selections.map(({ atom }) => atom),
        manifest.topology.atom_count,
      );
      if (atoms.length > 0 && atoms.length <= MAX_RDF_SELECTION_ATOMS) {
        options.push({
          id: `saved-${index}`,
          label: named.name,
          atomIndices: atoms,
        });
      }
    });
    const atomicNumbers = manifest.topology.atomic_numbers
      ?? (selectionContext?.atomicNumbers
        ? Array.from(selectionContext.atomicNumbers)
        : []);
    selectableElements.forEach((atomicNumber) => {
      const atoms = atomicNumbers.flatMap((value, atom) => (
        value === atomicNumber ? [atom] : []
      ));
      if (atoms.length > 0 && atoms.length <= MAX_RDF_SELECTION_ATOMS) {
        options.push({
          id: `element-${atomicNumber}`,
          label: `All ${ELEMENT_SYMBOLS[atomicNumber]} atoms`,
          atomIndices: atoms,
        });
      }
    });
    if (
      options.length === 0
      && manifest.topology.atom_count > 0
      && manifest.topology.atom_count <= MAX_RDF_SELECTION_ATOMS
    ) {
      options.push({
        id: "all",
        label: "All atoms",
        atomIndices: Array.from(
          { length: manifest.topology.atom_count },
          (_, atom) => atom,
        ),
      });
    }
    return options;
  }, [
    manifest,
    namedSelections,
    selectableElements,
    selectionContext?.atomicNumbers,
    selectedAtoms,
    selectionFormula,
  ]);
  const analysisAvailable = Boolean(
    !staticDemo
    && manifest?.source?.path
    && pbc.every(Boolean)
    && analysisSelectionOptions.length > 0,
  );
  const hasHydrogens = structureHasHydrogens(manifest?.topology);
  const hasResidueColor = structureHasResidueColor(manifest?.topology);
  const hasChainColor = structureHasChainColor(manifest?.topology);
  const trackingAvailable = canPlay
    && selectedAtoms.length > 0
    && selectedAtoms.length <= MAX_TRACKED_SELECTIONS;
  const currentBookmarked = Boolean(
    displayedFrameMark
    && study.bookmarks.some(({ key }) => sameFrameKey(key, displayedFrameMark.key)),
  );
  const comparablePins = useMemo(
    () => largestCompatibleMeasurementGroup(pinnedMeasurements),
    [pinnedMeasurements],
  );
  const hasStructureEdits = editedFrames.size > 0 || topologyEdited || omittedAtom !== null;

  useEffect(() => {
    if (!autoRefresh || staticDemo || opening || rendering || playing || hasStructureEdits || loadState !== "ready") return;
    let request: AbortController | null = null;
    const poll = async () => {
      if (request || document.hidden || datasetCheckPending.current || datasetReloadPending.current) return;
      const generation = manifestGeneration.current;
      if (!generation) return;
      const controller = new AbortController();
      request = controller;
      datasetCheckPending.current = true;
      const timeout = window.setTimeout(() => controller.abort(), 10_000);
      try {
        const next = await watchTrajectory(generation, controller.signal);
        if (controller.signal.aborted || manifestGeneration.current !== generation) return;
        setWatchFailed(false);
        if (!next) return;
        if (compatibleManifestGrowth(activeManifest.current, next)) {
          cache.current.clear();
          cache.current = new FrameCache({
            datasetGeneration: next.dataset_generation,
            coordinates: frameCoordinateModeRef.current,
          });
          manifestGeneration.current = next.dataset_generation ?? "";
          activeManifest.current = next;
          originalManifest.current = next;
          setManifest(next);
        } else {
          activateManifest(next);
        }
      } catch {
        if (request === controller && !controller.signal.aborted) setWatchFailed(true);
      } finally {
        window.clearTimeout(timeout);
        datasetCheckPending.current = false;
        request = null;
      }
    };
    const timer = window.setInterval(poll, 5000);
    void poll();
    document.addEventListener("visibilitychange", poll);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", poll);
      request?.abort();
    };
  }, [autoRefresh, staticDemo, opening, rendering, playing, hasStructureEdits, loadState, activateManifest]);
  const workbenchVisible = Boolean(workbenchTab && manifest && capabilities);
  const plotFrameAxis = useMemo(
    () => measurementPlotOpen && manifest
      ? Array.from({ length: manifest.frame_count }, (_, index) => index)
      : [],
    [manifest, measurementPlotOpen],
  );
  const emptyMeasurementValues = useMemo(
    () => plotFrameAxis.map(() => null),
    [plotFrameAxis],
  );

  const applyScientificSelection = useCallback((
    selections: readonly AtomSelection[],
    message?: string,
    intent: SelectionIntent = "set",
  ) => {
    const next = replaceSelections(selections);
    setSelectedAtoms(next);
    setSelectionIntent(intent);
    if (intent === "set") {
      setMeasurementPlotOpen(false);
      setMeasurementSeries(null);
    }
    const anchor = next.at(-1);
    setSelectionAnchor(anchor ? { atom: anchor.atom, image: [...anchor.image] } : null);
    if (message) setNotice({ message, tone: "status" });
  }, []);

  const selectScope = useCallback((scope: ScientificSelectionScope) => {
    const anchor = selectionAnchor ?? selectedAtoms.at(-1) ?? null;
    if (!selectionIndex || !anchor) return;
    const scoped = selectionIndex.selectScope(anchor, scope);
    if (scoped === null) {
      setNotice({
        message: scope === "residue"
          ? "Residue data is unavailable for this atom."
          : "Bond connectivity is unavailable for this structure.",
        tone: "status",
      });
      return;
    }
    if (scoped.length === 0) {
      setNotice({ message: "The anchor is not visible in the current view.", tone: "status" });
      return;
    }
    applyScientificSelection(scoped, `${scopeLabel(scope)} · ${atomCountLabel(scoped.length)}`);
  }, [applyScientificSelection, selectedAtoms, selectionAnchor, selectionIndex]);

  const selectWithinDistance = useCallback((distance: number) => {
    if (!selectionIndex || selectedAtoms.length === 0 || !Number.isFinite(distance) || distance <= 0) return;
    const nearby = selectionIndex.withinDistanceOf(selectedAtoms, distance);
    if (nearby.length === 0) {
      setNotice({ message: "No visible atoms are within that distance.", tone: "status" });
      return;
    }
    applyScientificSelection(
      nearby,
      `Within ${formatNumber(distance)} Å · ${atomCountLabel(nearby.length)}`,
    );
  }, [applyScientificSelection, selectedAtoms, selectionIndex]);

  const selectElement = useCallback((atomicNumber: number) => {
    if (!selectionIndex) return;
    const selections = selectionIndex.selectElement(atomicNumber);
    if (selections.length === 0) {
      setNotice({
        message: `No visible ${ELEMENT_NAMES[atomicNumber]} atoms.`,
        tone: "status",
      });
      return;
    }
    applyScientificSelection(
      selections,
      `${ELEMENT_SYMBOLS[atomicNumber]} · ${atomCountLabel(selections.length)}`,
    );
  }, [applyScientificSelection, selectionIndex]);

  const selectWater = useCallback(() => {
    if (!selectionIndex) return;
    const selections = selectionIndex.selectWater();
    if (selections.length === 0) {
      setNotice({ message: "No visible water molecules found.", tone: "status" });
      return;
    }
    applyScientificSelection(selections, `Water · ${atomCountLabel(selections.length)}`);
  }, [applyScientificSelection, selectionIndex]);

  const biomoleculeGroups = useMemo(() => {
    const protein = new Set<number>();
    const ions = new Set<number>();
    const topology = manifest?.topology;
    if (!topology?.residues || !topology.atom_residue_index) return { protein, ions };
    const proteinResidues = new Set(topology.residues
      .filter((residue) => residue.category === "amino-acid")
      .map((residue) => residue.index));
    const residueSizes = new Map<number, number>();
    topology.atom_residue_index.forEach((residue) => {
      residueSizes.set(residue, (residueSizes.get(residue) ?? 0) + 1);
    });
    const ionSymbols = new Set(["Li", "Na", "K", "Rb", "Cs", "Mg", "Ca", "Zn", "F", "Cl", "Br", "I"]);
    const ionResidues = new Set(topology.residues
      .filter((residue) => residue.category === "other" && residue.name
        && ionSymbols.has(residue.name[0].toUpperCase() + residue.name.slice(1).toLowerCase()))
      .map((residue) => residue.index));
    topology.atom_residue_index.forEach((residue, atom) => {
      if (proteinResidues.has(residue)) protein.add(atom);
      if (ionResidues.has(residue) && residueSizes.get(residue) === 1
        && ionSymbols.has(topology.symbols?.[atom] ?? "")) ions.add(atom);
    });
    return { protein, ions };
  }, [manifest]);

  const saveNamedSelection = useCallback((name: string): boolean => {
    if (selectedAtoms.length === 0) return false;
    try {
      const named = createNamedSelection(name, selectedAtoms);
      setNamedSelections((current) => [
        ...current.filter((item) => item.name.toLowerCase() !== named.name.toLowerCase()),
        named,
      ]);
      setNotice({ message: `Saved selection · ${named.name}`, tone: "status" });
      return true;
    } catch (error) {
      setNotice({ message: message(error), tone: "error" });
      return false;
    }
  }, [selectedAtoms]);

  const recallNamedSelection = useCallback((named: NamedSelection) => {
    applyScientificSelection(named.selections, `Selection · ${named.name}`);
  }, [applyScientificSelection]);

  const removeNamedSelection = useCallback((name: string) => {
    setNamedSelections((current) => current.filter((item) => item.name !== name));
  }, []);

  const pinSelectedMeasurement = useCallback(() => {
    if (
      selectionIntent !== "measurement"
      || selectedAtoms.length < 2
      || selectedAtoms.length > 4
    ) return;
    const id = nextPinnedMeasurement.current;
    nextPinnedMeasurement.current += 1;
    setPinnedMeasurements((current) => [
      ...current,
      {
        id,
        selections: cloneSelections(selectedAtoms),
        minimumImage,
      },
    ].slice(-8));
    setNotice({ message: "Measurement pinned.", tone: "status" });
  }, [minimumImage, selectedAtoms, selectionIntent]);

  const restorePinnedMeasurement = useCallback((pin: PinnedMeasurement) => {
    setMinimumImage(pin.minimumImage);
    applyScientificSelection(pin.selections, undefined, "measurement");
  }, [applyScientificSelection]);

  const closeStudyPlot = useCallback((restoreFocus = false) => {
    studyRequest.current += 1;
    studyController.current?.abort();
    studyController.current = null;
    rdfController.current?.abort();
    rdfController.current = null;
    setRdfRunning(false);
    setRdfResult(null);
    setRdfContext(null);
    dispatchStudy({ type: "close-plot" });
    if (restoreFocus) requestAnimationFrame(() => {
      document.querySelector<HTMLElement>(".timeline-options > summary")?.focus();
    });
  }, []);

  const closeMeasurementPlot = useCallback((restoreFocus = false) => {
    setMeasurementPlotOpen(false);
    setMeasurementSeries(null);
    if (restoreFocus) requestAnimationFrame(() => {
      document.querySelector<HTMLButtonElement>(".selection-plot-button")?.focus();
    });
  }, []);

  const showMeasurementPlot = useCallback(() => {
    if (!canPlotMeasurement) return;
    setPlaying(false);
    setCommandOpen(false);
    setHelpPopup(null);
    setFigureSheetOpen(false);
    setPlaybackOptionsOpen(false);
    setWorkbenchTab(null);
    setMeasurementSeries(null);
    closeStudyPlot(false);
    if (!cellAvailable || !pbc.some(Boolean)) setMinimumImage(false);
    setMeasurementPlotOpen(true);
  }, [
    canPlotMeasurement,
    cellAvailable,
    closeStudyPlot,
    pbc[0],
    pbc[1],
    pbc[2],
  ]);

  useEffect(() => {
    const request = measurementRequest.current + 1;
    measurementRequest.current = request;
    if (!measurementPlotOpen || !manifest || !canPlotMeasurement) return;

    const controller = new AbortController();
    setMeasurementSeries(null);
    void calculateMeasurementSeries({
      manifest,
      frameCount: manifest.frame_count,
      selections: selectedAtoms,
      wrap: presentation.wrap,
      minimumImage,
      signal: controller.signal,
      loadFrame: (index, signal) => getFrame(
        index,
        signal,
        manifest.dataset_generation,
      ),
      onProgress: (progress) => {
        if (measurementRequest.current === request && !controller.signal.aborted) {
          setMeasurementSeries(progress);
        }
      },
    })
      .then((series) => {
        if (measurementRequest.current === request && !controller.signal.aborted) {
          setMeasurementSeries(series);
        }
      })
      .catch((error: unknown) => {
        if (measurementRequest.current !== request || controller.signal.aborted) return;
        if (error instanceof DatasetChangedError) {
          reloadChangedDataset();
          return;
        }
        setMeasurementPlotOpen(false);
        setMeasurementSeries(null);
        setNotice({ message: `Plot unavailable · ${message(error)}`, tone: "error" });
      });

    return () => controller.abort();
  }, [
    canPlotMeasurement,
    manifest,
    measurementPlotOpen,
    minimumImage,
    presentation.wrap,
    reloadChangedDataset,
    selectedAtoms,
  ]);

  const toggleCurrentBookmark = useCallback(() => {
    if (!displayedFrameMark) {
      setNotice({ message: "This frame has no stable source identity.", tone: "status" });
      return;
    }
    dispatchStudy({ type: "toggle-bookmark", mark: displayedFrameMark });
  }, [displayedFrameMark]);

  const setCurrentReference = useCallback(() => {
    if (!displayedFrameMark) {
      setNotice({ message: "This frame has no stable source identity.", tone: "status" });
      return;
    }
    dispatchStudy({ type: "set-reference", mark: displayedFrameMark });
    setNotice({
      message: `Reference · ${frameMarkLabel(displayedFrameMark)}`,
      tone: "status",
    });
  }, [displayedFrameMark]);

  const setTrackingMode = useCallback((mode: TrackingMode) => {
    if (mode !== "off" && !trackingAvailable) {
      setNotice({
        message: selectedAtoms.length > MAX_TRACKED_SELECTIONS
          ? `Track up to ${MAX_TRACKED_SELECTIONS} selected atoms.`
          : "Select atoms in a trajectory first.",
        tone: "status",
      });
      return;
    }
    if (mode === "displacement" && study.reference === null) {
      setNotice({ message: "Set a reference frame first.", tone: "status" });
      return;
    }
    dispatchStudy({
      type: "set-tracking",
      mode: study.tracking === mode ? "off" : mode,
    });
  }, [selectedAtoms.length, study.reference, study.tracking, trackingAvailable]);

  useEffect(() => {
    trackingController.current?.abort();
    trackingController.current = null;
    if (
      study.tracking === "off"
      || !manifest
      || !trackingAvailable
      || selectedAtoms.length === 0
    ) {
      setTrajectoryOverlays(EMPTY_OVERLAYS);
      if (study.tracking !== "off" && !trackingAvailable) {
        dispatchStudy({ type: "set-tracking", mode: "off" });
      }
      return;
    }
    const frameIndices = trackingFrameIndices(
      study.tracking,
      displayedFrameIndex,
      study.reference?.index ?? null,
      manifest.frame_count,
    );
    if (frameIndices.length === 0) {
      setTrajectoryOverlays(EMPTY_OVERLAYS);
      return;
    }
    const controller = new AbortController();
    trackingController.current = controller;
    const selections = cloneSelections(selectedAtoms);
    void getSelectedPositions({
      datasetGeneration: manifest.dataset_generation ?? "",
      atomIndices: uniqueAtomIndices(
        selections.map(({ atom }) => atom),
        manifest.topology.atom_count,
      ),
      frameIndices,
      coordinates: "unwrapped",
    }, controller.signal)
      .then((positions) => {
        if (controller.signal.aborted) return;
        const mismatch = trackingFrameMismatch(
          positions,
          displayedFrameIndex,
          displayedFrameMark?.key ?? null,
          study.reference?.index ?? null,
          study.reference?.key ?? null,
        );
        if (mismatch === "reference") {
          dispatchStudy({ type: "clear-reference" });
          setTrajectoryOverlays(EMPTY_OVERLAYS);
          setNotice({ message: "Reference frame changed · cleared", tone: "status" });
          return;
        }
        if (mismatch === "current") {
          reloadChangedDataset();
          return;
        }
        setTrajectoryOverlays(trajectoryOverlaysFromPositions(
          positions,
          selections,
          study.tracking,
          displayedFrameIndex,
          study.reference?.index ?? null,
        ));
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        if (error instanceof DatasetChangedError) {
          reloadChangedDataset();
          return;
        }
        dispatchStudy({ type: "set-tracking", mode: "off" });
        setTrajectoryOverlays(EMPTY_OVERLAYS);
        setNotice({ message: `Tracking unavailable · ${message(error)}`, tone: "error" });
      });
    return () => controller.abort();
  }, [
    displayedFrameIndex,
    displayedFrameMark,
    manifest,
    reloadChangedDataset,
    selectedAtoms,
    study.reference,
    study.tracking,
    trackingAvailable,
  ]);

  const showPropertyPlot = useCallback((series: DisplaySeries) => {
    if (!manifest || series.values.length !== manifest.frame_count) return;
    const requestId = studyRequest.current + 1;
    studyRequest.current = requestId;
    studyController.current?.abort();
    studyController.current = null;
    rdfController.current?.abort();
    rdfController.current = null;
    setRdfRunning(false);
    setRdfResult(null);
    setRdfContext(null);
    setPlaying(false);
    setPlaybackOptionsOpen(false);
    setMeasurementPlotOpen(false);
    setMeasurementSeries(null);
    dispatchStudy({
      type: "open-plot",
      plot: propertyPlotData(series, manifest.frame_count, requestId),
    });
  }, [manifest]);

  const comparePinnedMeasurements = useCallback(() => {
    if (!manifest || comparablePins.length < 2) return;
    const requestId = studyRequest.current + 1;
    studyRequest.current = requestId;
    studyController.current?.abort();
    const controller = new AbortController();
    studyController.current = controller;
    rdfController.current?.abort();
    rdfController.current = null;
    setRdfRunning(false);
    setRdfResult(null);
    setRdfContext(null);
    setPlaying(false);
    setMeasurementPlotOpen(false);
    setMeasurementSeries(null);
    const definitions = comparablePins.map((pin) => ({
      id: `pin-${pin.id}`,
      label: measurementSelectionTitle(manifest, pin.selections),
      selections: pin.selections,
      minimumImage: pin.minimumImage,
    }));
    dispatchStudy({
      type: "open-plot",
      plot: comparisonPlaceholder(definitions, manifest.frame_count, requestId),
    });
    void calculateMeasurementComparison({
      manifest,
      frameCount: manifest.frame_count,
      definitions,
      wrap: presentation.wrap,
      signal: controller.signal,
      loadFrame: (index, signal) => getFrame(
        index,
        signal,
        manifest.dataset_generation,
      ),
      onProgress: (progress) => {
        if (studyRequest.current !== requestId || controller.signal.aborted) return;
        dispatchStudy({
          type: "update-plot",
          plot: measurementComparisonPlotData(progress, requestId),
        });
      },
    })
      .then((comparison) => {
        if (studyRequest.current !== requestId || controller.signal.aborted) return;
        dispatchStudy({
          type: "update-plot",
          plot: measurementComparisonPlotData(comparison, requestId),
        });
      })
      .catch((error: unknown) => {
        if (studyRequest.current !== requestId || controller.signal.aborted) return;
        if (error instanceof DatasetChangedError) {
          reloadChangedDataset();
          return;
        }
        dispatchStudy({ type: "close-plot" });
        setNotice({ message: `Comparison unavailable · ${message(error)}`, tone: "error" });
      });
  }, [
    comparablePins,
    manifest,
    presentation.wrap,
    reloadChangedDataset,
  ]);

  const showRdfSetup = useCallback((view: "rdf" | "coordination") => {
    if (!analysisAvailable) {
      setNotice({
        message: "Pair analysis needs a full three-dimensional periodic cell.",
        tone: "status",
      });
      return;
    }
    setPlaying(false);
    setCommandOpen(false);
    setHelpPopup(null);
    setFigureSheetOpen(false);
    setPlaybackOptionsOpen(false);
    setWorkbenchTab(null);
    setMeasurementPlotOpen(false);
    setMeasurementSeries(null);
    setRdfInitialView(view);
    setRdfSetupOpen(true);
  }, [analysisAvailable]);

  const runRdfSetup = useCallback((value: RdfSetupValue) => {
    if (!manifest) return;
    const requestId = studyRequest.current + 1;
    studyRequest.current = requestId;
    studyController.current?.abort();
    studyController.current = null;
    rdfController.current?.abort();
    const controller = new AbortController();
    rdfController.current = controller;
    const context = {
      requestId,
      referenceLabel: value.reference.label,
      targetLabel: value.target.label,
    };
    setRdfSetupOpen(false);
    setRdfInitialView(value.initialView);
    setRdfView(value.initialView);
    setRdfResult(null);
    setRdfContext(context);
    setRdfRunning(true);
    dispatchStudy({
      type: "open-plot",
      plot: rdfPlaceholder(value.initialView, context),
    });
    void runRdfAnalysis({
      datasetGeneration: manifest.dataset_generation ?? "",
      referenceIndices: value.reference.atomIndices,
      targetIndices: value.target.atomIndices,
      frameStart: value.frameStart,
      frameStop: value.frameStop,
      frameStep: value.frameStep,
      full: value.full,
      bins: value.bins,
      rMax: value.rMax,
    }, controller.signal)
      .then((result) => {
        if (studyRequest.current !== requestId || controller.signal.aborted) return;
        setRdfRunning(false);
        setRdfResult(result);
        dispatchStudy({
          type: "update-plot",
          plot: rdfPlotData(result, value.initialView, context),
        });
      })
      .catch((error: unknown) => {
        if (studyRequest.current !== requestId || controller.signal.aborted) return;
        setRdfRunning(false);
        setRdfResult(null);
        setRdfContext(null);
        dispatchStudy({ type: "close-plot" });
        if (error instanceof DatasetChangedError) {
          reloadChangedDataset();
          return;
        }
        setNotice({ message: `Pair analysis unavailable · ${message(error)}`, tone: "error" });
      });
  }, [manifest, reloadChangedDataset]);

  const selectRdfView = useCallback((view: "rdf" | "coordination") => {
    setRdfView(view);
    if (!rdfResult || !rdfContext) return;
    dispatchStudy({
      type: "update-plot",
      plot: rdfPlotData(rdfResult, view, rdfContext),
    });
  }, [rdfContext, rdfResult]);

  useEffect(() => () => {
    studyController.current?.abort();
    trackingController.current?.abort();
    rdfController.current?.abort();
  }, []);

  const showRender = useCallback(() => {
    if (!canRender || rendering) return;
    setCommandOpen(false);
    setHelpPopup(null);
    setPlaybackOptionsOpen(false);
    setWorkbenchTab(null);
    void exportFigure({
      width: 2400,
      height: 1800,
      format: "png",
      dpi: 300,
      background: { kind: "solid", color: "#ffffff" },
      periodicContext: usesPeriodicFigureContext(presentation, pbc),
    });
  }, [canRender, exportFigure, pbc, presentation.mode, presentation.wrap, rendering]);

  const showFigureSheet = useCallback(() => {
    if (!canRender || rendering) return;
    setPlaying(false);
    setCommandOpen(false);
    setHelpPopup(null);
    setPlaybackOptionsOpen(false);
    setWorkbenchTab(null);
    setFigureOutput((current) => ({
      ...current,
      periodicContext: usesPeriodicFigureContext(presentation, pbc),
    }));
    setFigureSheetOpen(true);
  }, [canRender, pbc, presentation, rendering]);

  const openSetting = useCallback((tab: WorkbenchTab, target: string) => {
    setCommandOpen(false);
    setSettingTarget(target);
    openWorkbench(tab);
  }, [openWorkbench]);

  const openFigureSetting = useCallback((target: string) => {
    setSettingTarget(target);
    showFigureSheet();
  }, [showFigureSheet]);

  useEffect(() => {
    if (!settingTarget) return;
    let frameRequest = 0;
    let clearTimer = 0;
    const deadline = performance.now() + 700;
    const retry = () => {
      if (performance.now() < deadline) {
        frameRequest = requestAnimationFrame(reveal);
        return true;
      }
      return false;
    };
    const reveal = () => {
      const target = document.querySelector<HTMLElement>(
        `[data-setting-id="${settingTarget}"]`,
      );
      if (!target) {
        if (!retry()) setSettingTarget((current) => current === settingTarget ? null : current);
        return;
      }
      if (target instanceof HTMLDetailsElement) target.open = true;
      target.closest<HTMLDetailsElement>("details")?.setAttribute("open", "");
      const focusTarget = target.matches("button:not(:disabled), input:not(:disabled), select:not(:disabled), summary")
        ? target
        : target.querySelector<HTMLElement>(
          "button:not(:disabled), input:not(:disabled), select:not(:disabled), summary",
        );
      focusTarget?.focus({ preventScroll: true });
      if (focusTarget && document.activeElement !== focusTarget && retry()) return;
      target.classList.add("is-search-target");
      target.scrollIntoView?.({ block: "center", behavior: "smooth" });
      clearTimer = window.setTimeout(() => {
        target.classList.remove("is-search-target");
        setSettingTarget((current) => current === settingTarget ? null : current);
      }, 1800);
    };
    frameRequest = requestAnimationFrame(reveal);
    return () => {
      cancelAnimationFrame(frameRequest);
      window.clearTimeout(clearTimer);
    };
  }, [figureSheetOpen, settingTarget, workbenchTab]);

  const exportConfiguredFigure = useCallback(() => {
    if (!canRender || rendering) return;
    setFigureSheetOpen(false);
    void exportFigure({
      ...cloneFigureOutput(figureOutput),
      transparent: figureOutput.background.kind === "transparent",
      annotations: cloneFigureAnnotations(figureAnnotations),
    });
  }, [
    canRender,
    exportFigure,
    figureAnnotations,
    figureOutput,
    rendering,
  ]);

  const currentFigureRecipe = useCallback((): FigureRecipe => {
    const scene = moleculeSceneRef.current;
    if (
      !manifest
      || !loadedFrame
      || loadedFrame.index !== frameIndex
      || (
        loadedFrame.data.header.coordinates === "unwrapped"
          ? "unwrapped"
          : "source"
      ) !== frameCoordinateMode
      || !scene
    ) {
      throw new Error("The current frame is not ready");
    }
    const source = figureSourceFromManifest(manifest);
    if (source.path.includes("pqviewer-upload-")) {
      throw new Error("Open the source from disk before saving a reusable recipe");
    }
    const key = loadedFrame.data.header.frame_key;
    if (!key) throw new Error("The current frame has no stable source key");
    return parseFigureRecipe({
      schema: "pqviewer.figure",
      schema_version: 1,
      source,
      frame: {
        index: loadedFrame.index,
        key,
        fingerprint: figureFrameFingerprint(manifest, loadedFrame.data),
      },
      scene: {
        presentation,
        selection: {
          atoms: cloneSelections(selectedAtoms),
          intent: selectionIntent,
          minimumImage,
        },
        vectors: {
          forceScale,
          velocityScale,
        },
      },
      camera: scene.captureCamera(),
      output: cloneFigureOutput(figureOutput),
      annotations: cloneFigureAnnotations(figureAnnotations),
    });
  }, [
    figureAnnotations,
    figureOutput,
    forceScale,
    frameIndex,
    loadedFrame,
    manifest,
    minimumImage,
    presentation,
    selectedAtoms,
    selectionIntent,
    velocityScale,
  ]);

  const saveFigureRecipe = useCallback(() => {
    if (hasStructureEdits) {
      setNotice({
        message: "Download and reopen the edited structure before saving a reproducible recipe",
        tone: "status",
      });
      return;
    }
    try {
      const recipe = currentFigureRecipe();
      downloadBlob(
        new Blob([stringifyFigureRecipe(recipe)], {
          type: "application/json;charset=utf-8",
        }),
        figureRecipeFileName(manifest?.name),
      );
      setNotice({ message: "Figure recipe saved", tone: "status" });
    } catch (error) {
      setNotice({ message: `Recipe unavailable · ${message(error)}`, tone: "error" });
    }
  }, [currentFigureRecipe, hasStructureEdits, manifest?.name]);

  const showRecipeOpen = useCallback(() => {
    if (!manifest || rendering) return;
    setCommandOpen(false);
    setHelpPopup(null);
    recipeInputRef.current?.click();
  }, [manifest, rendering]);

  const openFigureRecipeFile = useCallback(async (file: File) => {
    if (!manifest) return;
    try {
      if (file.size > MAX_FIGURE_RECIPE_BYTES) {
        throw new Error("Figure recipe is too large");
      }
      const recipe = parseFigureRecipeJson(await file.text());
      stageFigureRecipe(recipe, manifest);
    } catch (error) {
      const detail = message(error);
      setFigureBridgeError(detail);
      setNotice({ message: `Recipe unavailable · ${detail}`, tone: "error" });
    }
  }, [manifest, stageFigureRecipe]);

  const atomLabelsEnabled = figureAnnotations.some(
    (annotation) => annotation.kind === "atom-label",
  );
  const elementLegendEnabled = figureAnnotations.some(
    (annotation) => annotation.kind === "legend"
      && annotation.content === "elements",
  );
  const scaleBar = figureAnnotations.find(
    (annotation): annotation is Extract<FigureAnnotation, { kind: "scale-bar" }> => (
      annotation.kind === "scale-bar"
    ),
  ) ?? null;

  const setAtomLabelsEnabled = useCallback((enabled: boolean) => {
    setFigureAnnotations((current) => [
      ...current.filter((annotation) => annotation.kind !== "atom-label"),
      ...(enabled ? selectedAtoms.map((atom) => ({
        kind: "atom-label" as const,
        atom: { atom: atom.atom, image: [...atom.image] as CellOffset },
      })) : []),
    ]);
  }, [selectedAtoms]);

  const setElementLegendEnabled = useCallback((enabled: boolean) => {
    setFigureAnnotations((current) => [
      ...current.filter((annotation) => (
        annotation.kind !== "legend" || annotation.content !== "elements"
      )),
      ...(enabled ? [{
        kind: "legend" as const,
        content: "elements" as const,
        position: "top-right" as const,
      }] : []),
    ]);
  }, []);

  const setScaleBarEnabled = useCallback((enabled: boolean) => {
    setFigureAnnotations((current) => [
      ...current.filter((annotation) => annotation.kind !== "scale-bar"),
      ...(enabled ? [{
        kind: "scale-bar" as const,
        length: 5,
        unit: "angstrom" as const,
        position: "bottom-left" as const,
      }] : []),
    ]);
  }, []);

  const setScaleBarLength = useCallback((length: number) => {
    if (!Number.isFinite(length) || length <= 0) return;
    setFigureAnnotations((current) => current.map((annotation) => (
      annotation.kind === "scale-bar"
        ? { ...annotation, length }
        : annotation
    )));
  }, []);

  const updateFigureOutput = useCallback((change: Partial<FigureOutput>) => {
    setFigureOutput((current) => ({
      ...current,
      ...change,
      background: change.background ?? current.background,
    }));
    if (change.projection === "perspective") {
      setFigureAnnotations((current) => current.filter(
        (annotation) => annotation.kind !== "scale-bar",
      ));
    }
  }, []);

  useEffect(() => {
    if (!atomLabelsEnabled) return;
    setFigureAnnotations((current) => {
      const selected = new Map(selectedAtoms.map((atom) => [
        atomSelectionKey(atom),
        atom,
      ]));
      const retained = new Set<string>();
      const next = current.filter((annotation) => {
        if (annotation.kind !== "atom-label") return true;
        const key = atomSelectionKey(annotation.atom);
        if (!selected.has(key) || retained.has(key)) return false;
        retained.add(key);
        return true;
      });
      for (const atom of selectedAtoms) {
        const key = atomSelectionKey(atom);
        if (retained.has(key)) continue;
        next.push({
          kind: "atom-label",
          atom: { atom: atom.atom, image: [...atom.image] as CellOffset },
        });
      }
      return next;
    });
  }, [atomLabelsEnabled, selectedAtoms]);

  useEffect(() => {
    const bridge = {
      ready: canRender && !recipeApplying && !rendering && !figureBridgeError,
      error: figureBridgeError || null,
      export: async (overrides: FigureBridgeOverrides = {}) => {
        if (figureBridgeError) throw new Error(figureBridgeError);
        if (!canRender || recipeApplying) {
          throw new Error("The saved figure is not ready");
        }
        const background = overrides.transparent === undefined
          ? figureOutput.background
          : overrides.transparent
            ? { kind: "transparent" as const }
            : { kind: "solid" as const, color: "#ffffff" };
        await exportFigure({
          ...cloneFigureOutput(figureOutput),
          ...overrides,
          background,
          transparent: background.kind === "transparent",
          annotations: cloneFigureAnnotations(figureAnnotations),
        }, true);
      },
    };
    window.pqviewerFigure = bridge;
    return () => {
      if (window.pqviewerFigure === bridge) delete window.pqviewerFigure;
    };
  }, [
    canRender,
    exportFigure,
    figureAnnotations,
    figureBridgeError,
    figureOutput,
    recipeApplying,
    rendering,
  ]);

  const updatePresentation = useCallback((change: Partial<ScenePresentation>) => {
    if (change.mode === "ribbon" && !capabilities?.ribbon) {
      setNotice({
        message: `Ribbon unavailable · ${capabilities?.ribbonReason ?? "Backbone unavailable"}`,
        tone: "status",
      });
      return;
    }
    if (change.mode === "polyhedra" && !capabilities?.polyhedra) {
      setNotice({
        message: `Polyhedra unavailable · ${capabilities?.polyhedraReason ?? POLYHEDRA_REQUIREMENT}`,
        tone: "status",
      });
      return;
    }
    setPresentation((current) => {
      const next = { ...current, ...change };
      if (
        change.mode === "ball-stick"
        || change.mode === "licorice"
        || change.mode === "lines"
      ) {
        next.bonds = change.bonds ?? true;
      }
      return next;
    });
    if (change.mode !== undefined) setProfile("custom");
  }, [capabilities]);

  const applySceneProfile = useCallback((
    selected: Exclude<SceneProfile, "auto" | "custom">,
  ) => {
    if (!capabilities) return;
    setPresentation((current) => selectedProfilePresentation(
      selected,
      current,
      cellAvailable,
      forceAvailable,
      canPlay,
      capabilities,
    ));
    setProfile(selected);
  }, [canPlay, capabilities, cellAvailable, forceAvailable]);

  const applyFrameDraft = useCallback((nextFrame: FrameData) => {
    const index = loadedFrame?.index ?? frameIndex;
    frameDrafts.current.set(frameDraftKey(frameCoordinateMode, index), nextFrame);
    setLoadedFrame({ index, data: nextFrame });
    setEditedFrames((current) => {
      const next = new Set(current);
      next.add(index);
      return next;
    });
  }, [frameCoordinateMode, frameIndex, loadedFrame?.index]);

  const editSelectedAtom = useCallback((
    atom: number,
    element: string,
    position: readonly number[],
  ) => {
    if (!manifest || !frame) return;
    try {
      const nextFrame = updateAtomPosition(frame, atom, position);
      const nextManifest = updateAtomElement(manifest, atom, element);
      applyFrameDraft(nextFrame);
      if (atomSymbol(manifest, atom) !== atomSymbol(nextManifest, atom)) {
        activeManifest.current = nextManifest;
        sceneTopologyRef.current = null;
        setSceneTopology(null);
        setManifest(nextManifest);
        setTopologyEdited(true);
        setSceneRevision((current) => current + 1);
      }
      setNotice({
        message: `${atomSymbol(nextManifest, atom)}${atom + 1} updated · local draft`,
        tone: "status",
      });
    } catch (error) {
      setNotice({ message: `Atom not updated · ${message(error)}`, tone: "error" });
      throw error;
    }
  }, [applyFrameDraft, frame, manifest]);

  const editCell = useCallback((
    values: readonly number[],
    axes: readonly boolean[],
    scaleAtoms: boolean,
  ) => {
    if (!frame) return;
    try {
      const nextFrame = updateCell(frame, values, axes, scaleAtoms);
      applyFrameDraft(nextFrame);
      setPresentation((current) => ({ ...current, cell: true }));
      setNotice({
        message: `Cell updated · ${scaleAtoms ? "fractional positions kept" : "Cartesian positions kept"}`,
        tone: "status",
      });
    } catch (error) {
      setNotice({ message: `Cell not updated · ${message(error)}`, tone: "error" });
      throw error;
    }
  }, [applyFrameDraft, frame]);

  const resetStructureEdits = useCallback(() => {
    const sourceManifest = originalManifest.current;
    if (!sourceManifest) return;
    frameDrafts.current.clear();
    setEditedFrames(new Set());
    setOmittedAtom(null);
    setTopologyEdited(false);
    activeManifest.current = sourceManifest;
    sceneTopologyRef.current = null;
    setSceneTopology(null);
    setManifest(sourceManifest);
    setSceneRevision((current) => current + 1);
    void cache.current.get(frameIndex).then((data) => {
      setLoadedFrame({ index: frameIndex, data });
      setNotice({ message: "Local structure edits reset", tone: "status" });
    }).catch((error: unknown) => {
      setNotice({ message: `Could not reset edits · ${message(error)}`, tone: "error" });
    });
  }, [frameIndex]);

  const downloadStructure = useCallback(() => {
    if (!manifest || !frame) return;
    try {
      downloadBlob(
        new Blob([frameToExtxyz(manifest, frame, omittedAtom)], { type: "chemical/x-xyz;charset=utf-8" }),
        structureFileName(manifest.name, displayedFrameIndex).replace(
          /\.extxyz$/, omittedAtom === null ? ".extxyz" : "-edited.extxyz",
        ),
      );
      setNotice({ message: "Downloaded current structure", tone: "status" });
    } catch (error) {
      setNotice({ message: `Download unavailable · ${message(error)}`, tone: "error" });
    }
  }, [displayedFrameIndex, frame, manifest, omittedAtom]);

  useEffect(() => {
    if (!manifest || !frame || !capabilities || profile !== "auto") return;
    const key = [
      manifest.name,
      manifest.topology.atom_count,
      capabilities.polyhedra ? "polyhedra" : "atoms",
    ].join(":");
    if (autoProfileKey.current === key) return;
    autoProfileKey.current = key;
    setPresentation((current) => selectedProfilePresentation(
      "auto",
      current,
      cellAvailable,
      forceAvailable,
      false,
      capabilities,
    ));
  }, [capabilities, cellAvailable, forceAvailable, frame, manifest, profile]);

  useEffect(() => {
    if (!playing || rendering || !manifest || manifest.frame_count < 2) {
      playbackClock.current = { key: "", requestTimeMs: null };
      return;
    }
    if (frameLoading || loadedFrame?.index !== frameIndex) return;
    const clockKey = [
      manifest.dataset_generation ?? manifest.name,
      playbackFps,
      playbackMode,
      playbackStride,
    ].join(":");
    if (playbackClock.current.key !== clockKey) {
      playbackClock.current = { key: clockKey, requestTimeMs: null };
    }
    const now = performance.now();
    const requestAnchor = playbackClock.current.requestTimeMs ?? now;
    const schedule = schedulePlaybackFrame(
      now,
      playbackClock.current.requestTimeMs,
      playbackFps,
    );
    let timer = 0;
    const commit = () => {
      const tick = runScheduledPlaybackTick(
        performance.now(),
        requestAnchor,
        playbackFps,
        frameIndex,
        manifest.frame_count,
        {
          mode: playbackMode,
          direction: playbackDirection,
          stride: playbackStride,
        },
        {
          onStep: (next) => {
            setFrameIndex(next.frameIndex);
            setPlaybackDirection(next.direction);
            if (!next.continuePlaying) setPlaying(false);
          },
          onPulse: () => setPlaybackPulse((value) => value + 1),
        },
      );
      if (!tick.committed) {
        timer = window.setTimeout(commit, playbackTimerDelay(tick.schedule.delayMs));
        return;
      }
      playbackClock.current.requestTimeMs = tick.schedule.requestTimeMs;
    };
    timer = window.setTimeout(commit, playbackTimerDelay(schedule.delayMs));
    return () => window.clearTimeout(timer);
  }, [
    frameIndex,
    frameLoading,
    loadedFrame?.index,
    manifest,
    playbackDirection,
    playbackFps,
    playbackMode,
    playbackPulse,
    playbackStride,
    playing,
    rendering,
  ]);

  const openSource = useCallback(async (source: File[] | string) => {
    if (rendering || (Array.isArray(source) && source.length === 0)) return;
    setOpenDialog(false);
    const request = openRequest.current + 1;
    openRequest.current = request;
    openController.current?.abort();
    const controller = new AbortController();
    openController.current = controller;
    setOpening(true);
    const fromDevice = Array.isArray(source);
    setUploadPercent(fromDevice ? 0 : null);
    setNotice({ message: fromDevice ? "Uploading files…" : "Opening file…", tone: "status" });
    try {
      const value = fromDevice
        ? await openFiles(source, controller.signal, (percent) => {
          if (request !== openRequest.current || controller.signal.aborted) return;
          setUploadPercent(percent);
          if (percent === null) setNotice({ message: "Opening files…", tone: "status" });
        })
        : await openServerFile(source, controller.signal);
      if (request !== openRequest.current) return;
      activateManifest(value);
      datasetChannel.current?.postMessage({
        datasetGeneration: value.dataset_generation,
      });
      setNotice({
        message: `Opened ${value.name} · ${frameCountLabel(value.frame_count)}`,
        tone: "status",
      });
    } catch (error) {
      if (request !== openRequest.current || controller.signal.aborted) return;
      setNotice({ message: message(error), tone: "error" });
    } finally {
      if (request === openRequest.current) {
        openController.current = null;
        setOpening(false);
        setUploadPercent(null);
      }
    }
  }, [activateManifest, rendering]);

  useEffect(() => () => openController.current?.abort(), []);

  useEffect(() => {
    if (!notice || notice.tone === "error" || opening || rendering) return;
    const timer = window.setTimeout(() => setNotice(null), noticeDurationMs(notice.message));
    return () => window.clearTimeout(timer);
  }, [notice, opening, rendering]);

  const dismissActive = useCallback((): boolean => {
    vimSequenceRef.current = { prefix: null, at: 0 };
    if (openDialog) {
      setOpenDialog(false);
    } else if (commandOpen) {
      setCommandOpen(false);
    } else if (helpPopup) {
      setHelpPopup(null);
    } else if (rdfSetupOpen) {
      setRdfSetupOpen(false);
    } else if (figureSheetOpen) {
      setFigureSheetOpen(false);
    } else if (playbackOptionsOpen) {
      setPlaybackOptionsOpen(false);
      requestAnimationFrame(() => {
        document.querySelector<HTMLElement>(".timeline-options > summary")?.focus();
      });
    } else if (workbenchTab) {
      closeWorkbench(true);
    } else if (measurementPlotOpen) {
      closeMeasurementPlot(true);
    } else if (study.plot) {
      closeStudyPlot(true);
    } else if (selectedAtoms.length > 0) {
      setSelectedAtoms([]);
    } else {
      return false;
    }
    return true;
  }, [
    closeMeasurementPlot,
    closeStudyPlot,
    closeWorkbench,
    commandOpen,
    openDialog,
    figureSheetOpen,
    measurementPlotOpen,
    rdfSetupOpen,
    playbackOptionsOpen,
    selectedAtoms.length,
    helpPopup,
    study.plot,
    workbenchTab,
  ]);

  const runVimNavigation = useCallback((action: VimNavigationAction) => {
    if (action === "commands") {
      showCommands();
      return;
    }
    if (action === "first-frame") {
      setPlaying(false);
      setFrame(0);
      return;
    }
    if (action === "last-frame") {
      setPlaying(false);
      setFrame((manifest?.frame_count ?? 1) - 1);
      return;
    }
    const delta = {
      "next-frame": 1,
      "next-ten-frames": 10,
      "previous-frame": -1,
      "previous-ten-frames": -10,
    }[action];
    setPlaying(false);
    stepFrame(delta);
  }, [manifest?.frame_count, setFrame, showCommands, stepFrame]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.isComposing) return;
      const target = event.target as HTMLElement | null;
      if (helpPopup || (openDialog && event.key !== "Escape")) return;
      const primaryModifier = event.metaKey !== event.ctrlKey && !event.altKey;
      if (primaryModifier && event.shiftKey && event.key.toLowerCase() === "s") {
        event.preventDefault();
        showRender();
        return;
      }
      if (primaryModifier && !event.shiftKey && event.key.toLowerCase() === "o") {
        event.preventDefault();
        if (!staticDemo) showOpen();
        return;
      }
      if (primaryModifier && !event.shiftKey && event.key.toLowerCase() === "k") {
        event.preventDefault();
        showCommands();
        return;
      }
      if (rendering) return;
      if (vimMode && event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey && event.key === "[") {
        event.preventDefault();
        dismissActive();
        return;
      }
      if (event.key === "Escape") {
        if (dismissActive()) event.preventDefault();
        return;
      }
      if (workbenchVisible && workbenchTab === "edit" && !commandOpen
          && !isTextEditingTarget(target) && !event.repeat && !event.shiftKey
          && manifest?.frame_count === 1 && !autoRefresh && frame) {
        if (omittedAtom !== null && primaryModifier && event.key.toLowerCase() === "z") {
          event.preventDefault();
          setOmittedAtom(null);
          return;
        }
        if (omittedAtom === null && editTarget === "atom" && selectedAtoms.length === 1
            && selectedAtom !== null && manifest.topology.atom_count > 1
            && !event.ctrlKey && !event.metaKey && !event.altKey
            && (event.key === "Delete" || event.key === "Backspace")) {
          event.preventDefault();
          setOmittedAtom(selectedAtom);
          return;
        }
      }
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (isTextEditingTarget(target)) return;
      if (isActivationTarget(target) && (event.key === "Enter" || event.code === "Space")) return;
      if (event.key === "/") {
        event.preventDefault();
        if (!event.repeat) showCommands();
        return;
      }
      if (event.key === "?") {
        event.preventDefault();
        if (!event.repeat) showShortcuts();
        return;
      }
      if (commandOpen || helpPopup) return;
      if (vimMode) {
        const now = performance.now();
        const activePrefix = now - vimSequenceRef.current.at <= 750
          ? vimSequenceRef.current.prefix
          : null;
        if (event.repeat && event.key === "g") {
          event.preventDefault();
          return;
        }
        const resolution = resolveVimNavigation(event.key, activePrefix);
        vimSequenceRef.current = { prefix: resolution.prefix, at: resolution.prefix ? now : 0 };
        if (resolution.prefix) {
          if (!event.repeat) event.preventDefault();
          return;
        }
        if (resolution.action) {
          event.preventDefault();
          runVimNavigation(resolution.action);
          return;
        }
      }
      if (event.key.toLowerCase() === "v" && capabilities && !event.repeat) {
        if (workbenchVisible && workbenchTab === "view") closeWorkbench(true);
        else openWorkbench("view", true);
      } else if (event.key.toLowerCase() === "e" && capabilities && !event.repeat) {
        if (workbenchVisible && workbenchTab === "edit") closeWorkbench(true);
        else {
          setEditTarget("cell");
          openWorkbench("edit", true);
        }
      } else if (event.key.toLowerCase() === "w" && capabilities?.water && !event.repeat) {
        updatePresentation({ water: presentation.water === "hide" ? "show" : "hide" });
      } else if (event.key.toLowerCase() === "b" && !event.repeat) {
        updatePresentation({ mode: presentation.mode === "lines" ? "ball-stick" : "lines" });
      } else if (event.key.toLowerCase() === "c" && cellAvailable && !event.repeat) {
        updatePresentation({ cell: !presentation.cell });
      } else if (event.key.toLowerCase() === "f" && forceAvailable && !event.repeat) {
        updatePresentation({ forces: !presentation.forces });
      } else if (event.code === "Space" && !event.repeat) {
        event.preventDefault();
        if ((manifest?.frame_count ?? 0) > 1) setPlaying((value) => !value);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setPlaying(false);
        stepFrame(-(event.shiftKey ? 10 : 1));
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setPlaying(false);
        stepFrame(event.shiftKey ? 10 : 1);
      } else if (event.key === "Home" && !event.repeat) {
        event.preventDefault();
        setPlaying(false);
        setFrame(0);
      } else if (event.key === "End" && !event.repeat) {
        event.preventDefault();
        setPlaying(false);
        setFrame((manifest?.frame_count ?? 1) - 1);
      } else if (event.key.toLowerCase() === "m" && canPlay && !event.repeat) {
        event.preventDefault();
        toggleCurrentBookmark();
      } else if (event.key.toLowerCase() === "r" && !event.repeat) {
        event.preventDefault();
        setResetSignal((value) => value + 1);
      } else if (["1", "2", "3", "4"].includes(event.key) && !event.shiftKey && !event.repeat) {
        event.preventDefault();
        selectView(({ "1": "perspective", "2": "xy", "3": "xz", "4": "yz" } as const)[event.key as "1" | "2" | "3" | "4"]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    autoRefresh, editTarget, frame, manifest, omittedAtom, selectedAtom, selectedAtoms.length,
    capabilities?.water,
    canPlay,
    cellAvailable,
    closeWorkbench,
    commandOpen,
    dismissActive,
    openDialog,
    forceAvailable,
    manifest?.frame_count,
    openWorkbench,
    presentation,
    rendering,
    runVimNavigation,
    selectView,
    setFrame,
    helpPopup,
    stepFrame,
    toggleCurrentBookmark,
    showCommands,
    showOpen,
    showRender,
    showShortcuts,
    updatePresentation,
    workbenchTab,
    workbenchVisible,
    vimMode,
  ]);

  const resolveCommandAction = useCallback((query: string): CommandAction | null => {
    const atom = manifest
      ? parseAtomJumpCommand(query, {
        atomCount: manifest.topology.atom_count,
        symbolAt: (index) => atomSymbol(manifest, index),
        atomNames: manifest.topology.atom_names,
      })
      : null;
    if (atom !== null) {
      const selection = { atom, image: [0, 0, 0] as CellOffset };
      return {
        id: `select-atom-${atom}`,
        label: `Select ${atomSelectionLabel(manifest!, selection)}`,
        keywords: "atom inspect jump",
        detail: "Jump",
        run: () => {
          selectAtom(selection);
          setCommandOpen(false);
        },
      };
    }
    const distance = parseWithinSelectionCommand(query);
    if (distance === null) return null;
    return {
      id: `select-within-${distance}`,
      label: `Select within ${formatNumber(distance)} Å of selection`,
      keywords: "nearby radius distance atoms",
      detail: selectedAtoms.length > 0 && selectionIndex ? "Run" : "Select atoms first",
      disabled: selectedAtoms.length === 0 || !selectionIndex,
      run: () => {
        selectWithinDistance(distance);
        setCommandOpen(false);
      },
    };
  }, [manifest, selectAtom, selectWithinDistance, selectedAtoms.length, selectionIndex]);

  const commands = useMemo<CommandAction[]>(() => {
    const run = (action: () => void) => () => {
      action();
      setCommandOpen(false);
    };
    const actions: CommandAction[] = [
      {
        id: "open",
        label: staticDemo ? "Open files in local PQViewer" : "Open files",
        keywords: "structure trajectory PQ ASE load",
        detail: staticDemo ? "Install locally" : shortcutLabels.open,
        disabled: staticDemo,
        run: run(showOpen),
      },
      { id: "play", label: playing ? "Pause trajectory" : "Play trajectory", keywords: "movie animation", detail: "Space", disabled: !canPlay, run: run(() => setPlaying((value) => !value)) },
      { id: "previous", label: "Previous frame", keywords: "back step", detail: "←", disabled: !canPlay || frameIndex === 0, run: run(() => { setPlaying(false); stepFrame(-1); }) },
      { id: "next", label: "Next frame", keywords: "forward step", detail: "→", disabled: !canPlay || frameIndex >= (manifest?.frame_count ?? 1) - 1, run: run(() => { setPlaying(false); stepFrame(1); }) },
      { id: "first", label: "First frame", keywords: "start beginning", detail: "Home", disabled: !canPlay || frameIndex === 0, run: run(() => { setPlaying(false); setFrame(0); }) },
      { id: "last", label: "Last frame", keywords: "end final", detail: "End", disabled: !canPlay || frameIndex >= (manifest?.frame_count ?? 1) - 1, run: run(() => { setPlaying(false); setFrame((manifest?.frame_count ?? 1) - 1); }) },
      {
        id: "frame-bookmark",
        label: currentBookmarked ? "Remove frame bookmark" : "Bookmark current frame",
        keywords: "trajectory mark remember frame",
        detail: "M",
        disabled: !displayedFrameMark,
        run: run(toggleCurrentBookmark),
      },
      {
        id: "frame-reference",
        label: "Set current frame as reference",
        keywords: "trajectory reference displacement compare",
        disabled: !displayedFrameMark,
        run: run(setCurrentReference),
      },
      ...(study.reference ? [{
        id: "frame-reference-go",
        label: "Go to reference frame",
        keywords: "trajectory reference jump",
        detail: `Frame ${study.reference.index + 1}`,
        run: run(() => {
          setPlaying(false);
          setFrame(study.reference!.index);
        }),
      }, {
        id: "frame-reference-clear",
        label: "Clear reference frame",
        keywords: "trajectory reference displacement",
        run: run(() => dispatchStudy({ type: "clear-reference" })),
      }] : []),
      {
        id: "track-trail",
        label: study.tracking === "trail" ? "Hide selected-atom trails" : "Track selected atoms",
        keywords: "trajectory trail path motion history",
        disabled: !trackingAvailable,
        run: run(() => setTrackingMode("trail")),
      },
      {
        id: "track-displacement",
        label: study.tracking === "displacement" ? "Hide displacement vectors" : "Show displacement from reference",
        keywords: "trajectory movement vector reference atoms",
        detail: study.reference ? frameMarkLabel(study.reference) : "Set a reference first",
        disabled: !trackingAvailable || !study.reference,
        run: run(() => setTrackingMode("displacement")),
      },
      ...(comparablePins.length >= 2 ? [{
        id: "measurement-compare",
        label: "Compare pinned measurements",
        keywords: "trajectory plot distance angle dihedral lines",
        detail: `${comparablePins.length} lines`,
        run: run(comparePinnedMeasurements),
      }] : []),
      ...propertySeries.map((series) => ({
        id: `plot-property-${series.name}`,
        label: `Plot ${series.label}`,
        keywords: `trajectory property scalar ${series.name}`,
        detail: series.unit,
        run: run(() => showPropertyPlot(series)),
      })),
      {
        id: "analysis-rdf",
        label: "Pair distribution",
        keywords: "trajectory rdf radial distribution structure analysis",
        detail: analysisAvailable
          ? "PQAnalysis"
          : staticDemo ? "Available locally" : "Full periodic cell required",
        disabled: !analysisAvailable,
        run: run(() => showRdfSetup("rdf")),
      },
      {
        id: "analysis-coordination",
        label: "Coordination",
        keywords: "trajectory coordination number rdf structure analysis",
        detail: analysisAvailable
          ? "PQAnalysis"
          : staticDemo ? "Available locally" : "Full periodic cell required",
        disabled: !analysisAvailable,
        run: run(() => showRdfSetup("coordination")),
      },
      { id: "fit", label: "Fit structure", keywords: "reset camera center", detail: "R", disabled: !manifest?.frame_count, run: run(() => setResetSignal((value) => value + 1)) },
      ...(["perspective", "xy", "xz", "yz"] as ViewPreset[]).map((view, index) => ({
        id: `view-${view}`,
        label: view === "perspective" ? "Perspective view" : `${view.toUpperCase()} view`,
        keywords: "camera orientation axis",
        detail: view === viewPreset ? "Current" : String(index + 1),
        run: run(() => selectView(view)),
      })),
      { id: "view-tools", label: workbenchVisible && workbenchTab === "view" ? "Close View tools" : "Open View tools", keywords: "display representation appearance settings", breadcrumb: "Viewer tools", detail: "V", disabled: !capabilities, run: run(() => workbenchVisible && workbenchTab === "view" ? closeWorkbench(false) : openWorkbench("view")) },
      { id: "edit-tools", label: workbenchVisible && workbenchTab === "edit" ? "Close Edit tools" : "Open Edit tools", keywords: "structure atom element coordinates lattice vectors pbc cell", breadcrumb: "Viewer tools", detail: "E", disabled: !manifest || !frame, run: run(() => {
        if (workbenchVisible && workbenchTab === "edit") closeWorkbench(false);
        else {
          setEditTarget("cell");
          openWorkbench("edit");
        }
      }) },
      { id: "analyze-tools", label: workbenchVisible && workbenchTab === "analyze" ? "Close Analyze tools" : "Open Analyze tools", keywords: "selection inspect measure distance angle dihedral rdf coordination", breadcrumb: "Viewer tools", disabled: !manifest || !frame, run: run(() => workbenchVisible && workbenchTab === "analyze" ? closeWorkbench(false) : openWorkbench("analyze")) },
      { id: "setting-representation", label: "Representation", keywords: "view display style ball stick spacefill licorice lines ribbon protein polyhedra surface", breadcrumb: "View › Representation", disabled: !capabilities, run: run(() => openSetting("view", "view-representation")) },
      { id: "setting-atom-appearance", label: "Atom color and size", keywords: "atom atoms color colour element residue chain structure radius size bond thickness hydrogen", breadcrumb: "View › Atoms", disabled: !capabilities, run: run(() => openSetting("view", "view-atoms")) },
      { id: "setting-bonds", label: "Bond display", keywords: "bond bonds connectivity crossing across through boundary periodic unit cell clip clutter connection", breadcrumb: "View › Layers › Bonds", disabled: !capabilities, run: run(() => openSetting("view", "view-bonds")) },
      { id: "setting-periodic", label: "Periodic images and wrapping", keywords: "unit cell box periodic pbc wrap unwrap reconstruct molecule repeat replicate supercell mirror centered crossing boundary", breadcrumb: "View › Periodic cell", disabled: !cellAvailable, discoverableWhenDisabled: true, run: run(() => openSetting("view", "view-periodic")) },
      { id: "setting-quality", label: "Rendering quality", keywords: "view render quality tessellation interactive high", breadcrumb: "View › Rendering", run: run(() => openSetting("view", "view-rendering")) },
      { id: "setting-cell", label: "Cell lengths and angles", keywords: "edit unit cell lattice parameters lengths angles alpha beta gamma pbc periodic axes", breadcrumb: "Edit › Cell", disabled: !manifest || !frame, run: run(() => {
        setEditTarget("cell");
        openSetting("edit", "edit-cell");
      }) },
      { id: "setting-cell-vectors", label: "Cell lattice vectors", keywords: "edit cell lattice vectors matrix ax ay az bx by bz cx cy cz", breadcrumb: "Edit › Cell › Vectors", disabled: !manifest || !frame, run: run(() => {
        setEditTarget("cell");
        openSetting("edit", "edit-cell-vectors");
      }) },
      { id: "setting-atom-edit", label: "Edit selected atom", keywords: "edit atom element identity coordinates position x y z", breadcrumb: "Edit › Atom", disabled: selectedAtoms.length !== 1, discoverableWhenDisabled: true, detail: selectedAtoms.length === 1 ? undefined : "Select one atom first", run: run(() => {
        setEditTarget("atom");
        openSetting("edit", "edit-atom");
      }) },
      { id: "setting-measurement", label: "Distance, angle, and dihedral", keywords: "analyze measure measurement distance bond length angle dihedral select two three four atoms", breadcrumb: "Analyze › Measurements", disabled: !manifest || !frame, run: run(() => openSetting("analyze", "analyze-measurement")) },
      { id: "setting-export-background", label: "Transparent figure background", keywords: "export transparent transparency alpha background image png publication", breadcrumb: "Export › File", disabled: !canRender, run: run(() => openFigureSetting("export-background")) },
      { id: "download-structure", label: "Download current structure", keywords: "save export extxyz atoms cell", detail: "EXTXYZ", disabled: !manifest || !frame, run: run(downloadStructure) },
      ...(hasStructureEdits ? [{
        id: "reset-structure-edits",
        label: "Reset local structure edits",
        keywords: "undo restore atom cell",
        run: run(resetStructureEdits),
      }] : []),
      ...([
        ["molecule", "Molecule"],
        ["protein", "Protein"],
        ["liquid", "Liquid"],
        ["crystal", "Crystal"],
        ["mof", "MOF"],
        ["trajectory", "Trajectory"],
      ] as const).map(([selected, label]) => ({
        id: `profile-${selected}`,
        label: `Preset · ${label}`,
        keywords: "representation scientific view style",
        detail: profile === selected ? "Current" : undefined,
        disabled: selected === "protein"
          ? !capabilities?.ribbon
          : selected === "liquid"
            ? !cellAvailable || !capabilities?.water
            : selected === "crystal" || selected === "mof"
              ? !cellAvailable
            : selected === "trajectory" ? !canPlay : false,
        run: run(() => applySceneProfile(selected)),
      })),
      { id: "export", label: "Quick export PNG", keywords: "render image png publication save", breadcrumb: "Export", detail: shortcutLabels.export, disabled: !canRender, run: run(showRender) },
      { id: "figure-options", label: "Export figure", keywords: "render image tiff dpi transparent labels legend scale publication", breadcrumb: "Export", disabled: !canRender, run: run(showFigureSheet) },
      { id: "figure-save-recipe", label: "Save figure recipe", keywords: "reproducible view camera scene json", detail: hasStructureEdits ? "Download edited structure first" : undefined, disabled: !canRender || hasStructureEdits, run: run(saveFigureRecipe) },
      { id: "figure-open-recipe", label: "Open figure recipe", keywords: "restore reproducible view camera scene json", disabled: !manifest, run: run(showRecipeOpen) },
      ...(["auto-motifs", "ball-stick", "spacefill", "licorice", "lines"] as RepresentationMode[]).map((mode) => ({
        id: `mode-${mode}`,
        label: `Representation · ${representationLabel(mode)}`,
        keywords: "style atoms bonds",
        detail: mode === presentation.mode ? "Current" : undefined,
        run: run(() => updatePresentation({ mode })),
      })),
      ...(capabilities?.ribbon ? [{
        id: "mode-ribbon",
        label: "Representation · Ribbon",
        keywords: "style protein backbone",
        detail: presentation.mode === "ribbon" ? "Current" : undefined,
        run: run(() => updatePresentation({ mode: "ribbon" })),
      }] : []),
      {
        id: "mode-polyhedra",
        label: "Representation · Polyhedra",
        keywords: "style crystal coordination octahedra tetrahedra polygons",
        detail: capabilities?.polyhedra
          ? presentation.mode === "polyhedra" ? "Current" : "Bond-derived"
          : capabilities?.polyhedraReason ?? POLYHEDRA_REQUIREMENT,
        disabled: !capabilities?.polyhedra,
        discoverableWhenDisabled: true,
        run: run(() => updatePresentation({ mode: "polyhedra" })),
      },
      {
        id: "mode-surface",
        label: "Representation · Surface",
        keywords: "style molecular surface solvent vdw density",
        detail: presentation.mode === "surface" ? "Current · interactive" : "Interactive",
        run: run(() => updatePresentation({ mode: "surface" })),
      },
      ...(capabilities?.water ? [{ id: "water", label: presentation.water === "hide" ? "Show water" : "Hide water", keywords: "solvent", detail: "W", run: run(() => updatePresentation({ water: presentation.water === "hide" ? "show" : "hide" })) }] : []),
      {
        id: "bonds",
        label: presentation.bonds ? "Hide bonds" : "Show bonds",
        keywords: "connections topology periodic clutter",
        disabled: presentation.mode === "spacefill"
          || presentation.mode === "ribbon"
          || presentation.mode === "polyhedra",
        run: run(() => updatePresentation({ bonds: !presentation.bonds })),
      },
      ...(cellAvailable ? [{ id: "cell", label: presentation.cell ? "Hide cell" : "Show cell", keywords: "box periodic pbc", detail: "C", run: run(() => updatePresentation({ cell: !presentation.cell })) }] : []),
      ...(forceAvailable ? [{ id: "forces", label: presentation.forces ? "Hide forces" : "Show forces", keywords: "vectors arrows", detail: "F", run: run(() => updatePresentation({ forces: !presentation.forces })) }] : []),
      ...(velocityAvailable ? [{ id: "velocities", label: presentation.velocities ? "Hide velocities" : "Show velocities", keywords: "vectors arrows motion speed", run: run(() => updatePresentation({ velocities: !presentation.velocities })) }] : []),
      ...(cellAvailable ? ([
        ["atom", "Atom coordinates"],
        ["molecule", "Molecule coordinates"],
        ["unwrapped", "Unwrapped coordinates"],
        ["none", "Source coordinates"],
      ] as const).map(([wrap, label]) => ({
        id: `wrap-${wrap}`,
        label,
        keywords: "periodic cell boundary coordinates",
        detail: presentation.wrap === wrap ? "Current" : undefined,
        run: run(() => updatePresentation({ wrap })),
      })) : []),
      ...(cellAvailable ? [{
        id: "cell-center-pq",
        label: "Center cell at PQ origin",
        keywords: "periodic centered cell origin zero",
        detail: sameCellOrigin(presentation.cellOrigin, [0, 0, 0]) ? "Current" : undefined,
        run: run(() => updatePresentation({ cellOrigin: [0, 0, 0] })),
      }, {
        id: "cell-center-structure",
        label: "Center cell on structure",
        keywords: "periodic centered centroid atoms",
        disabled: structureCellOrigin === null,
        detail: structureCellOrigin && sameCellOrigin(presentation.cellOrigin, structureCellOrigin)
          ? "Current"
          : undefined,
        run: run(() => {
          if (structureCellOrigin) updatePresentation({ cellOrigin: structureCellOrigin });
        }),
      }, {
        id: "cell-center-selection",
        label: "Center cell on selection",
        keywords: "periodic centered centroid selected atoms",
        disabled: selectionCellOrigin === null,
        detail: selectionCellOrigin && sameCellOrigin(presentation.cellOrigin, selectionCellOrigin)
          ? "Current"
          : selectedAtoms.length === 0 ? "Select atoms first" : undefined,
        run: run(() => {
          if (selectionCellOrigin) updatePresentation({ cellOrigin: selectionCellOrigin });
        }),
      }, ...(["a", "b", "c"] as const).map((axis, index) => ({
        id: `mirror-${axis}`,
        label: `Mirror ${axis}`,
        keywords: "periodic reflect flip cell axis",
        detail: presentation.mirror[index] ? "On" : "Off",
        run: run(() => updatePresentation({
          mirror: presentation.mirror.map((value, current) => (
            current === index ? !value : value
          )) as [boolean, boolean, boolean],
        })),
      })), {
        id: "repeat-3-3-1",
        label: "Repeat 3 × 3 × 1",
        keywords: "periodic supercell images replicate",
        disabled: !canUseRepeatCounts([3, 3, 1], pbc, manifest?.topology.atom_count ?? 0),
        run: run(() => updatePresentation({
          images: repeatImages([3, 3, 1], pbc),
        })),
      }, {
        id: "periodic-reset",
        label: "Reset periodic display",
        keywords: "periodic cell coordinates mirror repeat default",
        run: run(() => updatePresentation(defaultPeriodicPresentation())),
      }] : []),
      ...selectableElements.map((atomicNumber) => ({
        id: `select-element-${atomicNumber}`,
        label: `Select ${ELEMENT_NAMES[atomicNumber]}`,
        keywords: `${ELEMENT_SYMBOLS[atomicNumber]} element atoms`,
        detail: ELEMENT_SYMBOLS[atomicNumber],
        run: run(() => selectElement(atomicNumber)),
      })),
      ...(["protein", "ions"] as const).filter((group) => biomoleculeGroups[group].size > 0)
        .map((group) => ({
          id: `select-${group}`,
          label: `Select ${group}`,
          keywords: "residue atoms biomolecule selection",
          run: run(() => {
            const atoms = selectionIndex?.selectAtoms(biomoleculeGroups[group]) ?? [];
            if (!atoms.length) {
              setNotice({ message: `No visible ${group} found.`, tone: "status" });
              return;
            }
            applyScientificSelection(atoms, `${group} · ${atomCountLabel(atoms.length)}`);
          }),
        })),
      ...(selectionContext?.waterAtoms.size ? [{
        id: "select-water",
        label: "Select water",
        keywords: "solvent molecule H2O atoms",
        run: run(selectWater),
      }] : []),
      ...(selectionAnchor ? ([
        ["atom", "Select anchor atom"],
        ["element", "Select anchor element"],
        ["molecule", "Select anchor molecule"],
        ["residue", "Select anchor residue"],
        ["component", "Select connected component"],
      ] as const).map(([scope, label]) => ({
        id: `select-scope-${scope}`,
        label,
        keywords: "selection scope expand atoms",
        disabled: (scope === "component" && !selectionIndex?.hasConnectivity),
        run: run(() => selectScope(scope)),
      })) : []),
      ...namedSelections.map((named, index) => ({
        id: `selection-saved-${index}`,
        label: `Recall selection · ${named.name}`,
        keywords: "saved named atoms",
        detail: atomCountLabel(named.selections.length),
        run: run(() => recallNamedSelection(named)),
      })),
      ...(selectionIntent === "measurement"
        && selectedAtoms.length >= 2
        && selectedAtoms.length <= 4 ? [{
        id: "pin-measurement",
        label: "Pin measurement",
        keywords: "selection distance angle dihedral keep",
        run: run(pinSelectedMeasurement),
      }] : []),
      ...(selectionIntent === "measurement"
        && cellAvailable
        && pbc.some(Boolean)
        && selectedAtoms.length >= 2
        && selectedAtoms.length <= 4 ? [{
        id: "measurement-geometry",
        label: minimumImage ? "Use displayed-image geometry" : "Use minimum-image geometry",
        keywords: "selection measurement periodic distance image",
        detail: minimumImage ? "Minimum image" : "Displayed images",
        run: run(() => setMinimumImage((current) => !current)),
      }] : []),
      ...pinnedMeasurements.map((pin) => ({
        id: `measurement-pinned-${pin.id}`,
        label: `Recall pinned measurement ${pin.id}`,
        keywords: "selection distance angle dihedral",
        detail: `${pin.selections.length} atoms`,
        run: run(() => restorePinnedMeasurement(pin)),
      })),
      ...(canPlotMeasurement ? [{
        id: "plot-measurement",
        label: measurementPlotOpen ? "Hide measurement plot" : "Plot measurement",
        keywords: "selection trajectory distance angle dihedral graph",
        run: run(() => measurementPlotOpen
          ? closeMeasurementPlot(false)
          : showMeasurementPlot()),
      }] : []),
      ...(selectedAtoms.length === 1 && selectedAtom !== null ? [{
        id: "inspect-selection",
        label: "Inspect selected atom",
        keywords: "selection properties coordinates",
        breadcrumb: "Analyze › Atom",
        run: run(() => openWorkbench("analyze")),
      }] : []),
      ...(selectedAtoms.length > 0 ? [{
        id: "clear-selection",
        label: "Clear atom selection",
        keywords: "deselect atoms measurement",
        detail: "Esc",
        run: run(() => setSelectedAtoms([])),
      }] : []),
      { id: "help", label: "Help", keywords: "docs documentation guide", run: run(() => showHelpPopup("help")) },
      { id: "shortcuts", label: "Keyboard shortcuts", keywords: "help keys vim", detail: "?", run: run(showShortcuts) },
      { id: "vim", label: vimMode ? "Disable Vim navigation" : "Enable Vim navigation", keywords: "keyboard linux hjkl", detail: vimMode ? "On" : "Off", run: run(() => setVimMode((value) => !value)) },
    ];
    return actions.map((action) => ({
      ...action,
      run: () => {
        action.run();
        setRecentCommandIds((current) => [action.id, ...current.filter((id) => id !== action.id)].slice(0, 8));
      },
    }));
  }, [
    applySceneProfile,
    canPlay,
    canPlotMeasurement,
    canRender,
    analysisAvailable,
    capabilities,
    cellAvailable,
    closeMeasurementPlot,
    closeWorkbench,
    comparablePins,
    comparePinnedMeasurements,
    currentBookmarked,
    displayedFrameMark,
    downloadStructure,
    frame,
    forceAvailable,
    frameIndex,
    hasStructureEdits,
    manifest,
    measurementPlotOpen,
    minimumImage,
    namedSelections,
    openFigureSetting,
    openSetting,
    openWorkbench,
    pinSelectedMeasurement,
    playing,
    pinnedMeasurements,
    pbc,
    profile,
    presentation,
    propertySeries,
    recallNamedSelection,
    restorePinnedMeasurement,
    resetStructureEdits,
    selectView,
    selectElement,
    selectScope,
    applyScientificSelection,
    biomoleculeGroups,
    selectWater,
    selectableElements,
    selectionAnchor,
    selectionContext,
    selectionIndex,
    selectionIntent,
    selectionCellOrigin,
    setFrame,
    shortcutLabels,
    showOpen,
    showPropertyPlot,
    showRdfSetup,
    saveFigureRecipe,
    showFigureSheet,
    showMeasurementPlot,
    showRecipeOpen,
    showRender,
    showHelpPopup,
    showShortcuts,
    stepFrame,
    study.reference,
    study.tracking,
    setCurrentReference,
    setTrackingMode,
    toggleCurrentBookmark,
    trackingAvailable,
    updatePresentation,
    velocityAvailable,
    viewPreset,
    vimMode,
    workbenchTab,
    workbenchVisible,
    selectedAtom,
    selectedAtoms.length,
    structureCellOrigin,
  ]);
  const commandContextIds = useMemo(() => [
    ...(selectedAtoms.length === 1 && selectedAtom !== null ? ["inspect-selection", "clear-selection"] : []),
    ...(selectionAnchor ? ["select-scope-element", "select-scope-molecule"] : []),
    ...(selectionIntent === "measurement"
      && selectedAtoms.length >= 2
      && selectedAtoms.length <= 4 ? ["pin-measurement"] : []),
    ...(canPlotMeasurement ? ["plot-measurement"] : []),
    ...(canPlay && displayedFrameMark ? ["frame-bookmark", "frame-reference"] : []),
    ...(trackingAvailable ? ["track-trail"] : []),
    ...(study.reference && trackingAvailable ? ["track-displacement"] : []),
    ...(comparablePins.length >= 2 ? ["measurement-compare"] : []),
    ...(analysisAvailable ? ["analysis-rdf"] : []),
    ...(canPlay ? ["play", "previous", "next"] : []),
    "fit",
    "view-tools",
    "edit-tools",
    "analyze-tools",
    "figure-options",
  ], [
    canPlay,
    canPlotMeasurement,
    analysisAvailable,
    comparablePins.length,
    displayedFrameMark,
    selectedAtom,
    selectedAtoms.length,
    selectionAnchor,
    selectionIntent,
    study.reference,
    trackingAvailable,
  ]);
  const workspaceClass = [
    "workspace",
    workbenchVisible ? "workbench-open" : "workbench-closed",
    workbenchExpanded ? "workbench-expanded" : "",
    rendering ? "is-rendering" : "",
    canPlay ? "timeline-present" : "timeline-absent",
    selectedAtoms.length > 0 ? "selection-present" : "",
    figureSheetOpen ? "figure-sheet-open" : "",
    measurementPlotOpen || study.plot ? "measurement-plot-open" : "",
    playbackOptionsOpen ? "playback-options-open" : "",
  ].filter(Boolean).join(" ");
  return (
    <main
      className="app-shell"
      onDragEnter={(event) => {
        event.preventDefault();
        if (rendering || staticDemo) return;
        dragDepth.current += 1;
        setDropActive(true);
      }}
      onDragOver={(event) => event.preventDefault()}
      onDragLeave={(event) => {
        event.preventDefault();
        dragDepth.current = Math.max(0, dragDepth.current - 1);
        if (dragDepth.current === 0) setDropActive(false);
      }}
      onDrop={(event) => {
        event.preventDefault();
        dragDepth.current = 0;
        setDropActive(false);
        if (rendering || staticDemo) return;
        void openSource([...event.dataTransfer.files]);
      }}
    >
      <input
        ref={fileInputRef}
        className="sr-only file-input"
        type="file"
        tabIndex={-1}
        disabled={rendering}
        multiple
        onChange={(event) => {
          if (rendering) return;
          void openSource([...(event.currentTarget.files ?? [])]);
          event.currentTarget.value = "";
        }}
      />
      <input
        ref={recipeInputRef}
        className="sr-only file-input"
        type="file"
        accept=".pqfigure.json,.pqv.json,application/json"
        tabIndex={-1}
        disabled={rendering}
        onChange={(event) => {
          const file = event.currentTarget.files?.[0];
          if (file && !rendering) void openFigureRecipeFile(file);
          event.currentTarget.value = "";
        }}
      />
      <div className={workspaceClass} aria-busy={loadState === "loading" || frameLoading || opening || rendering}>
        <AppHeader
          className="topbar"
          status={<HeaderStatus
            checks={[
              { label: "Server connection", state: staticDemo ? "skipped" : health.state,
                detail: staticDemo ? "This demo runs without a server." : undefined },
              {
                label: "Trajectory and frames",
                state: loadState === "error" || frameError ? "fail" : opening || loadState === "loading" ? "pending"
                  : frame ? "pass" : "skipped",
                detail: loadState === "error" || frameError ? "The current trajectory or frame could not be read."
                  : !frame && loadState === "ready" ? "Open a trajectory to check its frames." : undefined,
              },
              {
                label: "3D rendering (WebGL 2)",
                state: graphicsError ? "fail" : sceneInfo ? "pass" : manifest?.frame_count ? "pending" : "skipped",
                detail: graphicsError ? "Enable graphics acceleration or try a browser with WebGL 2." : undefined,
              },
              ...(!staticDemo && autoRefresh ? [{
                label: "Trajectory auto-refresh",
                state: watchFailed ? "fail" as const : opening || rendering || playing || hasStructureEdits
                  ? "skipped" as const : health.state,
                detail: watchFailed ? "The source could not be refreshed."
                  : hasStructureEdits ? "Paused while the trajectory has unsaved edits."
                  : playing ? "Paused during playback." : undefined,
              }] : []),
            ]}
          />}
          name="PQViewer"
          logo={`${import.meta.env.BASE_URL}pq-logo.png`}
          actionsClassName="topbar-tools"
          context={manifest?.name || "Molecular trajectory"}
          files={manifest?.frame_count ? (manifest.source?.segments ?? [])
            .flatMap(({ path, input }) => [input, path])
            .filter((file): file is string => Boolean(file))
            .map((file) => file.split(/[\\/]/).at(-1) || file)
            .filter((name, index, names) => names.indexOf(name) === index)
            .concat(manifest.source?.segments?.some(({ path, input }) => path || input) ? [] : [manifest.name])
            : undefined}
          search={<SearchTrigger

              label="Search…"
              accessibleName="Search atoms, settings, and commands"
              shortcut={shortcutLabels.commands}
              open={commandOpen}
              disabled={rendering}
              onOpen={showCommands}
            />}
          actions={<>
            <button
              className="open-button"
              data-header-action=""
              type="button"
              disabled={rendering || staticDemo}
              aria-label="Open"
              aria-haspopup="dialog"
              aria-expanded={openDialog}
              aria-keyshortcuts="Meta+O Control+O"
              title={staticDemo ? "Open local files with the installed Python viewer" : undefined}
              onClick={showOpen}
            ><FolderOpen aria-hidden="true" /><span className="pq-header-action-label">Open</span></button>

            <button
              ref={toolsButtonRef}
              aria-label="Tools"
              title="Tools"
              className="tools-button"
              data-header-action=""
              type="button"
              aria-controls="workbench"
              aria-expanded={workbenchVisible}
              disabled={rendering || !capabilities}
              onClick={() => workbenchVisible ? closeWorkbench(false) : openWorkbench("view", true)}
            ><Toolbox aria-hidden="true" /><span className="pq-header-action-label">Tools</span></button>
            <button
              ref={exportButtonRef}
              className="render-button export-button"
              data-header-action=""
              type="button"
              aria-label="Export figure"
              aria-controls="figure-sheet"
              aria-expanded={figureSheetOpen}
              aria-haspopup="dialog"
              disabled={!canRender || rendering}
              aria-keyshortcuts="Meta+Shift+S Control+Shift+S"
              onClick={() => figureSheetOpen ? setFigureSheetOpen(false) : showFigureSheet()}
            ><Image aria-hidden="true" /><span className="pq-header-action-label">{rendering ? "Exporting…" : "Export"}</span></button>
            <HelpButton open={helpPopup !== null} disabled={rendering} onClick={() => showHelpPopup("help")} />
            <ThemeToggle disabled={rendering} />
          </>}
        />

        {manifest && manifest.frame_count > 0 && capabilities && (
          <CanvasControls
            busy={rendering}
            viewPreset={viewPreset}
            onFit={() => setResetSignal((value) => value + 1)}
            onView={selectView}
          />
        )}

        {manifest && manifest.frame_count > 0 ? (
          <MoleculeScene
            key={sceneRevision}
            ref={moleculeSceneRef}
            manifest={manifest}
            frame={frame}
            preparedTopology={
              sceneTopology?.manifest === manifest
                ? sceneTopology.value
                : null
            }
            presentation={presentation}
            selectedAtoms={selectedAtoms}
            resetSignal={resetSignal}
            viewPreset={viewPreset}
            viewSignal={viewSignal}
            forceScale={forceScale}
            velocityScale={velocityScale}
            trajectoryOverlays={trajectoryOverlays}
            appearance={appearance}
            onSelect={selectAtom}
            onSelectMany={selectManyAtoms}
            onSceneInfo={(info) => {
              if (info) setGraphicsError(false);
              setSceneInfo(info);
            }}
            onEngineError={() => setGraphicsError(true)}
            onSelectionContext={setSelectionContext}
          />
        ) : (
          <div className="canvas-field" />
        )}

        {showElementColors && elementColors && elementColors.length > 0 && !workbenchVisible
          && !measurementPlotOpen && !study.plot && selectedAtoms.length === 0 && (
          <div className="viewport-element-colors">
            <ElementColors colors={elementColors.slice(0, 6)} />
            {elementColors.length > 6 && (
              <button type="button" aria-label={`Show all ${elementColors.length} element colors`}
                onClick={() => openSetting("view", "view-atoms")}>
                +{elementColors.length - 6}
              </button>
            )}
          </div>
        )}

        {manifest
          && manifest.frame_count > 0
          && !(showElementColors && elementColors?.length)
          && !notice
          && !canvasHintDismissed
          && selectedAtoms.length === 0
          && !workbenchVisible
          && !commandOpen
          && !figureSheetOpen
          && (
          <div className="canvas-hint" role="status" aria-label="Viewer controls">
            <span><strong>Drag</strong> to rotate</span>
            <span className="hint-pointer"><strong>Click</strong> an atom to inspect</span>
            <span className="hint-pointer"><strong>Shift-click</strong> to measure</span>
            <span className="hint-touch"><strong>Pinch</strong> to zoom</span>
            <span className="hint-touch"><strong>Tap</strong> an atom to inspect</span>
            <button type="button" aria-label="Dismiss viewer hint" onClick={() => setCanvasHintDismissed(true)}>
              <Icon name="close" />
            </button>
          </div>
        )}

        {manifest && capabilities && <aside
          ref={workbenchRef}
          className={`workbench${workbenchExpanded ? " is-expanded" : ""}`}
          id="workbench"
          aria-labelledby="workbench-title"
          hidden={!workbenchVisible}
          tabIndex={-1}
        >
          <div className="workbench-heading">
            <div className="workbench-heading-copy">
              <strong id="workbench-title">{
                workbenchTab === "view"
                  ? "View"
                  : workbenchTab === "edit"
                    ? editTarget === "atom" && selectedAtoms.length === 1 && selectedAtom !== null
                      ? `Edit ${atomSymbol(manifest, selectedAtom)} · ${selectedAtom + 1}`
                      : "Edit structure"
                    : "Analyze"
              }</strong>
              {workbenchTab === "edit" && (
                <span>{hasStructureEdits ? "Local draft · included in export" : `${manifest.topology.atom_count.toLocaleString()} atoms · frame ${displayedFrameIndex + 1}`}</span>
              )}
              {workbenchTab === "view" && (
                <span>{representationLabel(presentation.mode)} · interactive scene</span>
              )}
              {workbenchTab === "analyze" && selectedAtoms.length === 1 && (
                <span>1 selected · {selectionFormula || "selection"}</span>
              )}
            </div>
            <div className="workbench-heading-actions">
              <button
                className="workbench-expand-button"
                type="button"
                aria-label={workbenchExpanded ? "Collapse tools" : "Expand tools"}
                aria-expanded={workbenchExpanded}
                onClick={() => setWorkbenchExpanded((current) => !current)}
              ><Icon name="next" /></button>
              <button className="icon-button" type="button" disabled={rendering} onClick={() => {
                closeWorkbench(true);
              }} aria-label="Close"><Icon name="close" /></button>
            </div>
          </div>
          <div className="workbench-tabs" role="tablist" aria-label="Viewer inspector">
            <button
              type="button"
              role="tab"
              className={workbenchTab === "view" ? "is-active" : ""}
              aria-selected={workbenchTab === "view"}
              onClick={() => setWorkbenchTab("view")}
            >View</button>
            <button
              type="button"
              role="tab"
              className={workbenchTab === "edit" ? "is-active" : ""}
              aria-selected={workbenchTab === "edit"}
              onClick={() => {
                if (selectedAtoms.length !== 1) setEditTarget("cell");
                setWorkbenchTab("edit");
              }}
            >Edit</button>
            <button
              type="button"
              role="tab"
              className={workbenchTab === "analyze" ? "is-active" : ""}
              aria-selected={workbenchTab === "analyze"}
              onClick={() => setWorkbenchTab("analyze")}
            >Analyze</button>
          </div>
          <div className="workbench-body">
            {workbenchTab === "view" && <ScenePanel
              presentation={presentation}
              capabilities={capabilities}
              hasMetalLinkerBonds={Boolean(sceneTopology?.value?.metalLinkerBonds?.size)}
              cellAvailable={cellAvailable}
              forceAvailable={forceAvailable}
              velocityAvailable={velocityAvailable}
              pbc={pbc}
              atomCount={manifest.topology.atom_count}
              elementColors={elementColors}
              showElementColors={showElementColors}
              onShowElementColors={setShowElementColors}
              hasHydrogens={hasHydrogens}
              hasResidueColor={hasResidueColor}
              hasChainColor={hasChainColor}
              structureCellOrigin={structureCellOrigin}
              selectionCellOrigin={selectionCellOrigin}
              forceScale={forceScale}
              velocityScale={velocityScale}
              onPresentation={updatePresentation}
              onForceScale={setForceScale}
              onVelocityScale={setVelocityScale}
            />}
            {workbenchTab === "edit" && <div className="edit-panel">
              <div className="edit-target-options" role="group" aria-label="Edit target">
                <button
                  type="button"
                  className={editTarget === "cell" ? "is-active" : ""}
                  aria-pressed={editTarget === "cell"}
                  onClick={() => setEditTarget("cell")}
                >Cell + structure</button>
                <button
                  type="button"
                  className={editTarget === "atom" ? "is-active" : ""}
                  aria-pressed={editTarget === "atom"}
                  disabled={selectedAtoms.length !== 1}
                  title={selectedAtoms.length === 1 ? "Edit the selected atom" : "Select one atom first"}
                  onClick={() => setEditTarget("atom")}
                >Selected atom</button>
              </div>
              {manifest.frame_count === 1 && manifest.topology.atom_count > 1 && frame
                && (omittedAtom !== null || (!autoRefresh && editTarget === "atom" && selectedAtoms.length === 1 && selectedAtom !== null))
                && <section className="workbench-section structure-actions atom-copy-actions">
                  {omittedAtom === null ? (
                    <button type="button" title="Remove from copy (Delete or Backspace)" aria-keyshortcuts="Delete Backspace" aria-label={`Remove atom ${(selectedAtom ?? 0) + 1} from copy`} onClick={() => setOmittedAtom(selectedAtom)}>
                      <Trash2 size={16} aria-hidden="true" />
                    </button>
                  ) : <>
                    <p role="status">Atom {omittedAtom + 1} excluded from copy.</p>
                    <button type="button" onClick={downloadStructure}>Save copy</button>
                    <button type="button" title="Undo removal (Ctrl+Z or ⌘Z)" aria-keyshortcuts="Control+z Meta+z" onClick={() => setOmittedAtom(null)}>Undo</button>
                  </>}
                </section>}
              {editTarget === "cell" && <StructurePanel
                manifest={manifest}
                frame={frame}
                frameIndex={displayedFrameIndex}
                pbc={pbc}
                editedFrame={editedFrames.has(displayedFrameIndex)}
                topologyEdited={topologyEdited}
                revealCellMode={settingTarget === "edit-cell-vectors" ? "vectors" : undefined}
                onCellEdit={editCell}
                onDownload={downloadStructure}
                onReset={resetStructureEdits}
              />}
              {editTarget === "atom" && selectedAtoms.length === 1 && <div data-setting-id="edit-atom">
                <Inspector
                  manifest={manifest}
                  frame={frame}
                  selectedAtom={selectedAtom}
                  selectedPosition={selectedPosition(activeSelectionPositions, 0)}
                  cellAvailable={cellAvailable}
                  editedFrame={editedFrames.has(displayedFrameIndex)}
                  topologyEdited={topologyEdited}
                  editable
                  onEdit={editSelectedAtom}
                />
              </div>}
            </div>}
            {workbenchTab === "analyze" && selectedAtoms.length === 1 && <Inspector
              manifest={manifest}
              frame={frame}
              selectedAtom={selectedAtom}
              selectedPosition={selectedPosition(activeSelectionPositions, 0)}
              cellAvailable={cellAvailable}
              editedFrame={editedFrames.has(displayedFrameIndex)}
              topologyEdited={topologyEdited}
              editable={false}
              onEdit={editSelectedAtom}
              onRequestEdit={() => {
                setEditTarget("atom");
                setWorkbenchTab("edit");
              }}
            />}
            {workbenchTab === "analyze" && selectedAtoms.length !== 1 && <AnalyzePanel
              selectedCount={selectedAtoms.length}
              summary={selectionSummary}
              uniqueAtoms={new Set(selectedAtoms.map(({ atom }) => atom)).size}
              canPlot={canPlotMeasurement}
              plotOpen={measurementPlotOpen}
              canPin={selectionIntent === "measurement" && selectedAtoms.length >= 2 && selectedAtoms.length <= 4}
              analysisAvailable={analysisAvailable}
              staticDemo={staticDemo}
              onPlot={() => measurementPlotOpen ? closeMeasurementPlot(false) : showMeasurementPlot()}
              onPin={pinSelectedMeasurement}
              onRdf={() => showRdfSetup("rdf")}
              onCoordination={() => showRdfSetup("coordination")}
              onClear={() => setSelectedAtoms([])}
            />}
          </div>
        </aside>}

        {manifest && pinnedMeasurements.length > 0 && selectionIndex && (
          <PinnedMeasurements
            manifest={manifest}
            pins={pinnedMeasurements}
            index={selectionIndex}
            cell={selectionContext?.cell ?? null}
            pbc={pbc}
            activeId={selectionIntent === "measurement"
              ? pinnedMeasurements.find((pin) => (
                  pin.minimumImage === minimumImage
                  && sameSelectionList(pin.selections, selectedAtoms)
                ))?.id ?? null
              : null}
            onRestore={restorePinnedMeasurement}
            onRemove={(id) => setPinnedMeasurements((current) => current.filter((pin) => pin.id !== id))}
            canCompare={comparablePins.length >= 2}
            onCompare={comparePinnedMeasurements}
          />
        )}

        {manifest && selectedAtoms.length > 0 && !rdfSetupOpen && (
          <SelectionBar
            manifest={manifest}
            selectedAtoms={selectedAtoms}
            displayedPositions={activeSelectionPositions}
            cell={selectionContext?.cell ?? null}
            pbc={pbc}
            selectionFormula={selectionFormula}
            namedSelections={namedSelections}
            selectionAnchor={selectionAnchor}
            connectivityAvailable={Boolean(selectionIndex?.hasConnectivity)}
            minimumImage={minimumImage}
            measurementEnabled={selectionIntent === "measurement"}
            canPlot={canPlotMeasurement}
            plotOpen={measurementPlotOpen}
            trackingAvailable={trackingAvailable}
            trackingMode={study.tracking}
            analysisAvailable={analysisAvailable}
            onMinimumImage={() => setMinimumImage((current) => !current)}
            onPlot={() => measurementPlotOpen
              ? closeMeasurementPlot(false)
              : showMeasurementPlot()}
            onClear={() => {
              setSelectedAtoms([]);
              setSelectionIntent("measurement");
              setSelectionAnchor(null);
              closeMeasurementPlot(false);
            }}
            onScope={selectScope}
            onWithin={selectWithinDistance}
            onSave={saveNamedSelection}
            onRecall={recallNamedSelection}
            onRemoveSaved={removeNamedSelection}
            onPin={pinSelectedMeasurement}
            onTracking={setTrackingMode}
            onAnalyze={() => showRdfSetup("rdf")}
            onDetails={() => workbenchVisible && workbenchTab === "analyze"
              ? closeWorkbench(false)
              : openWorkbench("analyze", true)}
            onSummary={() => workbenchVisible && workbenchTab === "analyze"
              ? closeWorkbench(false)
              : openWorkbench("analyze", true)}
          />
        )}

        {manifest && measurementPlotOpen && canPlotMeasurement && (
          <MeasurementPlot
            title={measurementSeries?.title ?? measurementSelectionTitle(manifest, selectedAtoms)}
            unit={measurementUnitLabel(
              measurementSeries?.unit ?? (selectedAtoms.length === 2 ? "angstrom" : "degree"),
            )}
            axisLabel={measurementSeries?.axis.label ?? "Frame"}
            axisUnit={measurementSeries?.axis.unit}
            xValues={measurementSeries?.xValues ?? plotFrameAxis}
            values={measurementSeries?.values ?? emptyMeasurementValues}
            loadedCount={measurementSeries?.loadedCount ?? 0}
            complete={measurementSeries?.complete ?? false}
            currentFrame={displayedFrameIndex}
            onFrame={(index) => {
              setPlaying(false);
              setFrame(index);
            }}
            onExportCsv={() => {
              if (!measurementSeries?.complete) return;
              downloadBlob(
                new Blob([measurementSeriesCsv(measurementSeries)], { type: "text/csv;charset=utf-8" }),
                measurementFileName(manifest.name, measurementSeries.kind, "csv"),
              );
            }}
            onExportSvg={() => {
              if (!measurementSeries?.complete) return;
              downloadBlob(
                new Blob([measurementSeriesSvg(measurementSeries)], { type: "image/svg+xml;charset=utf-8" }),
                measurementFileName(manifest.name, measurementSeries.kind, "svg"),
              );
            }}
            onExportPdf={() => {
              if (!measurementSeries?.complete) return;
              const pdf = measurementSeriesPdf(measurementSeries);
              const bytes = pdf.buffer.slice(
                pdf.byteOffset,
                pdf.byteOffset + pdf.byteLength,
              ) as ArrayBuffer;
              downloadBlob(
                new Blob([bytes], { type: "application/pdf" }),
                measurementFileName(manifest.name, measurementSeries.kind, "pdf"),
              );
            }}
          />
        )}

        {manifest && study.plot && (
          <PlotShelf
            plot={study.plot}
            currentFrame={displayedFrameIndex}
            onFrame={study.plot.frameIndices ? (index) => {
              setPlaying(false);
              setFrame(index);
            } : undefined}
            onRestoreLine={(line) => {
              if (!line.selection) return;
              if (line.minimumImage !== undefined) setMinimumImage(line.minimumImage);
              applyScientificSelection(line.selection, undefined, "measurement");
            }}
            headerActions={study.plot.kind === "rdf" ? (
              <div className="rdf-view-toggle" role="group" aria-label="Pair analysis view">
                <button
                  type="button"
                  className={rdfView === "rdf" ? "is-active" : ""}
                  aria-pressed={rdfView === "rdf"}
                  disabled={rdfRunning}
                  onClick={() => selectRdfView("rdf")}
                >g(r)</button>
                <button
                  type="button"
                  className={rdfView === "coordination" ? "is-active" : ""}
                  aria-pressed={rdfView === "coordination"}
                  disabled={rdfRunning}
                  onClick={() => selectRdfView("coordination")}
                >N(r)</button>
              </div>
            ) : undefined}
            onClose={() => closeStudyPlot(false)}
            onExportCsv={() => {
              if (!study.plot?.complete) return;
              downloadBlob(
                new Blob([plotShelfCsv(study.plot)], { type: "text/csv;charset=utf-8" }),
                plotFileName(manifest.name, study.plot, "csv"),
              );
            }}
            onExportSvg={() => {
              if (!study.plot?.complete) return;
              downloadBlob(
                new Blob([plotShelfSvg(study.plot)], { type: "image/svg+xml;charset=utf-8" }),
                plotFileName(manifest.name, study.plot, "svg"),
              );
            }}
            onExportPdf={() => {
              if (!study.plot?.complete) return;
              const pdf = plotShelfPdf(study.plot);
              const bytes = pdf.buffer.slice(
                pdf.byteOffset,
                pdf.byteOffset + pdf.byteLength,
              ) as ArrayBuffer;
              downloadBlob(
                new Blob([bytes], { type: "application/pdf" }),
                plotFileName(manifest.name, study.plot, "pdf"),
              );
            }}
          />
        )}

        {manifest && manifest.frame_count === 1 && !staticDemo && (
          <section className="timeline is-compact pq-live-single-frame" aria-label="Trajectory controls">
            <div className="transport-row"><span>1 frame</span>
              <AutoRefreshButton active={autoRefresh} disabled={rendering}
                onToggle={() => setAutoRefresh((value) => !value)} />
            </div>
          </section>
        )}
        {manifest && manifest.frame_count > 1 && (
          <Timeline
            refreshControl={!staticDemo ? <AutoRefreshButton active={autoRefresh} disabled={rendering}
              onToggle={() => setAutoRefresh((value) => !value)} /> : undefined}
            busy={rendering}
            frameCount={manifest.frame_count}
            frameIndex={frameIndex}
            displayedFrameIndex={displayedFrameIndex}
            playing={playing}
            canPlay={canPlay}
            frameError={frameError}
            frame={frame}
            fps={playbackFps}
            stride={playbackStride}
            mode={playbackMode}
            optionsOpen={playbackOptionsOpen}
            bookmarks={study.bookmarks}
            reference={study.reference}
            currentBookmarked={currentBookmarked}
            propertySeries={propertySeries}
            analysisAvailable={analysisAvailable}
            trackingAvailable={trackingAvailable}
            trackingMode={study.tracking}
            onFrame={(index) => {
              setPlaying(false);
              setFrame(index);
            }}
            onPlay={() => canPlay && setPlaying((value) => !value)}
            onFps={setPlaybackFps}
            onStride={setPlaybackStride}
            onOptionsOpen={(open) => {
              setPlaybackOptionsOpen(open);
              if (open && measurementPlotOpen) closeMeasurementPlot(false);
            }}
            onToggleBookmark={toggleCurrentBookmark}
            onSetReference={setCurrentReference}
            onClearReference={() => dispatchStudy({ type: "clear-reference" })}
            onGoToReference={() => {
              if (!study.reference) return;
              setPlaying(false);
              setFrame(study.reference.index);
            }}
            onProperty={showPropertyPlot}
            onAnalyze={showRdfSetup}
            onTracking={setTrackingMode}
            onMode={(mode) => {
              setPlaybackMode(mode);
              setPlaybackDirection(1);
            }}
          />
        )}

        {loadState === "loading" && <CenteredState title="Opening files" busy />}
        {loadState === "error" && (
          <CenteredState
            title="Trajectory unavailable"
            detail={loadError}
            alert
            action="Try again"
            onAction={() => setRequestKey((value) => value + 1)}
          />
        )}
        {loadState === "ready" && manifest?.frame_count === 0 && (
          <CenteredState
            title={manifest.name === "No trajectory" ? "Open files" : "No frames found"}
            detail="Drop a structure, trajectory, or PQ run bundle."
            action="Open"
            onAction={showOpen}
          />
        )}
        {notice && (
          <div
            className={`${opening || rendering ? "notice is-busy" : "notice"}${notice.tone === "error" ? " is-error" : ""}`}
            role={notice.tone === "error" ? "alert" : "status"}
            title={notice.message}
          >
            <span>{notice.message}</span>
            {uploadPercent !== null && <div className="upload-progress">
              <progress aria-label="Upload progress" value={uploadPercent} max={100} />
              <span aria-hidden="true">{uploadPercent}%</span>
            </div>}
            {notice.tone === "error" && (
              <button
                className="notice-dismiss"
                type="button"
                aria-label="Dismiss message"
                onClick={() => setNotice(null)}
              >
                <Icon name="close" />
              </button>
            )}
          </div>
        )}
        {figureSheetOpen && (
          <FigureSheet
            output={figureOutput}
            selectedCount={selectedAtoms.length}
            atomLabels={atomLabelsEnabled}
            elementLegend={elementLegendEnabled}
            scaleBar={scaleBar}
            busy={rendering}
            onOutput={updateFigureOutput}
            onAtomLabels={setAtomLabelsEnabled}
            onElementLegend={setElementLegendEnabled}
            onScaleBar={setScaleBarEnabled}
            onScaleBarLength={setScaleBarLength}
            onExport={exportConfiguredFigure}
            onSaveRecipe={saveFigureRecipe}
            recipeSaveDisabled={hasStructureEdits}
            onOpenRecipe={showRecipeOpen}
            onClose={() => setFigureSheetOpen(false)}
            returnFocusRef={exportButtonRef}
          />
        )}
        {manifest && (
          <RdfSetup
            open={rdfSetupOpen}
            frameCount={manifest.frame_count}
            options={analysisSelectionOptions}
            defaultReferenceId={analysisSelectionOptions[0]?.id}
            initialView={rdfInitialView}
            onRun={runRdfSetup}
            onClose={() => setRdfSetupOpen(false)}
          />
        )}
        {dropActive && <DropOverlay replacing={Boolean(manifest)} />}
        {openDialog && <OpenDialog
          onClose={() => setOpenDialog(false)}
          onUpload={() => fileInputRef.current?.click()}
          onFile={(path) => void openSource(path)}
        />}
        {commandOpen && <CommandPalette
          actions={commands}
          contextIds={commandContextIds}
          recentIds={recentCommandIds}
          resolveAction={resolveCommandAction}
          onClose={() => setCommandOpen(false)}
        />}
        <ShortcutSheet
          mode={helpPopup}
          onMode={setHelpPopup}
          shortcutLabels={shortcutLabels}
          vimMode={vimMode}
          onVimMode={setVimMode}
          onClose={() => setHelpPopup(null)}
        />
      </div>
    </main>
  );
}
