#!/usr/bin/env python3
"""Convert the original Grav materials into the RUN course data."""

import argparse
import html
import json
import math
import re
import urllib.request
from pathlib import Path
from urllib.parse import quote, urlsplit

import markdown
import yaml

ROOT = Path(__file__).resolve().parents[1]
SOURCES = ROOT / "RessourcenOinf"
OUTPUT = ROOT / "inhalte"
DEMO_CODE = OUTPUT / "demo-code.json"
TASK_EXAMPLES = {
    "derspringendepunkt": "https://pyedit.oinf.ch/embed/python/1ab6dbaf7f11?outputOnly=true&start=result",
    "flappyturtle": "https://pyedit.oinf.ch/embed/python/1f5c43a4ed35?outputOnly=true&runOption=run&start=result",
    "inputpoly": "https://pyedit.oinf.ch/embed/python/a6077dad0252?outputOnly=true&start=result",
}

def einfache_ziele():
    stern = [[0, 0]]
    for i in range(5):
        stern.append([
            round(stern[-1][0] + 200 * math.cos(math.radians(144 * i)), 1),
            round(stern[-1][1] - 200 * math.sin(math.radians(144 * i)), 1),
        ])
    treppe = [[0, 0]]
    for i in range(8):
        treppe.extend([[20 * (i + 1), 10 * i], [20 * (i + 1), 10 * (i + 1)]])
    dashdot = []
    for i in range(8):
        x = -40 + 30 * i
        dashdot.extend([
            {"art": "strecke", "von": [x, 0], "bis": [x + 10, 0]},
            {"art": "punkt", "ort": [x + 20, 0], "groesse": 3},
        ])
    ringe = [
        {"art": "kreis", "mitte": [x, y + 35], "radius": 35, "farbe": farbe}
        for x, y, farbe in [
            (-80, 0, "blue"), (-40, -40, "yellow"), (0, 0, "black"),
            (40, -40, "green"), (80, 0, "red"),
        ]
    ]
    return {
        "stern": {"elemente": [{"art": "linienzug", "punkte": stern}]},
        "treppe": {"elemente": [{"art": "linienzug", "punkte": treppe}]},
        "dashdot": {"elemente": dashdot},
        "olympische_ringe": {"elemente": ringe},
    }


def read_source(path):
    source = path.read_text(encoding="utf-8")
    _, header, body = source.split("---", 2)
    return yaml.safe_load(header), body


def demo_slug(path):
    return path.parent.name.split(".", 1)[1]


def download_demo_code(paths):
    result = {}
    for path in paths:
        slug = demo_slug(path)
        local_code = path.parent / "main.py"
        if local_code.is_file():
            result[slug] = local_code.read_text(encoding="utf-8")
            continue
        url = "https://py.oinf.ch/demos/" + slug
        with urllib.request.urlopen(url, timeout=30) as response:
            page = response.read().decode("utf-8")
        match = re.search(r'<iframe[^>]+src="(https://pyedit\.oinf\.ch/embed/python/[^"?]+)', page)
        if not match:
            raise ValueError(f"{url}: self-hosted demo not found")
        with urllib.request.urlopen(match.group(1), timeout=30) as response:
            embed = response.read().decode("utf-8")
        match = re.search(r"trinketObject\s*=\s*(\{.*?\});", embed)
        if not match:
            raise ValueError(f"{url}: program data not found")
        files = json.loads(html.unescape(json.loads(match.group(1))["code"]))
        main = [f["content"] for f in files if f["name"] == "main.py"]
        if len(files) != 1 or len(main) != 1:
            raise ValueError(f"{url}: unexpected program files")
        result[slug] = main[0]
        print(f"Demo loaded: {slug}")
    return result


def tabs(body):
    return re.findall(r'\[ui-tab title="([^"]+)"\]([\s\S]*?)\[/ui-tab\]', body)


def strip_comments(text):
    return re.sub(r"<!--[\s\S]*?-->", "", text).strip()


