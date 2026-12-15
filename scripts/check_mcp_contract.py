#!/usr/bin/env python3
"""Validasi kontrak katalog untuk MCP sebelum deploy (docs/MCP-BUILD.md 12.6)."""
import json, re, sys
from pathlib import Path

root = Path(__file__).resolve().parent.parent
cat = json.loads((root / "data/catalog.json").read_text())
entries = cat["entries"]
slug_re = re.compile(r"^[a-z0-9][a-z0-9-]{0,63}$")
problems, seen = [], set()
for e in entries:
    slug = e.get("slug", "")
    if not slug_re.match(slug):
        problems.append(f"slug tidak valid: {slug}")
    if slug in seen:
        problems.append(f"slug duplikat: {slug}")
    seen.add(slug)
    skill = root / "skills" / slug / "SKILL.md"
    if not skill.exists():
        problems.append(f"SKILL.md hilang: {slug}")
        continue
    data = skill.read_bytes()
    if len(data) > 65536:
        problems.append(f"SKILL.md >64KiB: {slug}")
    try:
        data.decode("utf-8")
    except UnicodeDecodeError:
        problems.append(f"SKILL.md bukan UTF-8: {slug}")
print(f"{len(entries)} entri, {len(problems)} pelanggaran")
for p in problems[:20]:
    print("-", p)
sys.exit(1 if problems else 0)
