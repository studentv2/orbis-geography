#!/usr/bin/env python3
"""Orbis — 3D World Geography Extended v2.1.0: Data, Engine & Localization QA Validator."""
import os, re, sys, json

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(ROOT, "src", "data")
LOC_DIR = os.path.join(ROOT, "src", "locales")
ENG_DIR = os.path.join(ROOT, "src", "engine")
MED_DIR = os.path.join(ROOT, "src", "media")

def check_js_balance(path, required_symbols=()):
    code = open(path, "r", encoding="utf-8").read()
    for needle in required_symbols:
        if needle not in code:
            raise ValueError(f"{os.path.basename(path)} missing required symbol: {needle}")
    i, n, stack, line, last_nonws = 0, len(code), [], 1, ""
    pairs = {")": "(", "]": "[", "}": "{"}
    while i < n:
        ch = code[i]
        if ch == "\n": line += 1; i += 1; continue
        if ch in " \t\r": i += 1; continue
        if ch == "/" and i + 1 < n and code[i+1] == "/":
            while i < n and code[i] != "\n": i += 1
            continue
        if ch == "/" and i + 1 < n and code[i+1] == "*":
            i += 2
            while i + 1 < n and not (code[i] == "*" and code[i+1] == "/"):
                if code[i] == "\n": line += 1
                i += 1
            i += 2; continue
        if ch in ("'", '"'):
            q = ch; sl = line; i += 1
            while i < n and code[i] != q:
                if code[i] == "\\": i += 2; continue
                if code[i] == "\n":
                    raise SyntaxError(f"Unterminated string in {os.path.basename(path)} at line {sl}")
                i += 1
            i += 1; last_nonws = "S"; continue
        if ch == "/" and last_nonws in ("", "(", ",", "=", ":", "[", "!", "&", "|", "?", "{", ";"):
            j = i + 1; in_cls = False
            while j < n and code[j] != "\n":
                if code[j] == "\\": j += 2; continue
                if code[j] == "[": in_cls = True
                elif code[j] == "]": in_cls = False
                elif code[j] == "/" and not in_cls:
                    j += 1
                    while j < n and code[j].isalpha(): j += 1
                    break
                j += 1
            i = j; last_nonws = "R"; continue
        if ch in "([{":
            stack.append((ch, line))
        elif ch in ")]}":
            if not stack or stack[-1][0] != pairs[ch]:
                raise SyntaxError(f"Mismatched '{ch}' in {os.path.basename(path)} at line {line}")
            stack.pop()
        last_nonws = ch
        i += 1
    if stack:
        raise SyntaxError(f"Unclosed '{stack[-1][0]}' in {os.path.basename(path)} opened at line {stack[-1][1]}")

