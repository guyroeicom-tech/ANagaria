"""Runs the frontend's pure-JS tests (frontend/js/*.test.mjs) with Node, so one pytest run covers them too."""
import shutil
import subprocess
from pathlib import Path

import pytest

JS = Path(__file__).resolve().parents[2] / "frontend" / "js"


@pytest.mark.skipif(not shutil.which("node"), reason="Node.js is not installed")
def test_frontend_js():
    files = sorted(str(p) for p in JS.glob("*.test.mjs"))
    r = subprocess.run(["node", "--test", *files], capture_output=True, text=True, encoding="utf-8")
    assert r.returncode == 0, r.stdout[-3000:] + r.stderr[-1000:]
