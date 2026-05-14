#!/usr/bin/env python3
"""Check whether the local SAM2 video segmentation demo can start."""

from __future__ import annotations

import importlib.util
import os
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]

CHECKPOINTS = {
    "tiny": ROOT / "checkpoints/sam2.1_hiera_tiny.pt",
    "small": ROOT / "checkpoints/sam2.1_hiera_small.pt",
    "base_plus": ROOT / "checkpoints/sam2.1_hiera_base_plus.pt",
    "large": ROOT / "checkpoints/sam2.1_hiera_large.pt",
}


def status(ok: bool, label: str, detail: str = "") -> bool:
    mark = "OK" if ok else "MISSING"
    suffix = f" - {detail}" if detail else ""
    print(f"[{mark}] {label}{suffix}")
    return ok


def main() -> int:
    ok = True
    model_size = os.environ.get("MODEL_SIZE", "base_plus")

    ok &= status((ROOT / "demo/frontend/package.json").exists(), "frontend files")
    ok &= status((ROOT / "demo/backend/server/app.py").exists(), "backend files")

    checkpoint = CHECKPOINTS.get(model_size)
    ok &= status(
        checkpoint is not None,
        "MODEL_SIZE",
        f"{model_size!r}; use tiny, small, base_plus, or large",
    )
    if checkpoint is not None:
        ok &= status(
            checkpoint.exists(),
            f"{model_size} checkpoint",
            str(checkpoint.relative_to(ROOT)),
        )

    torch_spec = importlib.util.find_spec("torch")
    ok &= status(torch_spec is not None, "torch import")
    if torch_spec is not None:
        import torch

        mps_available = (
            hasattr(torch.backends, "mps") and torch.backends.mps.is_available()
        )
        cuda_available = torch.cuda.is_available()
        status(mps_available, "Apple MPS device")
        status(cuda_available, "CUDA device")
        if not mps_available and not cuda_available:
            print("[INFO] No GPU backend detected; set SAM2_DEMO_FORCE_CPU_DEVICE=1 for CPU.")

    ffmpeg_spec = importlib.util.find_spec("av")
    ok &= status(ffmpeg_spec is not None, "PyAV import", "installed by .[interactive-demo]")

    if not ok:
        print()
        print("Install dependencies:")
        print("  SAM2_BUILD_CUDA=0 pip install -e '.[interactive-demo]'")
        print("Download checkpoints:")
        print("  cd checkpoints && ./download_ckpts.sh")
        return 1

    print()
    print("Local demo prerequisites look ready.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
