#!/usr/bin/env python3
"""Lightweight validator for the OKF customer demo.

Checks concept documents for YAML frontmatter and a non-empty `type` field.
Reserved index.md and log.md files are excluded.
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

RESERVED = {"index.md", "log.md"}
TYPE_PATTERN = re.compile(r"^type:\s*.+$", re.MULTILINE)


def validate_file(path: Path) -> list[str]:
    errors: list[str] = []
    text = path.read_text(encoding="utf-8")

    if not text.startswith("---\n"):
        errors.append("missing opening YAML frontmatter delimiter")
        return errors

    closing = text.find("\n---\n", 4)
    if closing == -1:
        errors.append("missing closing YAML frontmatter delimiter")
        return errors

    frontmatter = text[4:closing]
    if not TYPE_PATTERN.search(frontmatter):
        errors.append("missing non-empty type field")

    return errors


def main() -> int:
    root = Path(__file__).parent / "knowledge-bundle"
    failures = 0
    checked = 0

    for path in sorted(root.rglob("*.md")):
        if path.name in RESERVED:
            continue
        checked += 1
        errors = validate_file(path)
        if errors:
            failures += 1
            print(f"FAIL {path.relative_to(root)}: {', '.join(errors)}")
        else:
            print(f"OK   {path.relative_to(root)}")

    print(f"\nChecked {checked} concept documents; failures: {failures}")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