def main():
    print("Validating Orbis v2.1.0 repository...")
    assert os.path.getsize(os.path.join(ENG_DIR, "orbis-engine.js")) >= 900000, "orbis-engine.js looks truncated!"
    check_js_balance(os.path.join(ENG_DIR, "orbis-engine.js"), ("var ORB_LOC =", "var ORBIS_PLACES =", "var ORBIS_WATER =", "buildSphericalRingVecs", "function Globe(", "function* paintGlobe", "Globe.prototype.resize", "root.COTWGlobe ="))
    assert os.path.getsize(os.path.join(ENG_DIR, "orbis-ui.js")) >= 240000, "orbis-ui.js looks truncated!"
    check_js_balance(os.path.join(ENG_DIR, "orbis-ui.js"), ("var ORB_LOC =", "var ORB_UI =", "function T(", "var ORBIS_COUNTRIES =", "window.wgInit ="))
    print("  [OK] JS engines balanced & symbols verified")

    for css_fn in ("card_countries.css", "card_landmarks.css"):
        css = open(os.path.join(ENG_DIR, css_fn), encoding="utf-8").read()
        if css.count("{") != css.count("}"):
            raise SyntaxError(f"Unbalanced CSS braces in {css_fn}")
    print("  [OK] CSS files balanced")

    models = json.load(open(os.path.join(DATA_DIR, "models.json"), encoding="utf-8"))
    decks = json.load(open(os.path.join(DATA_DIR, "decks.json"), encoding="utf-8"))
    manifest = set(json.load(open(os.path.join(DATA_DIR, "media_manifest.json"), encoding="utf-8")))
    c_notes = json.load(open(os.path.join(DATA_DIR, "notes_countries.json"), encoding="utf-8"))
    l_notes = json.load(open(os.path.join(DATA_DIR, "notes_landmarks.json"), encoding="utf-8"))

    all_notes = c_notes + l_notes
    guids, nids, cids = set(), set(), set()
    deck_names = {d["name"] for d in decks.values()}
    referenced_media = set()

    for n in all_notes:
        assert n["guid"] not in guids, f"Duplicate GUID: {n['guid']}"
        assert n["id"] not in nids, f"Duplicate note ID: {n['id']}"
        guids.add(n["guid"]); nids.add(n["id"])
        for cd in n["cards"]:
            assert cd["id"] not in cids, f"Duplicate card ID: {cd['id']}"
            assert cd["deck"] in deck_names, f"Unknown deck: {cd['deck']}"
            cids.add(cd["id"])
        for v in n["fields"].values():
            for m in re.finditer(r'src="([^"]+)"', v):
                src = m.group(1).strip()
                if not src.startswith(("http://", "https://", "//", "data:")):
                    referenced_media.add(src)

    for m in models.values():
        css_txt = open(os.path.join(ENG_DIR, m["css_file"]), encoding="utf-8").read()
        for t in m["tmpls"]:
            for blob in (t["qfmt"], t["afmt"], css_txt):
                for mm in re.finditer(r'(?:src|href)="([^"]+)"', blob):
                    val = mm.group(1).strip()
                    if "{{" not in val and not val.startswith(("http://", "https://", "//", "data:", "#", "__ORBIS_")):
                        referenced_media.add(val)
                for mm in re.finditer(r'url\(["\']?([^"\')]+)["\']?\)', blob):
                    val = mm.group(1).strip()
                    if not val.startswith(("http://", "https://", "//", "data:")):
                        referenced_media.add(val)

    missing_in_manifest = referenced_media - manifest
    assert not missing_in_manifest, f"Referenced media missing from manifest: {sorted(missing_in_manifest)[:10]}"
    missing_on_disk = {fn for fn in manifest if not os.path.exists(os.path.join(MED_DIR, fn))}
    assert not missing_on_disk, f"Manifest media missing on disk: {sorted(missing_on_disk)[:10]}"
    print(f"  [OK] {len(all_notes)} notes ({len(c_notes)} countries/places/water, {len(l_notes)} landmarks), {len(cids)} cards, {len(manifest)} media files verified (0 missing)")

    ui = json.load(open(os.path.join(LOC_DIR, "ui_strings.json"), encoding="utf-8"))
    for loc_fn in sorted(os.listdir(LOC_DIR)):
        if not loc_fn.endswith(".json") or loc_fn in ("ui_strings.json", "_template.json") or loc_fn.endswith("_passports.json"):
            continue
        code = loc_fn[:-5]
        assert code in ui, f"Locale '{code}' missing in ui_strings.json"
        data = json.load(open(os.path.join(LOC_DIR, loc_fn), encoding="utf-8"))
        for g in data.get("countries", {}):
            assert g in guids, f"Unknown country GUID in {loc_fn}: {g}"
        for g in data.get("landmarks", {}):
            assert g in guids, f"Unknown landmark GUID in {loc_fn}: {g}"
        print(f"  [OK] Locale '{code}' verified ({len(data.get('countries',{}))} country overrides, {len(data.get('landmarks',{}))} landmark overrides)")

    print("ALL VALIDATION CHECKS PASSED!")

if __name__ == "__main__":
    main()
