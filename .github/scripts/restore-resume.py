"""Add the protected resume to a built site after validating every part."""

import base64
import hashlib
import hmac
import json
import os
from pathlib import Path
import sys


def main():
    if len(sys.argv) != 2:
        raise SystemExit("Usage: python3 restore-resume.py /path/to/build/resume.pdf")
    try:
        metadata = json.loads(os.environ["PORTFOLIO_RESUME_METADATA"])
        count = metadata["parts"]
        if type(count) is not int or not 1 <= count <= 8:
            raise ValueError("Invalid part count")
        parts = [os.environ[f"PORTFOLIO_RESUME_PART_{index}"] for index in range(1, count + 1)]
        if any(not part or len(part) > 40_000 for part in parts):
            raise ValueError("Missing or oversized resume part")
        data = base64.b64decode("".join(parts), validate=True)
        if not data.startswith(b"%PDF-") or len(data) != metadata["size"]:
            raise ValueError("Invalid PDF or file size")
        if not hmac.compare_digest(hashlib.sha256(data).hexdigest(), metadata["sha256"]):
            raise ValueError("Resume checksum mismatch")
    except (KeyError, ValueError, TypeError, UnicodeError):
        raise SystemExit("Protected resume settings are missing or invalid. Deployment stopped.") from None
    output = Path(sys.argv[1])
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_bytes(data)
    print("Added the standard resume to the site output.")


if __name__ == "__main__":
    main()
