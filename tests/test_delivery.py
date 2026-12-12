"""The viewer compresses responses and lets browsers keep build assets."""

import re

from fastapi.testclient import TestClient

from pqviewer.app import create_app


def _first_asset(client, suffix):
    page = client.get("/", headers={"Accept-Encoding": "gzip"})
    assert page.status_code == 200
    assert page.headers["cache-control"] == "no-cache"
    names = re.findall(r'(?:src|href)="(/assets/[^"]+\.' + suffix + r')"', page.text)
    assert names
    return names[0]


def _check_delivery(client, api_path):
    script = _first_asset(client, "js")
    plain = client.get(script, headers={"Accept-Encoding": "identity"})
    packed = client.get(script, headers={"Accept-Encoding": "gzip"})

    assert packed.headers["content-encoding"] == "gzip"
    assert packed.headers["cache-control"] == "public, max-age=31536000, immutable"
    assert packed.content == plain.content
    with client.stream("GET", script, headers={"Accept-Encoding": "gzip"}) as raw:
        sent = b"".join(raw.iter_raw())
    assert len(sent) * 2 < len(plain.content)
    api = client.get(api_path, headers={"Accept-Encoding": "gzip"})
    assert "immutable" not in api.headers.get("cache-control", "")


def test_assets_are_compressed_and_cached():
    with TestClient(create_app()) as client:
        _check_delivery(client, "/api/health")
