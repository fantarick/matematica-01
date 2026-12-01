"""Rigenera il PDF da una scheda HTML (richiede lxml, reportlab e DejaVu Sans)."""
import argparse
from html import escape
from pathlib import Path
from lxml import html
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak
parser=argparse.ArgumentParser()
parser.add_argument('html',type=Path)
parser.add_argument('--font-dir',type=Path,default=Path('/usr/share/fonts/truetype/dejavu'))
args=parser.parse_args()
for name,fn in [('DV','DejaVuSans.ttf'),('DVB','DejaVuSans-Bold.ttf')]:
    pdfmetrics.registerFont(TTFont(name,str(args.font_dir/fn)))
tree=html.parse(str(args.html))
sheets=tree.xpath('//article[contains(concat(" ",normalize-space(@class)," ")," sheet ")]')
assert sheets
title=tree.xpath('//h1')[0].text_content()
intro=tree.xpath('//main//p')[0].text_content()
ink=colors.HexColor('#172838')
styles={
  'kicker':ParagraphStyle('kicker',fontName='DVB',fontSize=9,leading=13,textColor=colors.HexColor('#006862'),spaceAfter=12),
  'title':ParagraphStyle('title',fontName='DVB',fontSize=24,leading=29,textColor=ink,spaceAfter=14),
  'body':ParagraphStyle('body',fontName='DV',fontSize=10.5,leading=16,textColor=ink,spaceAfter=8),
  'head':ParagraphStyle('head',fontName='DVB',fontSize=13,leading=18,textColor=ink,spaceBefore=13,spaceAfter=5),
  'note':ParagraphStyle('note',fontName='DV',fontSize=9.5,leading=14,textColor=ink,spaceBefore=15)
}
story=[]
def add(text,kind='body'):
    story.append(Paragraph(escape(text),styles[kind]))
add('MATEMATICA 01  /  DAL LICEO ALL’UNIVERSITÀ','kicker')
add(title,'title'); add('M01-ALL-001 · Esercitazione aperta · 30–40 minuti','kicker'); add(intro)
for s in sheets:
    add(s.xpath('./h2')[0].text_content(),'head')
    for p in s.xpath('./p'):add(p.text_content())
    for i,li in enumerate(s.xpath('./ol/li'),1):add(f'{i}. {li.text_content()}')
add('Materiale originale di allenamento, non una prova somministrata.','note')
story.append(PageBreak())
add('MATEMATICA 01  /  SOLUZIONI COMMENTATE','kicker')
add(title,'title')
for s in sheets:
    add(s.xpath('./h2')[0].text_content(),'head')
    for p in s.xpath('.//details//p'):add(p.text_content())
add('Autovalutazione: ho compreso la consegna, individuato la strategia, controllato il procedimento e argomentato le conclusioni?','note')
def footer(c,doc):
    c.setFont('DV',8); c.setFillColor(ink)
    c.drawRightString(A4[0]-46,28,f'Matematica 01  ·  {doc.page}')
SimpleDocTemplate(str(args.html.with_suffix('.pdf')),pagesize=A4,leftMargin=46,rightMargin=46,topMargin=48,bottomMargin=48,title=title,author='Matematica 01').build(story,onFirstPage=footer,onLaterPages=footer)
