#!/usr/bin/env python3
"""
Orbis — 3D World Geography Extended (v2.0.4): Reproducible Multi-Language Anki Deck Builder
Zero external dependencies (Python 3.8+ standard library only).

Usage:
    python scripts/build_deck.py --lang en       # 100% Native English edition
    python scripts/build_deck.py --lang ru       # 100% Native Russian edition
    python scripts/build_deck.py --lang en-ru    # Bilingual EN+RU edition (in-place upgrade from v1.9/v2.0)
    python scripts/build_deck.py --all           # Build all available editions into dist/
"""
import os, re, sys, json, time, shutil, sqlite3, zipfile, hashlib, tempfile, argparse

VERSION = "2.1.0"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(ROOT, "src", "data")
LOC_DIR = os.path.join(ROOT, "src", "locales")
ENG_DIR = os.path.join(ROOT, "src", "engine")
MED_DIR = os.path.join(ROOT, "src", "media")
DIST_DIR = os.path.join(ROOT, "dist")

ANKI_SCHEMA_SQL = """
CREATE TABLE col (
    id integer primary key, crt integer not null, mod integer not null,
    scm integer not null, ver integer not null, dty integer not null,
    usn integer not null, ls integer not null, conf text not null,
    models text not null, decks text not null, dconf text not null, tags text not null
);
CREATE TABLE notes (
    id integer primary key, guid text not null, mid integer not null,
    mod integer not null, usn integer not null, tags text not null,
    flds text not null, sfld integer not null, csum integer not null,
    flags integer not null, data text not null
);
CREATE TABLE cards (
    id integer primary key, nid integer not null, did integer not null,
    ord integer not null, mod integer not null, usn integer not null,
    type integer not null, queue integer not null, due integer not null,
    ivl integer not null, factor integer not null, reps integer not null,
    lapses integer not null, left integer not null, odue integer not null,
    odid integer not null, flags integer not null, data text not null
);
CREATE TABLE revlog (
    id integer primary key, cid integer not null, usn integer not null,
    ease integer not null, ivl integer not null, lastIvl integer not null,
    factor integer not null, time integer not null, type integer not null
);
CREATE TABLE graves (
    usn integer not null, oid integer not null, type integer not null
);
CREATE INDEX ix_notes_usn on notes (usn);
CREATE INDEX ix_cards_usn on cards (usn);
CREATE INDEX ix_revlog_usn on revlog (usn);
CREATE INDEX ix_cards_nid on cards (nid);
CREATE INDEX ix_cards_sched on cards (did, queue, due);
CREATE INDEX ix_revlog_cid on revlog (cid);
CREATE INDEX ix_notes_csum on notes (csum);
"""

def field_checksum(text):
    plain = re.sub(r"<[^>]+>", "", text)
    plain = plain.replace("&nbsp;", " ").strip()
    return int(hashlib.sha1(plain.encode("utf-8")).hexdigest()[:8], 16)

def iso_id(base_id, lang, kind):
    if lang == "en-ru":
        return int(base_id)
    h = int(hashlib.sha256(f"orbis:{lang}:{kind}:{base_id}".encode("utf-8")).hexdigest()[:12], 16)
    return 1700000000000 + (h % 200000000000)

def iso_guid(base_guid, lang):
    if lang == "en-ru":
        return base_guid
    return hashlib.sha256(f"orbis:{lang}:guid:{base_guid}".encode("utf-8")).hexdigest()[:10]

def map_deck_name(orig_name, deck_map, root_deck):
    if orig_name == "Default":
        return "Default"
    if orig_name in deck_map:
        return deck_map[orig_name]
    if orig_name == "Orbis":
        return root_deck
    if orig_name.startswith("Orbis::"):
        return root_deck + orig_name[5:]
    return orig_name

