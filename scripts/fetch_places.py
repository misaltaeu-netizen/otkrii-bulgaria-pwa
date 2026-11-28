#!/usr/bin/env python3
"""Fetch Bulgarian Wikipedia descriptions, coordinates, and Wikimedia Commons
photos for the curated landmark list. Respects rate limits. Does not invent facts.
"""
from __future__ import annotations

import json
import re
import sys
import time
from pathlib import Path

import requests

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "data" / "places-source.json"
OUTPUT = ROOT / "data" / "places.json"
REPORT = ROOT / "data" / "places-fetch-report.json"

USER_AGENT = (
    "OtkriiBulgariaPWA/1.0 "
    "(https://github.com/misaltaeu-netizen/otkrii-bulgaria-pwa; "
    "educational non-commercial landmark catalog)"
)

BG_LAT = (41.20, 44.25)
BG_LNG = (22.30, 28.70)

WIKI = "https://bg.wikipedia.org/w/api.php"
COMMONS = "https://commons.wikimedia.org/w/api.php"
WIKIDATA = "https://www.wikidata.org/w/api.php"

SKIP_FILE_RE = re.compile(
    r"(icon|logo|flag|coat[_\s-]?of[_\s-]?arms|map|location_map|diagram|"
    r"symbol|padlock|question_book|commons-logo|wikidata|ambox|edit-clear|"
    r"speakerlink|portal-|star[_-]|crystal[_-]|nuvola|gnome-|crystal_clear)",
    re.I,
)

session = requests.Session()
session.headers.update({"User-Agent": USER_AGENT, "Accept": "application/json"})


def polite_get(url: str, params: dict | None = None, stream: bool = False, timeout: int = 40):
    last_err = None
    for attempt in range(6):
        try:
            resp = session.get(url, params=params, timeout=timeout, stream=stream)
            if resp.status_code == 429:
                wait = min(60, 2 ** attempt * 2)
                print(f"  rate limited, waiting {wait}s", file=sys.stderr)
                time.sleep(wait)
                continue
            resp.raise_for_status()
            time.sleep(0.7)
            return resp
        except requests.RequestException as e:
            last_err = e
            time.sleep(min(30, 2 ** attempt))
    raise RuntimeError(f"GET failed {url}: {last_err}")


