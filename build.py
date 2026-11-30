"""Builds the site's pages from src/pages/*.html.

Each page file starts with a small header block:
    title: Page title
    nav: buy            (which menu item to highlight)
    description: One line for search engines
    ---
followed by the page's HTML. The shared header, menu and footer are added here,
so a menu change is made once in this file. Run:  python3 build.py
"""
import pathlib, re

ROOT = pathlib.Path(__file__).parent
SRC = ROOT / "src" / "pages"

MENU = [
    ("buy", "Buy", "buy.html", [("Search homes", "buy.html"), ("Open houses", "open-houses.html"),
                                ("Listing alerts", "listing-alerts.html"), ("Mortgage calculator", "mortgage-calculator.html")]),
    ("sell", "Sell", "sell.html", [("What's my home worth?", "sell.html"), ("Why list with us", "sell.html#listing")]),
    ("new", "New Construction", "new-construction.html", []),
    ("communities", "Communities", "communities.html", []),
    ("about", "About", "about.html", [("Mission & values", "about.html"), ("Our team", "team.html"), ("Reviews", "reviews.html")]),
    ("contact", "Contact", "contact.html", []),
]


def nav(active):
    out = []
    for key, label, href, sub in MENU:
        on = ' class="on" aria-current="page"' if key == active else ""
        if sub:
            items = "".join(f'<a href="{h}">{l}</a>' for l, h in sub)
            ddt_cls = "ddt on" if key == active else "ddt"
            out.append(f'<div class="dd"><a href="{href}" class="{ddt_cls}" aria-haspopup="true">{label} '
                       f'<span aria-hidden="true">▾</span></a><div class="sub">{items}</div></div>')
        else:
            out.append(f'<a href="{href}"{on}>{label}</a>')
    return "".join(out)


HEAD = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="color-scheme" content="dark">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{description}">
<link rel="icon" type="image/png" sizes="32x32" href="img/icon-dark-32.png?v=2">
<link rel="icon" type="image/png" sizes="512x512" href="img/icon-dark-512.png?v=2">
<link rel="apple-touch-icon" href="img/icon-dark-180.png?v=2">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Aboreto&family=Public+Sans:wght@300;400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/site.css?v={v}">
</head>
<body>
<header><div class="hd">
  <a class="logo" href="index.html"><img src="img/logo-white.png" alt="Stewart Team Real Estate Partners" width="900" height="221"></a>
  <button class="menuBtn" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav id="nav">{nav}</nav>
  <a class="btn call" href="tel:2487595474">(248) 759-5474</a>
</div></header>
<main>
"""

FOOT = """</main>
<footer>
  <div class="ft">
    <div><img src="img/logo-white.png" alt="Stewart Team Real Estate Partners" width="900" height="221" style="width:220px;height:auto"><p style="margin-top:14px;font-size:15px">405 S Main St, Rochester, MI 48307<br>(248) 759-5474<br>kevin@stewartteam.com</p></div>
    <div><h4>Buy</h4><a href="buy.html">Search homes</a><a href="open-houses.html">Open houses</a><a href="listing-alerts.html">Listing alerts</a><a href="mortgage-calculator.html">Mortgage calculator</a></div>
    <div><h4>Sell &amp; build</h4><a href="sell.html">Home valuation</a><a href="sell.html#listing">Why list with us</a><a href="new-construction.html">New construction</a><a href="communities.html">Communities</a></div>
    <div><h4>About</h4><a href="about.html">Mission &amp; values</a><a href="team.html">Our team</a><a href="reviews.html">Reviews</a><a href="contact.html">Contact</a><a href="https://www.instagram.com/stewartteamrealestatepartners/">Instagram</a></div>
  </div>
  <div class="legal"><span>© Stewart Team Real Estate Partners 2026. All rights reserved.</span><span>Privacy policy · Equal Housing Opportunity</span></div>
</footer>
<div class="ov" id="ov" role="dialog" aria-modal="true" aria-labelledby="mdTitle"><div class="md" id="md"></div></div>
<div class="toast" id="toast" role="status"></div>
<script src="assets/site.js?v={v}"></script>
</body>
</html>
"""


def build():
    import time
    v = time.strftime("%Y%m%d%H%M")
    for f in sorted(SRC.glob("*.html")):
        raw = f.read_text()
        meta_txt, body = raw.split("\n---\n", 1)
        meta = dict(re.findall(r"^(\w+):\s*(.*)$", meta_txt, re.M))
        html = HEAD.format(title=meta["title"], description=meta.get("description", ""), nav=nav(meta.get("nav", "")), v=v) \
            + body.strip() + "\n" + FOOT.format(v=v)
        (ROOT / f.name).write_text(html)
        print("built", f.name)


if __name__ == "__main__":
    build()
