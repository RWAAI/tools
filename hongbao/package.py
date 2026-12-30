#!/usr/bin/env python3
"""Builds a copy of the red envelope pages for another domain, served from its root.
Usage: hongbao/package.py https://example.com out.zip
  /  and /en/              the red envelope, Chinese and English
  /open/N/, /web/N/        starts at the opened envelope (Binance button, web button)
  /assets/                 photo, icon, preview images, wallet script
"""
import pathlib, re, sys, zipfile
root = pathlib.Path(__file__).parent
origin, out = sys.argv[1].rstrip('/'), sys.argv[2]
host = origin.split('://')[1]

def page(source):
    s = (root / source).read_text()
    n = re.search(r'/web/(\d+)/', s).group(1)
    for old, new in [
        ('https://rwaai.github.io/tools/hongbao/cover-', origin + '/assets/cover-'),
        ('https://rwaai.github.io/tools/hongbao/wish/', origin + '/'),
        ('https://rwaai.github.io/tools/hongbao/', origin + '/'),
        ('rwaai.github.io/tools/hongbao/', host + '/'),
        ('/tools/hongbao/wish/', '/assets/'),
        # Some hosts drop the final slash or show index.html in the address.
        ("location.pathname.endsWith('/en/')", r"/\/en(\/(index\.html)?)?$/.test(location.pathname)"),
        (r"location.pathname.replace(/en\/$/, '')", r"location.pathname.replace(/index\.html$/, '').replace(/\/en\/?$/, '/').replace(/\/?$/, '/')"),
    ]:
        assert old in s, old
        s = s.replace(old, new)
    s = re.sub(r'(?m)^// .*publish\.sh.*\n', '', s)
    assert 'rwaai' not in s and '/tools/' not in s
    return n, s

n, zh = page('wish/index.html')
_, en = page('wish/en/index.html')
with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
    for base in ('', f'open/{n}/', f'web/{n}/'):
        z.writestr(base + 'index.html', zh)
        z.writestr(base + 'en/index.html', en)
    for name in ('wish/nathan.jpg', 'wish/icon.png', 'wish/wallet.js', 'cover-v7.jpg', 'cover-v7-en.jpg'):
        z.write(root / name, 'assets/' + pathlib.Path(name).name)
