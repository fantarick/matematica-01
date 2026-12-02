"""Rigenera il PDF taggato da una scheda HTML con lxml e WeasyPrint."""
import argparse
from html import escape
from pathlib import Path

from lxml import html
from weasyprint import HTML

PRINT_STYLE = """
@page {
    size: A4;
    margin: 18mm;
    @bottom-right {
        content: "Matematica 01 · " counter(page);
        font-size: 8pt;
    }
}
body {font: 10.5pt/1.5 "DejaVu Sans", sans-serif; color: #172838}
h1 {font-size: 23pt; line-height: 1.15; margin: 8pt 0 12pt}
h2, h3 {font-size: 13pt; line-height: 1.25; margin: 12pt 0 4pt}
p, li {margin: 0 0 6pt}
ol {padding-left: 1.4em}
article {break-inside: avoid}
.kicker {color: #006862; font-weight: bold; font-size: 9pt}
.solutions {break-before: page}
.solutions > h2 {font-size: 21pt; margin-top: 0}
.note {font-size: 9.5pt; margin-top: 12pt}
"""


def serialize(elements):
    return "".join(html.tostring(element, encoding="unicode", with_tail=False)
                   for element in elements)


def render(source):
    tree = html.parse(str(source))
    title = escape(tree.xpath("string(//main//h1)"))
    language = escape(tree.getroot().get("lang", "it"))
    sheets = tree.xpath('//main//article[contains(concat(" ", normalize-space(@class), " "), " sheet ")]')
    if not title or not sheets:
        raise ValueError(f"Scheda priva di titolo o esercizi: {source}")

    intro = serialize(tree.xpath("(//main//p)[1]"))
    breadcrumb = tree.xpath("string(//main//*[@class='breadcrumbs'])")
    material_id = breadcrumb.rsplit("/", 1)[-1].strip() if "/" in breadcrumb else ""
    labels = tree.xpath("//main//div[@class='meta']/span/text()")
    metadata = " · ".join(filter(None, [material_id, *labels]))
    prompts = []
    answers = []
    for sheet in sheets:
        heading = escape(sheet.xpath("string(./h2)"))
        prompts.append(f"<article><h2>{heading}</h2>{serialize(sheet.xpath('./p|./ol'))}</article>")
        answers.append(f"<article><h3>{heading}</h3>{serialize(sheet.xpath('./details//p'))}</article>")
    note = escape(tree.xpath("string(//main//p[@class='note'])"))
    origin = escape(tree.xpath("string(//main//p[@class='section-lead'])"))
    document = f"""<!doctype html>
<html lang="{language}">
<head>
<meta charset="utf-8">
<title>{title}</title>
<meta name="author" content="Matematica 01">
<style>{PRINT_STYLE}</style>
</head>
<body><main>
<p class="kicker">Matematica 01 · Dal liceo all’università</p>
<h1>{title}</h1>
<p class="kicker">{escape(metadata)}</p>
{intro}
{"".join(prompts)}
<p class="note">{origin}</p>
<section class="solutions">
<h2>Soluzioni commentate</h2>
{"".join(answers)}
<p class="note">{note}</p>
</section>
</main></body>
</html>"""
    HTML(string=document).write_pdf(source.with_suffix(".pdf"), pdf_variant="pdf/ua-1")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("html", type=Path)
    render(parser.parse_args().html)
