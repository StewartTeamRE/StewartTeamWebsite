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
    ("about", "About", "about.html", [("Mission & values", "about.html"), ("Our team", "about.html#team"), ("Reviews", "about.html#reviews")]),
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
    <div><h4>About</h4><a href="about.html">Mission &amp; values</a><a href="about.html#team">Our team</a><a href="about.html#reviews">Reviews</a><a href="contact.html">Contact</a><a href="https://www.instagram.com/stewartteamrealestatepartners/">Instagram</a></div>
  </div>
  <div class="legal"><span>© Stewart Team Real Estate Partners 2026. All rights reserved.</span><span><a href="privacy.html" style="display:inline">Privacy policy</a> · Equal Housing Opportunity</span></div>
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


def esc(t):
    return t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def photo_html(c):
    p = c.get("photo")
    if not p:
        return f'<figure class="cphoto"><div class="pw" data-scene="{c["seed"]},,"></div></figure>'
    lic = f', <a href="{p["licenseUrl"]}">{p["license"]}</a>' if p["licenseUrl"] else ", " + p["license"]
    return (f'<figure class="cphoto"><div class="pw"><img src="{p["url"]}" alt="{esc(p["alt"])}" loading="lazy"></div>'
            f'<figcaption>{esc(p["alt"])}. Photo: <a href="{p["source"]}">{esc(p["artist"])}</a>{lic}, via Wikimedia Commons</figcaption></figure>')


def build_agents():
    """One page per team member from data/agents.json: photo, bio, contact, their Google reviews,
    their listings (once the MLS feed is live) and a contact form."""
    import json, time
    v = time.strftime("%Y%m%d%H%M")
    for a in json.loads((ROOT / "data" / "agents.json").read_text()):
        def card(r):
            paras = "".join(f"<p>{esc(p)}</p>" for p in r[1].split("\n") if p.strip())
            return (f'<article class="arv"><span class="stars" aria-label="5 out of 5 stars">★★★★★</span>'
                    f'<blockquote>{paras}</blockquote><footer><b>{esc(r[0])}</b>Google review</footer></article>')
        if a["reviews"]:
            rv_head = f"What clients say about {esc(a['first'])}"
            rv = "".join(card(r) for r in a["reviews"])
        else:
            rv_head = "What clients say about our team"
            rv = "".join(card(r) for r in a["team"])
        tel = "".join(ch for ch in a["phone"] if ch.isdigit())
        listings = "" if a.get("ops") else f"""<section class="band" style="background:var(--bg2)"><div class="wrap">
  <h2>{esc(a['first'])}'s listings</h2>
  <p class="mut" style="margin-top:12px;max-width:60ch">{esc(a['first'])}'s current listings and open houses will show here automatically once our MLS feed is connected.</p>
</div></section>"""
        body = f"""<section class="band ahead"><div class="wrap agent">
  <div class="aphoto"><img src="{a['img']}" alt="{esc(a['name'])}" width="640" height="800"></div>
  <div class="ainfo">
    <p class="crumb"><a href="about.html#team">Our team</a> / {esc(a['name'])}</p>
    <h1>{esc(a['name'])}</h1>
    <p class="arole">{esc(a['role'])}</p>
    <p class="abio">{esc(a['intro'])}</p>
    <p class="anote">Full bio coming soon.</p>
    <p class="acontact"><a href="tel:{tel}">{esc(a['phone'])}</a><a href="mailto:{a['email']}">{esc(a['email'])}</a></p>
    <div class="ctabtns"><a class="btn fill" href="#agentMsg">Send {esc(a['first'])} a message</a><a class="btn ghost" href="tel:{tel}">Call {esc(a['first'])}</a></div>
    <p class="mut ateam">When you hire one of us, you get all of us: the whole Stewart Team works behind every client.</p>
  </div>
</div></section>
<section class="band light"><div class="wrap">
  <div class="head"><h2>{rv_head}</h2><a class="btn" href="https://maps.google.com/?cid=3068530459994993357">All reviews on Google</a></div>
  <div class="arvs">{rv}</div>
</div></section>
{listings}
<section class="band" id="agentMsg"><div class="wrap contact">
  <div class="info"><h2>Message {esc(a['first'])}</h2><p class="mut">Questions about a home, selling, or just getting started? Send a note and {esc(a['first'])} will get back to you.</p></div>
  <form class="form" id="agentForm" data-agent="{esc(a['name'])}" style="margin-top:0">
    <div><label for="gName">Name</label><input id="gName" required autocomplete="name"></div>
    <div><label for="gPhone">Phone</label><input id="gPhone" type="tel" autocomplete="tel"></div>
    <div class="full"><label for="gEmail">Email</label><input id="gEmail" type="email" required autocomplete="email"></div>
    <div class="full"><label for="gMsg">Message</label><textarea id="gMsg"></textarea></div>
    <div class="full"><button class="btn fill" type="submit">Send message</button></div>
  </form>
</div></section>"""
        title = f'{a["name"]}, {a["role"]} | Stewart Team'
        desc = f'{a["name"]}, {a["role"]} at Stewart Team Real Estate Partners in Rochester, Michigan. Reviews, contact and listings.'
        html = HEAD.format(title=esc(title), description=esc(desc), nav=nav("about"), v=v) + body + "\n" + FOOT.format(v=v)
        (ROOT / f'agent-{a["slug"]}.html').write_text(html)
        print("built", f'agent-{a["slug"]}.html')