def editor_link(kind, slug):
    return "einheit.html?typ=" + kind + "&slug=" + quote(slug, safe="")


def convert(text, source_dir, demo_ids, task_ids, example=None):
    text = strip_comments(text)
    if example:
        text = re.sub(
            r"<iframe\b[^>]*>[\s\S]*?</iframe>",
            lambda _: "\n\n[Interaktives Beispiel auf der bisherigen Kursseite öffnen](" + example + ")\n\n",
            text,
            flags=re.IGNORECASE,
        )
    else:
        text = re.sub(
            r"<iframe\b[^>]*>[\s\S]*?</iframe>",
            "\n\n*Das ursprüngliche interaktive Beispiel ist nicht verfügbar.*\n\n",
            text,
            flags=re.IGNORECASE,
        )
    text = re.sub(r"\[/?center\]", "\n", text, flags=re.IGNORECASE)
    text = re.sub(r'\[prism[^\]]*\]', "\n```python\n", text)
    text = text.replace("[/prism]", "\n```\n")

    def image(match):
        alt, filename, title = match.group(1), match.group(2).split("?", 1)[0], match.group(3) or ""
        if not (source_dir / filename).is_file():
            raise FileNotFoundError(f"{source_dir}: missing image {filename}")
        relative = (source_dir / filename).relative_to(ROOT).as_posix()
        return f"![{alt}]({quote(relative, safe='/')} {title})"

    text = re.sub(r'!\[([^]]*)\]\(([^ )]+)(?:\s+("[^"]*"))?\)', image, text)

    def local_link(match):
        url = match.group(0)
        parsed = urlsplit(url)
        path = parsed.path.strip("/").split("/")
        if len(path) == 2 and path[0] == "demos" and path[1] in demo_ids:
            return editor_link("demo", path[1])
        if len(path) == 2 and path[0] == "aufgaben" and path[1] in task_ids:
            return editor_link("aufgabe", path[1])
        return url.replace("https://oinf.hexcode.ch/", "https://py.oinf.ch/")

    text = re.sub(r"https://(?:oinf\.hexcode\.ch|py\.oinf\.ch)/[^\s)]+", local_link, text)
    return markdown.markdown(text, extensions=["fenced_code", "sane_lists"])


def extensions(text, source_dir, demo_ids, task_ids):
    text = strip_comments(text)
    if not text:
        return []
    numbered = list(re.finditer(r"(?m)^[ \t]*\d+[.)][ \t]+", text))
    if numbered:
        chunks = []
        prefix = text[:numbered[0].start()].strip()
        for i, match in enumerate(numbered):
            end = numbered[i + 1].start() if i + 1 < len(numbered) else len(text)
            chunk = text[match.end():end].strip()
            if i == 0 and prefix:
                chunk = prefix + "\n\n" + chunk
            chunks.append(chunk)
    else:
        image_pattern = r'\[center\]\s*!\[[^]]*\]\([^\n]*?\)\s*\[/center\]'
        images = re.findall(image_pattern, text, re.IGNORECASE)
        remainder = re.sub(image_pattern, "", text, flags=re.IGNORECASE).strip()
        chunks = images if len(images) > 1 and not remainder else [text]
    return [convert(chunk, source_dir, demo_ids, task_ids) for chunk in chunks if chunk.strip()]