def build_language(lang):
    ui_all = json.load(open(os.path.join(LOC_DIR, "ui_strings.json"), encoding="utf-8"))
    if lang not in ui_all:
        raise ValueError(f"Unknown language '{lang}'. Available in ui_strings.json: {sorted(ui_all.keys())}")
    loc_file = os.path.join(LOC_DIR, f"{lang}.json")
    if not os.path.exists(loc_file):
        raise FileNotFoundError(f"Locale content file not found: {loc_file}")

    ui_cfg = ui_all[lang]
    meta = ui_cfg["meta"]
    deck_map = ui_cfg.get("decks", {})
    deck_descs = ui_cfg.get("deck_descs", {})
    tpl_rep = ui_cfg.get("template_replacements", {})
    js_ui = ui_cfg.get("js_ui", {})
    loc_data = json.load(open(loc_file, encoding="utf-8"))

    col_meta = json.load(open(os.path.join(DATA_DIR, "col_meta.json"), encoding="utf-8"))
    src_models = json.load(open(os.path.join(DATA_DIR, "models.json"), encoding="utf-8"))
    src_decks = json.load(open(os.path.join(DATA_DIR, "decks.json"), encoding="utf-8"))
    c_notes = json.load(open(os.path.join(DATA_DIR, "notes_countries.json"), encoding="utf-8"))
    l_notes = json.load(open(os.path.join(DATA_DIR, "notes_landmarks.json"), encoding="utf-8"))
    manifest = json.load(open(os.path.join(DATA_DIR, "media_manifest.json"), encoding="utf-8"))

    eng_ui = ui_cfg.get("eng_ui", {})
    globe_lang_top = meta["globe_lang"]
    eng_code = open(os.path.join(ENG_DIR, "orbis-engine.js"), encoding="utf-8").read()
    eng_code = eng_code.replace('var ORB_LOC = "en-ru";', f'var ORB_LOC = "{lang}";', 1)
    eng_code = eng_code.replace('var ORB_GLOBE_LANG = "en-US";', f'var ORB_GLOBE_LANG = "{globe_lang_top}";', 1)
    eng_code = eng_code.replace('var ORB_ENG_UI = {};', 'var ORB_ENG_UI = ' + json.dumps(eng_ui, ensure_ascii=False, separators=(',', ':')) + ';', 1)
    ui_code = open(os.path.join(ENG_DIR, "orbis-ui.js"), encoding="utf-8").read()
    ui_code = ui_code.replace('var ORB_LOC = "en-ru";', f'var ORB_LOC = "{lang}";', 1)
    ui_code = ui_code.replace('var ORB_UI = {};', 'var ORB_UI = ' + json.dumps(js_ui, ensure_ascii=False, separators=(',', ':')) + ';', 1)

    pp_file = os.path.join(LOC_DIR, f"{lang}_passports.json")
    if os.path.exists(pp_file):
        pp = json.load(open(pp_file, encoding="utf-8"))
        if pp.get("countries_meta") or pp.get("landmarks_globe"):
            mdj = re.search(r'(DATA_JSON = ")((?:[^"\\]|\\.)*)(")', eng_code)
            assert mdj, "DATA_JSON not found"
            w_data = json.loads(json.loads('"' + mdj.group(2) + '"'))
            if pp.get("countries_meta"):
                for cid, pair in pp["countries_meta"].items():
                    if cid in w_data["entries"]:
                        w_data["entries"][cid]["name"][globe_lang_top] = pair[0]
                        if w_data["entries"][cid].get("cap") and len(pair) >= 2 and pair[1]:
                            w_data["entries"][cid]["cap"][2] = pair[1]
            if pp.get("landmarks_globe"):
                for cid, lms in w_data.get("landmarks", {}).items():
                    for lm in lms:
                        ov_lm = pp["landmarks_globe"].get(lm.get("icon"))
                        if ov_lm:
                            lm["n"] = ov_lm[0]
                            if len(ov_lm) >= 2 and ov_lm[1]:
                                lm["loc"] = ov_lm[1]
            encoded_dj = json.dumps(json.dumps(w_data, ensure_ascii=False, separators=(',', ':')), ensure_ascii=False)[1:-1]
            eng_code = eng_code[:mdj.start(2)] + encoded_dj + eng_code[mdj.end(2):]
        if pp.get("water"):
            mw = re.search(r'(var ORBIS_WATER = )(\{.*?\})(;)', eng_code)
            assert mw, "ORBIS_WATER not found"
            w_obj = json.loads(mw.group(2))
            for wk, wov in pp["water"].items():
                if wk in w_obj: w_obj[wk].update(wov)
            eng_code = eng_code[:mw.start(2)] + json.dumps(w_obj, ensure_ascii=False, separators=(',', ':')) + eng_code[mw.end(2):]
        if pp.get("places"):
            mp = re.search(r'(var ORBIS_PLACES = )(\{.*?\})(;)', eng_code)
            assert mp, "ORBIS_PLACES not found"
            p_obj = json.loads(mp.group(2))
            for pk, pov in pp["places"].items():
                if pk in p_obj: p_obj[pk].update(pov)
            eng_code = eng_code[:mp.start(2)] + json.dumps(p_obj, ensure_ascii=False, separators=(',', ':')) + eng_code[mp.end(2):]
        if pp.get("countries"):
            mc = re.search(r'(var ORBIS_COUNTRIES = )(\{.*?\})(;)', ui_code)
            assert mc, "ORBIS_COUNTRIES not found"
            c_obj = json.loads(mc.group(2))
            for ck, cov in pp["countries"].items():
                if ck in c_obj: c_obj[ck] = cov
            ui_code = ui_code[:mc.start(2)] + json.dumps(c_obj, ensure_ascii=False, separators=(',', ':')) + ui_code[mc.end(2):]

    eng_bytes = eng_code.encode("utf-8")
    eng_fn = f"_orbis-engine-{lang}-{hashlib.sha256(eng_bytes).hexdigest()[:8]}.js"
    ui_bytes = ui_code.encode("utf-8")
    ui_fn = f"_orbis-ui-{lang}-{hashlib.sha256(ui_bytes).hexdigest()[:8]}.js"

    det_fn = col_meta["base_js_hashes"]["detail"]
    zon_fn = col_meta["base_js_hashes"]["zones"]
    det_bytes = open(os.path.join(ENG_DIR, "globe-detail.js"), "rb").read()
    zon_bytes = open(os.path.join(ENG_DIR, "globe-zones.js"), "rb").read()

    NOW = int(time.time())
    root_deck = meta["root_deck"]
    new_decks = {}
    orig_dname_to_new_did = {}
    for did_s, d in src_decks.items():
        orig_name = d["name"]
        new_name = map_deck_name(orig_name, deck_map, root_deck)
        new_did = 1 if did_s == "1" else iso_id(did_s, lang, "deck")
        nd = dict(d)
        nd["id"] = new_did
        nd["name"] = new_name
        if orig_name in deck_descs:
            nd["desc"] = deck_descs[orig_name]
        nd["mod"] = NOW
        nd["usn"] = -1
        new_decks[str(new_did)] = nd
        orig_dname_to_new_did[orig_name] = new_did

    root_did = orig_dname_to_new_did["Orbis"]
    new_models = {}
    orig_mid_to_new_mid = {}
    globe_lang = meta["globe_lang"]
    tts_lang = meta["tts_lang"]

    for mid_s, m in src_models.items():
        new_mid = iso_id(mid_s, lang, "model")
        orig_mid_to_new_mid[int(mid_s)] = new_mid
        nm = dict(m)
        nm["id"] = new_mid
        nm["did"] = root_did
        nm["mod"] = NOW
        nm["usn"] = -1
        if lang != "en-ru":
            nm["name"] = f"{m['name']} ({lang.upper()})"
        css_file = nm.pop("css_file")
        nm["css"] = open(os.path.join(ENG_DIR, css_file), encoding="utf-8").read()
        new_tmpls = []
        for t in nm["tmpls"]:
            nt = dict(t)
            for k in ("qfmt", "afmt"):
                s = nt[k]
                s = (s.replace("__ORBIS_ENGINE_JS__", eng_fn)
                      .replace("__ORBIS_UI_JS__", ui_fn)
                      .replace("__ORBIS_DETAIL_JS__", det_fn)
                      .replace("__ORBIS_ZONES_JS__", zon_fn))
                if globe_lang != "en-US":
                    s = s.replace('data-lang="en-US"', f'data-lang="{globe_lang}"')
                if tts_lang != "en-US":
                    s = s.replace('data-tts-lang="en-US"', f'data-tts-lang="{tts_lang}"')
                for src_txt, dst_txt in tpl_rep.items():
                    s = s.replace(src_txt, dst_txt)
                nt[k] = s
            new_tmpls.append(nt)
        nm["tmpls"] = new_tmpls
        new_models[str(new_mid)] = nm

    os.makedirs(DIST_DIR, exist_ok=True)
    tmp_dir = tempfile.mkdtemp(prefix=f"orbis_{lang}_")
    db_path = os.path.join(tmp_dir, "collection.anki21")
    c = sqlite3.connect(db_path)
    c.executescript(ANKI_SCHEMA_SQL)

    conf = dict(col_meta["conf"])
    conf["curDeck"] = root_did
    conf["activeDecks"] = [root_did]
    conf["curModel"] = orig_mid_to_new_mid[1984726250001]

    c.execute(
        "INSERT INTO col VALUES (1, ?, ?, ?, 11, 0, -1, 0, ?, ?, ?, ?, '{}')",
        (col_meta["crt"], NOW, NOW * 1000,
         json.dumps(conf, ensure_ascii=False),
         json.dumps(new_models, ensure_ascii=False),
         json.dumps(new_decks, ensure_ascii=False),
         json.dumps(col_meta["dconf"], ensure_ascii=False))
    )

    c_ov = loc_data.get("countries", {})
    l_ov = loc_data.get("landmarks", {})
    fnames_by_orig_mid = {int(mid_s): [f["name"] for f in m["flds"]] for mid_s, m in src_models.items()}

    note_cnt, card_cnt, act_cnt = 0, 0, 0
    for n in c_notes + l_notes:
        orig_mid = n["mid"]
        new_mid = orig_mid_to_new_mid[orig_mid]
        new_nid = iso_id(n["id"], lang, "note")
        new_guid = iso_guid(n["guid"], lang)
        fdict = dict(n["fields"])
        ov = c_ov.get(n["guid"]) if orig_mid == 1984726250001 else l_ov.get(n["guid"])
        if ov:
            fdict.update(ov)
        fvals = [fdict[fn] for fn in fnames_by_orig_mid[orig_mid]]
        flds_str = "\x1f".join(fvals)
        sfld = fvals[0]
        tags_str = " " + " ".join(n["tags"]) + " "
        c.execute(
            "INSERT INTO notes VALUES (?, ?, ?, ?, -1, ?, ?, ?, ?, 0, '')",
            (new_nid, new_guid, new_mid, NOW, tags_str, flds_str, sfld, field_checksum(sfld))
        )
        note_cnt += 1
        for cd in n["cards"]:
            new_cid = iso_id(cd["id"], lang, "card")
            new_did = orig_dname_to_new_did[cd["deck"]]
            c.execute(
                "INSERT INTO cards VALUES (?, ?, ?, ?, ?, -1, 0, ?, ?, 0, 0, 0, 0, 0, 0, 0, 0, '')",
                (new_cid, new_nid, new_did, cd["ord"], NOW, cd["queue"], cd["due"])
            )
            card_cnt += 1
            if cd["queue"] >= 0:
                act_cnt += 1

    c.commit()
    c.execute("VACUUM")
    assert c.execute("PRAGMA integrity_check").fetchone()[0] == "ok"
    c.close()

    tag_upper = lang.upper()
    out_apkg = os.path.join(DIST_DIR, f"Orbis_3D_Geography_Extended_v{VERSION}_{tag_upper}.apkg")
    db_bytes = open(db_path, "rb").read()
    media_json = {}
    with zipfile.ZipFile(out_apkg, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as zout:
        zout.writestr("collection.anki21", db_bytes)
        zout.writestr("collection.anki2", db_bytes)
        idx = 0
        for fn, raw in [(eng_fn, eng_bytes), (ui_fn, ui_bytes), (det_fn, det_bytes), (zon_fn, zon_bytes)]:
            media_json[str(idx)] = fn
            zout.writestr(str(idx), raw, compress_type=zipfile.ZIP_DEFLATED)
            idx += 1
        for fn in manifest:
            media_json[str(idx)] = fn
            p = os.path.join(MED_DIR, fn)
            comp = zipfile.ZIP_STORED if fn.endswith((".webp", ".jpg", ".jpeg", ".png")) else zipfile.ZIP_DEFLATED
            zout.write(p, arcname=str(idx), compress_type=comp)
            idx += 1
        zout.writestr("media", json.dumps(media_json, ensure_ascii=False).encode("utf-8"))

    shutil.rmtree(tmp_dir, ignore_errors=True)
    mb = os.path.getsize(out_apkg) / 1024 / 1024
    print(f"Built {os.path.basename(out_apkg)} ({mb:.2f} MB) | {note_cnt} notes, {card_cnt} cards ({act_cnt} active), {len(media_json)} media")
    return out_apkg

def main():
    ap = argparse.ArgumentParser(description="Build Orbis 3D World Geography .apkg editions")
    ap.add_argument("--lang", help="Language code (e.g., en, ru, en-ru)")
    ap.add_argument("--all", action="store_true", help="Build all available locale editions")
    args = ap.parse_args()
    if args.all:
        langs = sorted(
            fn[:-5] for fn in os.listdir(LOC_DIR)
            if fn.endswith(".json") and fn not in ("ui_strings.json", "_template.json") and not fn.endswith("_passports.json")
        )
        for lg in langs:
            build_language(lg)
    elif args.lang:
        build_language(args.lang.lower())
    else:
        ap.print_help()
        sys.exit(1)

if __name__ == "__main__":
    main()
