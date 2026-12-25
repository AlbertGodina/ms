from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse, parse_qs

root = Path(__file__).resolve().parents[1]
class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.ids = set()
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a:
            assert a['id'] not in self.ids, f"ID duplicat: {a['id']}"
            self.ids.add(a['id'])
        for key in ('href','src'):
            if key in a:
                self.links.append(a[key])
pages={}
for p in root.rglob('*.html'):
    parser = Page()
    parser.feed(p.read_text())
    pages[p.resolve()]=parser
topics=set()
for p, page in pages.items():
    for link in page.links:
        u=urlparse(link)
        if u.scheme or u.netloc: continue
        target=(p.parent/u.path).resolve() if u.path else p
        assert target.is_file(), f"{p.name}: {link} no existeix"
        if u.fragment and target in pages: assert u.fragment in pages[target].ids, link
        if target.name=='practica.html' and u.query:
            q=parse_qs(u.query)
            if 'bloc' in q:
                assert q['bloc'][0] in ('energia','maquines')
                topics.add(q['tema'][0])
            else:
                assert q.get('repas')==['1'] or 'error' in q
assert len(pages)==13
assert topics=={"transformacions d'energia","treball","potència","rendiment","palanca","pla inclinat","politja"}
print(f"OK: {len(pages)} pàgines; tots els enllaços i els set filtres temàtics vàlids.")
