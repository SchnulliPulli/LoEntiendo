"""Erzeugt src/assets/arrows.woff2: eine Mini-Schrift nur mit Pfeilen (← → ↑ ↓ ↔ ↕ ⇒ ⇐ ⇔).
Systemschriften zeichnen Pfeile oft winzig; per unicode-range ersetzt diese Schrift nur die Pfeile.
Aufruf: pip install fonttools brotli && python3 scripts/make-arrow-font.py"""
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen

A = 300          # Pfeilachse (Mitte der Kleinbuchstaben)
T = 55           # halbe Schaftdicke
H = 250          # halbe Kopfhöhe

def poly(pen, pts):
    pen.moveTo(pts[0])
    for p in pts[1:]: pen.lineTo(p)
    pen.closePath()

def right(x0=70, xh=540, tip=930):
    return [(x0, A + T), (xh, A + T), (xh, A + H), (tip, A), (xh, A - H), (xh, A - T), (x0, A - T)]
def mirror(pts, w=1000):
    return [(w - x, y) for x, y in reversed(pts)]
def both():
    return [(50, A), (360, A + H), (360, A + T), (640, A + T), (640, A + H), (950, A), (640, A - H), (640, A - T), (360, A - T), (360, A - H)]
def rot_up(pts, cx=380):   # Länge (x) -> y, Querachse -> x  (Drehung 90° gegen Uhrzeigersinn, Orientierung bleibt)
    return [(round(cx - (y - A)), round(x * 0.84 - 80)) for x, y in pts]
def rot_down(pts, cx=380):
    return [(round(cx + (y - A)), round(700 - x * 0.84)) for x, y in pts]

def double(direction):
    g = 95; t = 45
    bars = [[(70, A + g + t), (620, A + g + t), (620, A + g - t), (70, A + g - t)],
            [(70, A - g + t), (620, A - g + t), (620, A - g - t), (70, A - g - t)]]
    head = [(520, A + 310), (930, A), (520, A - 310), (520, A - 190), (760, A), (520, A + 190)]
    shapes = [[*b[::-1]] for b in bars] + [head]   # Balken im Uhrzeigersinn
    if direction == 'left': shapes = [mirror(s) for s in shapes]
    return shapes
def double_both():
    g = 95; t = 45
    bars = [[(260, A + g - t), (260, A + g + t), (740, A + g + t), (740, A + g - t)],
            [(260, A - g - t), (260, A - g + t), (740, A - g + t), (740, A - g - t)]]
    rh = [(640, A + 310), (930, A), (640, A - 310), (640, A - 190), (800, A), (640, A + 190)]
    return bars + [rh, mirror(rh)]

GLYPHS = {
    'arrowright': (0x2192, 1000, [right()]),
    'arrowleft': (0x2190, 1000, [mirror(right())]),
    'arrowboth': (0x2194, 1000, [both()]),
    'arrowup': (0x2191, 760, [rot_up(right())]),
    'arrowdown': (0x2193, 760, [rot_down(right())]),
    'arrowupdn': (0x2195, 760, [rot_up(both())]),
    'arrowdblright': (0x21D2, 1000, double('right')),
    'arrowdblleft': (0x21D0, 1000, double('left')),
    'arrowdblboth': (0x21D4, 1000, double_both()),
}

order = ['.notdef'] + list(GLYPHS)
fb = FontBuilder(1000, isTTF=True)
fb.setupGlyphOrder(order)
fb.setupCharacterMap({cp: n for n, (cp, _, _) in GLYPHS.items()})
glyf, metrics = {}, {}
pen = TTGlyphPen(None); glyf['.notdef'] = pen.glyph(); metrics['.notdef'] = (500, 0)
for n, (_, w, shapes) in GLYPHS.items():
    pen = TTGlyphPen(None)
    for s in shapes: poly(pen, s)
    glyf[n] = pen.glyph(); metrics[n] = (w, 0)
fb.setupGlyf(glyf)
fb.setupHorizontalMetrics({n: (w, min((x for s in GLYPHS[n][2] for x, _ in s), default=0)) if n in GLYPHS else (w, 0) for n, (w, _) in metrics.items()})
fb.setupHorizontalHeader(ascent=900, descent=-250)
fb.setupNameTable({'familyName': 'LE Arrows', 'styleName': 'Regular'})
fb.setupOS2(sTypoAscender=900, sTypoDescender=-250, usWinAscent=900, usWinDescent=250)
fb.setupPost()
fb.font.flavor = 'woff2'
fb.save('src/assets/arrows.woff2')
print('ok')