def build_communities():
    """One page per community from data/communities.json: about paragraphs first,
    then the home search filtered to that town."""
    import json, time
    v = time.strftime("%Y%m%d%H%M")
    for c in json.loads((ROOT / "data" / "communities.json").read_text()):
        paras = "".join(f"<p>{esc(t)}</p>" for t in c["about"])
        hl = "".join(f"<li>{esc(h)}</li>" for h in c["highlights"])
        body = f"""<section class="phead chead"><div class="wrap">
  <p class="crumb"><a href="communities.html">Communities</a> / {esc(c["name"])}</p>
  <h1>{esc(c["name"])}</h1><p class="mut">{esc(c["county"])}, Michigan</p>
</div></section>
<section class="band" style="padding-top:36px"><div class="wrap cabout">
  <div class="cpar">{paras}</div>
  <aside class="cfacts2">
    {photo_html(c)}
    <h3>Schools</h3><p class="mut">{esc(c["schools"])}</p>
    <h3>Highlights</h3><ul>{hl}</ul>
  </aside>
</div></section>
<section class="band" id="buy" style="background:var(--bg2)"><div class="wrap">
  <div class="head"><div><h2>Homes for sale in {esc(c["name"])}</h2><p class="mut" id="count" style="margin-top:8px" aria-live="polite"></p></div><a class="btn" href="buy.html?area={c["name"].replace(" ", "+")}">Open in full search</a></div>
  <div class="filters">
    <div hidden><label for="fArea">City</label><select id="fArea"></select></div>
    <div><label for="fType">Type</label><select id="fType"><option value="">Any type</option><option>House</option><option>Condo</option><option>Land</option></select></div>
    <div><label for="fMax">Max price</label><select id="fMax"></select></div>
    <div><label for="fBeds">Beds</label><select id="fBeds"></select></div>
  </div>
  <div class="grid" id="grid" data-area="{esc(c["name"])}"></div>
  <p class="note" style="margin-top:18px">Sample listings for this preview, until the Realcomp IDX feed is connected.</p>
</div></section>
<section class="band"><div class="wrap ctarow">
  <h2>Thinking about {esc(c["name"])}?</h2>
  <div class="ctabtns"><a class="btn fill" href="listing-alerts.html">Get new listings by email</a><a class="btn ghost" href="contact.html">Talk to an agent</a></div>
</div></section>"""
        title = f'{c["name"]}, MI Homes & Community Guide | Stewart Team'
        desc = f'Living in {c["name"]}, Michigan: parks, downtown, schools and homes for sale.'
        html = HEAD.format(title=esc(title), description=esc(desc), nav=nav("communities"), v=v) + body + "\n" + FOOT.format(v=v)
        (ROOT / f'community-{c["slug"]}.html').write_text(html)
        print("built", f'community-{c["slug"]}.html')


if __name__ == "__main__":
    build()
    build_communities()
    build_agents()
