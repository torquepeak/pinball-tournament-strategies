#!/usr/bin/env python3
"""Build catalog.js (compact pinball machine catalog for search suggestions)
from the public OPDB slim export.

Usage: python3 tools/build-catalog.py /path/to/opdb-slim.json [catalog.js]
Source: https://mp-data.sfo3.cdn.digitaloceanspaces.com/opdb-slim.json

Keeps real machine entries and OPDB alias entries (editions such as
Premium/LE and alternate names). Parent entries that only group editions
(e.g. "Godzilla (Premium/LE)") are dropped in favour of their edition
aliases. Machine groups are skipped, except when a group has no machine
entries, in which case the group itself is kept.
Output row format: [name, manufacturer, year, [aliases...]]
"""
import json, sys, re

src = sys.argv[1]
dst = sys.argv[2] if len(sys.argv) > 2 else "catalog.js"
entries = json.load(open(src, encoding="utf-8"))["entries"]
by_id = {x["opdbId"]: x for x in entries}

def parent_id(i):
    return i.rsplit("-", 1)[0]

children = {}
for x in entries:
    children.setdefault(parent_id(x["opdbId"]), []).append(x)

rows = {}
def add(name, manuf, year, aliases):
    name = (name or "").strip()
    if not name:
        return
    key = (name.lower(), (manuf or "").lower(), year)
    row = rows.setdefault(key, [name, manuf or "", year or None, []])
    for a in aliases:
        a = (a or "").strip()
        if a and a.lower() != name.lower() and a not in row[3]:
            row[3].append(a)

for x in entries:
    t = x["entryType"]
    aliases = [x.get("shortName"), x.get("commonName")]
    if t == "machineGroup":
        kids = [c for c in children.get(x["opdbId"], []) if c["entryType"] == "machine"]
        if not kids:
            add(x["name"], x.get("manufacturerName"), x.get("year"), aliases)
        continue
    if t == "machine" and not x.get("physicalMachine"):
        # Grouping entry for editions: keep only if it has no edition aliases
        if any(c["entryType"] == "alias" for c in children.get(x["opdbId"], [])):
            continue
    if t == "alias":
        p = by_id.get(parent_id(x["opdbId"]))
        # If the alias is just a different name, also remember the parent's name
        if p and p["name"] != x["name"]:
            base_p = re.sub(r"\s*\(.*\)$", "", p["name"]).strip()
            base_x = re.sub(r"\s*\(.*\)$", "", x["name"]).strip()
            if base_p.lower() != base_x.lower():
                aliases.append(p["name"])
    add(x["name"], x.get("manufacturerName"), x.get("year"), aliases)

out = sorted(rows.values(), key=lambda r: (r[0].lower(), r[2] or 0))
out = [r if r[3] else r[:3] for r in out]
body = ",\n".join(json.dumps(r, ensure_ascii=False, separators=(",", ":")) for r in out)
with open(dst, "w", encoding="utf-8") as f:
    f.write("// Compact pinball machine catalog built from the public OPDB slim export\n")
    f.write("// (https://mp-data.sfo3.cdn.digitaloceanspaces.com/opdb-slim.json) by tools/build-catalog.py.\n")
    f.write("// Row format: [name, manufacturer, year, [aliases...]] (aliases omitted when empty).\n")
    f.write("const catalog = [\n" + body + "\n];\n")
print(len(out), "rows written to", dst)