def make_item(path, kind, demo_ids, task_ids):
    meta, body = read_source(path)
    slug = demo_slug(path) if kind == "demo" else path.parent.name
    sections = tabs(body)
    by_name = dict(sections)
    taxonomy = meta.get("taxonomy") or {}
    category = taxonomy.get("category") or []
    item = {
        "id": kind + "-" + slug,
        "slug": slug,
        "titel": str(meta["title"]),
        "entwurf": meta.get("published") is False,
        "stufe": str(category[0]).replace("Stufe ", "") if category else "",
        "tags": taxonomy.get("tag") or [],
        "erweiterungen": extensions(by_name.get("Erweiterungen", ""), path.parent, demo_ids, task_ids),
    }
    if kind == "demo":
        intro = re.search(r"(?m)^!\s+(.+)$", body)
        item["einleitung"] = intro.group(1) if intro else ""
        item["fragen"] = convert(by_name.get("Fragen zum Code", ""), path.parent, demo_ids, task_ids)
        item["mehr"] = convert(by_name.get("mehr ...", ""), path.parent, demo_ids, task_ids)
    else:
        names = str(meta.get("media_order", "")).split(",")
        image = next((name.strip() for name in names if (path.parent / name.strip()).is_file()), "")
        item["bild"] = (path.parent / image).relative_to(ROOT).as_posix() if image else ""
        item["aufgabe"] = convert(by_name.get("Aufgabe", ""), path.parent, demo_ids, task_ids, TASK_EXAMPLES.get(slug))
        item["loesungen"] = [
            {"titel": name, "inhalt": convert(value, path.parent, demo_ids, task_ids, TASK_EXAMPLES.get(slug))}
            for name, value in sections if name not in ("Aufgabe", "Erweiterungen")
        ]
    return item


def write_json(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--aktualisiere-demos", action="store_true")
    args = parser.parse_args()
    demo_paths = [
        p for p in sorted((SOURCES / "03.demos").glob("*/default.md"))
        if read_source(p)[0].get("published") is not False
    ]
    zahlenraten = next(p for p in demo_paths if demo_slug(p) == "zahlenraten")
    demo_paths.remove(zahlenraten)
    demo_paths.insert(next(i for i, p in enumerate(demo_paths) if demo_slug(p) == "farblisten"), zahlenraten)
    task_paths = sorted((SOURCES / "05.aufgaben").glob("*/item.md"))
    if args.aktualisiere_demos:
        write_json(DEMO_CODE, download_demo_code(demo_paths))
    demo_code = json.loads(DEMO_CODE.read_text(encoding="utf-8"))
    for path in demo_paths:
        local_code = path.parent / "main.py"
        if local_code.is_file():
            demo_code[demo_slug(path)] = local_code.read_text(encoding="utf-8").rstrip()
    demo_ids = {demo_slug(p) for p in demo_paths}
    task_ids = {p.parent.name for p in task_paths}
    demos = [make_item(p, "demo", demo_ids, task_ids) for p in demo_paths]
    tasks = [make_item(p, "aufgabe", demo_ids, task_ids) for p in task_paths]
    old_course = json.loads((OUTPUT / "prototyp" / "kurs.json").read_text(encoding="utf-8"))
    quadrat = next(a for r in old_course["reihen"] for a in r["aufgaben"] if a["id"] == "aufgabe-quadrat")
    ziele = einfache_ziele()
    for item in tasks:
        item["pruefbar"] = item["slug"] == "quadrat" or item["slug"] in ziele

    def kursaufgabe(item):
        if item["id"] == "aufgabe-quadrat":
            return quadrat
        aufgabe = {"id": item["id"], "titel": item["titel"], "text": item["titel"],
                   "startcode": "from turtle import *\n\n"}
        if item["slug"] in ziele:
            aufgabe["ziel"] = ziele[item["slug"]]
        return aufgabe

    course = {
        "format": 1,
        "titel": "Turtle · RUN",
        "reihen": [
            {"id": "demos", "titel": "Demos", "aufgaben": [
                {"id": item["id"], "titel": item["titel"], "text": item["einleitung"] or item["titel"],
                 "startcode": demo_code[item["slug"]] + "\n"} for item in demos
            ]},
            {"id": "aufgaben", "titel": "Aufgaben", "aufgaben": [
                kursaufgabe(item) for item in tasks
            ]},
        ],
    }
    write_json(OUTPUT / "kursdaten.json", {"demos": demos, "aufgaben": tasks})
    write_json(OUTPUT / "prototyp" / "kurs.json", course)
    print(f"Generated {len(demos)} demos and {len(tasks)} tasks.")


if __name__ == "__main__":
    main()
