"""Subset the Chinese fonts to the characters the pages use, so the page stays light.

Run after `npm ci` whenever the page's Chinese text changes (needs fonttools and brotli):
    python scripts/subset-fonts.py
Characters a visitor types into the headline fall back to the full Chiron Sung slices.
"""
import glob, tempfile
from pathlib import Path
from fontTools import subset
from fontTools.merge import Merger
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parent.parent
PAGES = [ROOT / 'index.html', *ROOT.glob('work/*/index.html')]
TEXT = {c for page in PAGES for c in page.read_text(encoding='utf8') if ord(c) > 0x2E7F}
DROP = ('GSUB', 'GPOS', 'GDEF', 'BASE', 'vhea', 'vmtx', 'VORG', 'STAT', 'DSIG', 'gasp', 'avar')


def build(pattern, out, weight=None):
    need, parts = set(TEXT), []
    with tempfile.TemporaryDirectory() as tmp:
        for path in sorted(glob.glob(str(ROOT / 'node_modules' / pattern))):
            font = TTFont(path)
            have = need & {chr(c) for c in font.getBestCmap()}
            if not have:
                continue
            need -= have
            if 'fvar' in font:
                font = instantiateVariableFont(font, {'wght': weight})
            options = subset.Options(layout_features=[], notdef_outline=True, hinting=False)
            s = subset.Subsetter(options)
            s.populate(text=''.join(have))
            s.subset(font)
            for tag in DROP:
                if tag in font:
                    del font[tag]
            font.flavor = None
            parts.append(f'{tmp}/{len(parts)}.ttf')
            font.save(parts[-1])
        merged = Merger().merge(parts)
        merged.flavor = 'woff2'
        merged.save(ROOT / 'src/fonts' / out)
    print(out, (ROOT / 'src/fonts' / out).stat().st_size // 1024, 'KB', 'missing:', ''.join(sorted(need)) or 'none')


build('@fontsource-variable/chiron-sung-hk/files/*wght-normal.woff2', 'sung-800.woff2', 800)
build('@fontsource/chiron-hei-hk/files/*[0-9]-400-normal.woff2', 'hei-400.woff2')
build('@fontsource/chiron-hei-hk/files/*[0-9]-600-normal.woff2', 'hei-600.woff2')