def clean_extract(text: str, limit: int = 650) -> str:
    if not text:
        return ""
    text = re.sub(r"\s+", " ", text).strip()
    text = re.sub(r"\[\d+\]", "", text)
    text = re.sub(r"\(.*?(произношение|listen|ʔ).*?\)", "", text, flags=re.I)
    text = re.sub(r"\s*==+\s*[^=]+?\s*==+\s*", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    # cut at sentence end near limit
    if len(text) <= limit:
        return text
    cut = text[: limit + 1]
    for sep in (". ", "! ", "? "):
        idx = cut.rfind(sep)
        if idx >= 220:
            return cut[: idx + 1].strip()
    return cut.rsplit(" ", 1)[0].strip() + "…"


def wiki_query(titles: str, extra: dict | None = None) -> dict:
    params = {
        "action": "query",
        "format": "json",
        "formatversion": "2",
        "redirects": "1",
        "titles": titles,
    }
    if extra:
        params.update(extra)
    return polite_get(WIKI, params).json()


def first_page(data: dict) -> dict | None:
    pages = data.get("query", {}).get("pages") or []
    if not pages:
        return None
    page = pages[0]
    if page.get("missing"):
        return None
    return page


def fetch_wiki(title: str) -> dict | None:
    data = wiki_query(
        title,
        {
            "prop": "extracts|coordinates|pageimages|info|images",
            "exintro": "1",
            "explaintext": "1",
            "exchars": "900",
            "piprop": "original|name",
            "pithumbsize": "1280",
            "inprop": "url",
            "imlimit": "30",
        },
    )
    page = first_page(data)
    if not page:
        return None
    coords = None
    if page.get("coordinates"):
        c = page["coordinates"][0]
        coords = {"lat": float(c["lat"]), "lng": float(c["lon"])}
    images = []
    for im in page.get("images") or []:
        fname = im.get("title") or ""
        if fname.lower().startswith("файл:") or fname.lower().startswith("file:"):
            images.append(fname)
    return {
        "title": page.get("title") or title,
        "extract": clean_extract(page.get("extract") or ""),
        "wikiUrl": page.get("fullurl") or page.get("canonicalurl"),
        "coords": coords,
        "pageimage": page.get("original", {}).get("source") if isinstance(page.get("original"), dict) else None,
        "pageimage_name": page.get("pageimage"),
        "images": images,
        "wikibase": (page.get("pageprops") or {}).get("wikibase_item") if page.get("pageprops") else None,
    }


def fetch_wikidata_by_title(title: str) -> dict:
    data = polite_get(
        WIKIDATA,
        {
            "action": "wbgetentities",
            "format": "json",
            "sites": "bgwiki",
            "titles": title,
            "props": "claims|sitelinks",
            "languages": "bg",
        },
    ).json()
    entities = data.get("entities") or {}
    for eid, ent in entities.items():
        if eid == "-1" or ent.get("missing"):
            continue
        claims = ent.get("claims") or {}
        coords = None
        if "P625" in claims:
            try:
                val = claims["P625"][0]["mainsnak"]["datavalue"]["value"]
                coords = {"lat": float(val["latitude"]), "lng": float(val["longitude"])}
            except (KeyError, TypeError, ValueError):
                pass
        image = None
        if "P18" in claims:
            try:
                image = claims["P18"][0]["mainsnak"]["datavalue"]["value"]
            except (KeyError, TypeError):
                pass
        return {"id": eid, "coords": coords, "image": image}
    return {}


def commons_info(file_title: str) -> dict | None:
    if not file_title.lower().startswith(("file:", "файл:")):
        file_title = f"File:{file_title}"
    data = polite_get(
        COMMONS,
        {
            "action": "query",
            "format": "json",
            "formatversion": "2",
            "redirects": "1",
            "titles": file_title,
            "prop": "imageinfo",
            "iiprop": "url|extmetadata|size|mime|dimensions",
            "iiurlwidth": "1280",
        },
    ).json()
    page = first_page(data)
    if not page or not page.get("imageinfo"):
        return None
    info = page["imageinfo"][0]
    mime = (info.get("mime") or "").lower()
    if not mime.startswith("image/") or mime in {"image/svg+xml", "image/gif"}:
        return None
    meta = info.get("extmetadata") or {}

    def meta_val(key: str) -> str:
        raw = (meta.get(key) or {}).get("value") or ""
        raw = re.sub(r"<[^>]+>", " ", raw)
        raw = re.sub(r"\s+", " ", raw).strip()
        return raw

    artist = meta_val("Artist") or meta_val("Credit") or meta_val("Attribution")
    artist = re.sub(r"\s+", " ", artist).strip()
    if len(artist) > 180:
        artist = artist[:177] + "…"
    license_name = meta_val("LicenseShortName") or meta_val("UsageTerms") or meta_val("License")
    # Reject non-free
    license_l = license_name.lower()
    if any(x in license_l for x in ("fair use", "non-free", "nonfree", "copyrighted", "all rights reserved")):
        return None
    url = info.get("thumburl") or info.get("url")
    if not url:
        return None
    return {
        "url": url,
        "original": info.get("url"),
        "author": artist or "неизвестен автор",
        "license": license_name or "неизвестен лиценз",
        "sourceUrl": info.get("descriptionshorturl") or info.get("descriptionurl") or url,
        "mime": mime,
        "width": info.get("thumbwidth") or info.get("width"),
        "title": page.get("title"),
    }


def verify_image(url: str) -> bool:
    try:
        resp = polite_get(url, timeout=30, stream=True)
        ctype = (resp.headers.get("Content-Type") or "").split(";")[0].strip().lower()
        # read a small prefix to confirm it's an image
        chunk = next(resp.iter_content(4096), b"")
        resp.close()
        if resp.status_code != 200:
            return False
        if not ctype.startswith("image/"):
            # some CDNs omit type; check magic
            magic_ok = chunk.startswith(b"\xff\xd8\xff") or chunk.startswith(b"\x89PNG") or chunk.startswith(b"RIFF")
            return magic_ok
        if ctype in {"image/svg+xml", "image/gif"}:
            return False
        return True
    except Exception as e:
        print(f"  image verify failed: {e}", file=sys.stderr)
        return False


def in_bulgaria(lat: float, lng: float) -> bool:
    return BG_LAT[0] <= lat <= BG_LAT[1] and BG_LNG[0] <= lng <= BG_LNG[1]



def fetch_infobox_coords(title: str) -> dict | None:
    data = wiki_query(title, {"prop": "revisions", "rvprop": "content", "rvslots": "main"})
    page = first_page(data)
    if not page or not page.get("revisions"):
        return None
    text = page["revisions"][0].get("slots", {}).get("main", {}).get("content") or ""
    lat_m = re.search(r"географска ширина\s*=\s*([0-9]+(?:[.,][0-9]+)?)", text)
    lng_m = re.search(r"географска дължина\s*=\s*([0-9]+(?:[.,][0-9]+)?)", text)
    if not lat_m or not lng_m:
        # {{coord|42|33|49|N|23|16|42|E}}
        coord_m = re.search(
            r"\{\{\s*[Cc]oord\s*\|\s*([0-9.]+)\s*\|\s*([0-9.]+)\s*\|\s*([0-9.]+)\s*\|\s*([NS])\s*\|\s*([0-9.]+)\s*\|\s*([0-9.]+)\s*\|\s*([0-9.]+)\s*\|\s*([EW])",
            text,
        )
        if coord_m:
            def dms(d, m, s, hemi):
                val = float(d) + float(m) / 60 + float(s) / 3600
                if hemi in "SW":
                    val = -val
                return val
            return {
                "lat": dms(coord_m.group(1), coord_m.group(2), coord_m.group(3), coord_m.group(4)),
                "lng": dms(coord_m.group(5), coord_m.group(6), coord_m.group(7), coord_m.group(8)),
            }
        return None
    lat = float(lat_m.group(1).replace(",", "."))
    lng = float(lng_m.group(1).replace(",", "."))
    return {"lat": lat, "lng": lng}


def fetch_longer_extract(title: str) -> str:
    data = wiki_query(
        title,
        {"prop": "extracts", "explaintext": "1", "exchars": "1600"},
    )
    page = first_page(data)
    if not page:
        return ""
    return clean_extract(page.get("extract") or "", limit=650)

def candidate_files(wiki: dict, wd: dict) -> list[str]:
    files: list[str] = []
    if wd.get("image"):
        files.append(wd["image"])
    if wiki.get("pageimage_name"):
        files.append(wiki["pageimage_name"])
    for title in wiki.get("images") or []:
        bare = title.split(":", 1)[-1]
        if SKIP_FILE_RE.search(bare):
            continue
        if not re.search(r"\.(jpe?g|png|webp|tif{1,2})$", bare, re.I):
            continue
        files.append(title)
    # unique preserve order
    seen = set()
    out = []
    for f in files:
        key = f.lower().removeprefix("file:").removeprefix("файл:").strip()
        if key in seen:
            continue
        seen.add(key)
        out.append(f)
    return out


def process_place(src: dict) -> tuple[dict | None, dict]:
    report = {"name": src["name"], "wiki": src["wiki"], "ok": False, "issues": []}
    titles = [src["wiki"]] + list(src.get("wiki_fallback") or [])
    wiki = None
    used = None
    for title in titles:
        wiki = fetch_wiki(title)
        if wiki and wiki.get("extract"):
            used = wiki["title"]
            break
        wiki = None
    if not wiki:
        report["issues"].append("wikipedia page or extract missing")
        return None, report

    wd = fetch_wikidata_by_title(used or src["wiki"])
    coords = wiki.get("coords") or wd.get("coords")
    if not coords:
        coords = fetch_infobox_coords(used or src["wiki"])
    if not coords:
        report["issues"].append("no coordinates from Wikipedia/Wikidata/infobox")
        return None, report
    lat, lng = float(coords["lat"]), float(coords["lng"])
    if not in_bulgaria(lat, lng):
        report["issues"].append(f"coordinates outside Bulgaria: {lat}, {lng}")
        return None, report

    photo = None
    tried = []
    for f in candidate_files(wiki, wd):
        tried.append(f)
        info = commons_info(f)
        if not info:
            continue
        if verify_image(info["url"]):
            photo = info
            break
    if not photo:
        report["issues"].append(f"no usable free Commons photo (tried {len(tried)})")
        report["tried_files"] = tried[:8]
        return None, report

    desc = wiki["extract"]
    if len(desc) < 180:
        longer = fetch_longer_extract(used or src["wiki"])
        if len(longer) > len(desc):
            desc = longer
    if len(desc) < 80:
        report["issues"].append(f"short description ({len(desc)} chars)")
        if len(desc) < 40:
            return None, report

    place = {
        "name": src["name"],
        "description": desc,
        "lat": round(lat, 6),
        "lng": round(lng, 6),
        "imageUrl": photo["url"],
        "category": src["category"],
        "region": src["region"],
        "practical": src.get("practical") or "",
        "imageAuthor": photo["author"],
        "imageLicense": photo["license"],
        "imageSourceUrl": photo["sourceUrl"],
        "imageIsAi": False,
        "wikiUrl": wiki.get("wikiUrl") or f"https://bg.wikipedia.org/wiki/{used}",
    }
    report["ok"] = True
    report["wikiTitle"] = used
    report["image"] = photo["title"]
    report["license"] = photo["license"]
    return place, report


def main() -> int:
    source = json.loads(SOURCE.read_text(encoding="utf-8"))
    existing: dict[str, dict] = {}
    if "--merge" in sys.argv and OUTPUT.exists():
        existing = {p["name"]: p for p in json.loads(OUTPUT.read_text(encoding="utf-8"))}
        print(f"Merging into existing {len(existing)} places")
    retry_names = {s["name"] for s in source}
    if "--missing-only" in sys.argv:
        retry_names = {s["name"] for s in source if s["name"] not in existing}
        # also retry short descriptions
        retry_names |= {n for n, p in existing.items() if len(p.get("description") or "") < 180}
        source = [s for s in source if s["name"] in retry_names]
    print(f"Fetching {len(source)} places…")
    places = []
    reports = []
    for i, src in enumerate(source, 1):
        print(f"[{i}/{len(source)}] {src['name']}")
        try:
            place, report = process_place(src)
        except Exception as e:
            place, report = None, {"name": src["name"], "wiki": src["wiki"], "ok": False, "issues": [str(e)]}
        reports.append(report)
        if place:
            places.append(place)
            existing[place["name"]] = place
            print(f"  OK  {place['lat']},{place['lng']}  {place['imageLicense']}")
        else:
            print(f"  FAIL  {report.get('issues')}")

    # keep previous successes not retried
    if existing:
        names = [s["name"] for s in json.loads(SOURCE.read_text(encoding="utf-8"))]
        merged = []
        seen = set()
        for name in names:
            if name in existing and name not in seen:
                merged.append(existing[name])
                seen.add(name)
        places = merged

    OUTPUT.write_text(json.dumps(places, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    REPORT.write_text(json.dumps(reports, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    ok = sum(1 for r in reports if r["ok"])
    full_n = len(json.loads(SOURCE.read_text(encoding='utf-8')))
    print(f"\nWrote {len(places)}/{full_n} places to {OUTPUT} (this run ok={ok}/{len(reports)})")
    failed = [r for r in reports if not r["ok"]]
    if failed:
        print("Failures:")
        for r in failed:
            print(f"  - {r['name']}: {r['issues']}")
    return 0 if len(places) >= 95 else 1


if __name__ == "__main__":
    sys.exit(main())
