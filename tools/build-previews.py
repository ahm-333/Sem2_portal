"""Makes the pictures that show a lecture file before it is opened, and its line in js/data/file-previews.js.

    python tools/build-previews.py materials/cg/CG_11_Viewing.pdf      one or more files
    python tools/build-previews.py                                     every file of the list again

A PDF gets its first three pages. A PowerPoint file only has the small picture of its first slide that
PowerPoint keeps in it. Needs: pip install pypdfium2 pillow
"""

import io
import re
import shutil
import sys
import zipfile
from pathlib import Path

import pypdfium2
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
LIST = ROOT / "js/data/file-previews.js"
PICTURES = ROOT / "materials/previews"
ENTRY = re.compile(r"  '([^']+)': \{pages: (\d+), pictures: (\d+)\}")

PAGES_SHOWN = 3
PAGE_BOX = (810, 615)
COVER_BOX = (320, 214)


def pdf_pictures(path):
    document = pypdfium2.PdfDocument(path)
    pictures = []
    for page in list(document)[:PAGES_SHOWN]:
        width, height = page.get_size()
        scale = min(PAGE_BOX[0] / width, PAGE_BOX[1] / height)
        # Drawn at twice the size, then made smaller, so that thin lines stay clean.
        pictures.append(page.render(scale=2 * scale).to_pil().convert("RGB"))
    return len(document), pictures


def powerpoint_pictures(path):
    with zipfile.ZipFile(path) as archive:
        names = archive.namelist()
        slides = [name for name in names if re.fullmatch(r"ppt/slides/slide\d+\.xml", name)]
        if "docProps/thumbnail.jpeg" not in names:
            sys.exit(f"{path}: PowerPoint saved no picture in this file")
        first = Image.open(io.BytesIO(archive.read("docProps/thumbnail.jpeg"))).convert("RGB")
    return len(slides), [first]


def fitted(picture, box):
    copy = picture.copy()
    copy.thumbnail(box, Image.Resampling.LANCZOS)
    return copy


def make_previews(name):
    path = ROOT / name
    pages, pictures = pdf_pictures(path) if path.suffix == ".pdf" else powerpoint_pictures(path)
    folder = PICTURES / path.stem
    shutil.rmtree(folder, ignore_errors=True)
    folder.mkdir(parents=True)
    fitted(pictures[0], COVER_BOX).save(folder / "cover.webp", quality=80, method=6)
    for number, picture in enumerate(pictures, 1):
        fitted(picture, PAGE_BOX).save(folder / f"page-{number}.webp", quality=80, method=6)
    print(f"{name}: {pages} pages, {len(pictures)} with a picture")
    return pages, len(pictures)


def main():
    source = LIST.read_text(encoding="utf-8")
    entries = {name: (int(pages), int(pictures)) for name, pages, pictures in ENTRY.findall(source)}
    for name in sys.argv[1:] or list(entries):
        name = Path(name).as_posix()
        entries[name] = make_previews(name)
    lines = [f"  '{name}': {{pages: {pages}, pictures: {pictures}}}" for name, (pages, pictures) in sorted(entries.items())]
    head = source[: source.index("window.FILE_PREVIEWS")]
    LIST.write_text(head + "window.FILE_PREVIEWS = {\n" + ",\n".join(lines) + "\n};\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
