"""Upload a resume through stdin to protected GitHub Actions secrets."""

import base64
import hashlib
import json
from pathlib import Path
import subprocess
import sys


REPOSITORY = "rohanshinde24/rohanshinde24.github.io"
CHUNK_SIZE = 40_000
MAX_PARTS = 8


def set_secret(name, value):
    result = subprocess.run(
        ["gh", "secret", "set", name, "--repo", REPOSITORY],
        input=value,
        text=True,
        capture_output=True,
    )
    if result.returncode:
        raise SystemExit(
            f"Could not update {name}. Check GitHub sign-in and repository permissions."
        )


def main():
    if len(sys.argv) != 2:
        raise SystemExit("Usage: python3 .github/scripts/configure-resume.py /path/to/resume.pdf")
    data = Path(sys.argv[1]).read_bytes()
    if not data.startswith(b"%PDF-"):
        raise SystemExit("The supplied file must be a PDF.")
    encoded = base64.b64encode(data).decode("ascii")
    parts = [encoded[index:index + CHUNK_SIZE] for index in range(0, len(encoded), CHUNK_SIZE)]
    if len(parts) > MAX_PARTS:
        raise SystemExit("The PDF exceeds the supported 240 KB size. Reduce its size before uploading.")
    for index, part in enumerate(parts, start=1):
        set_secret(f"PORTFOLIO_RESUME_PART_{index}", part)
    # Publish metadata last. A concurrent deployment with mixed parts fails validation.
    set_secret(
        "PORTFOLIO_RESUME_METADATA",
        json.dumps({"parts": len(parts), "size": len(data), "sha256": hashlib.sha256(data).hexdigest()}),
    )
    print("Updated protected resume settings. The next portfolio deployment will use this PDF.")


if __name__ == "__main__":
    main()
