import shutil, pathlib, json
import os

env = pathlib.Path(__file__).parent.parent / ".env"
if env.exists():
    for line in env.read_text(encoding="utf-8-sig").splitlines():
        if "=" in line and not line.startswith("#"):
            k, v = line.split("=", 1)
            os.environ.setdefault(k.strip(), v.strip())
SITE = os.getenv("SITE_URL", "").rstrip("/")
NAME = os.getenv("SITE_NAME", "Tap Trove Games")
GA = os.getenv("GA_ID", "")
INDEX = os.getenv("ALLOW_INDEX", "false").lower() == "true"
on = lambda k: os.getenv(k, "false").strip().lower() == "true"


def ad(k, cls="ad", tag="div"):
    return f'<{tag} class="{cls}">Advertisement</{tag}>' if on(k) else ""


src = pathlib.Path(__file__).parent
out = src.parent / "site"
shutil.rmtree(out, ignore_errors=True)
(out / "games").mkdir(parents=True)
(out / "thumbs").mkdir()
CATS = {
    "archery-games": (
        "Archery",
        "➶",
        "#d8483b",
        "Aim, allow for wind and hit the bullseye in free browser archery games.",
    ),
    "physics-games": (
        "Physics",
        "☄",
        "#1c7ed6",
        "Use angle, power and gravity to solve free physics games online.",
    ),
    "brain-games": (
        "Brain power",
        "▦",
        "#7b5cff",
        "Train recall and focus with free memory and brain games.",
    ),
    "reasoning-games": (
        "Reasoning",
        "?",
        "#0c8f6f",
        "Spot patterns and solve logic puzzles in free reasoning games.",
    ),
    "puzzle-games": (
        "Puzzle",
        "✦",
        "#b8620b",
        "Free puzzle games. New ones are on the way.",
    ),
}
# id (script file), url slug, name, category, description, how to play, tip. Leave slug '' for coming soon.
GAMES = [
    (
        "archery",
        "archery-wind-challenge",
        "Wind Archer",
        "archery-games",
        "Drag, release and beat the wind in this free archery game with moving targets.",
        "Drag back on the field and release. You have five arrows to reach the target score.",
        "Watch the wind number before each shot. A positive wind carries the arrow forward.",
    ),
    (
        "cannon",
        "cannon-physics-game",
        "Cannon Lab",
        "physics-games",
        "Set angle and power to hit the target in this free projectile physics game.",
        "Move the angle and power sliders, then press Fire.",
        "Change one slider at a time so you can see what each shot teaches you. A high angle clears the wall.",
    ),
    (
        "memory",
        "memory-grid-game",
        "Memory Grid",
        "brain-games",
        "Repeat the flashing tile pattern, forwards or in reverse, in this free memory game.",
        "Watch the tiles flash, then tap them back. Challenge mode asks for reverse order.",
        "Picture the flashes as a shape or a path instead of separate tiles.",
    ),
    (
        "series",
        "number-series-puzzle",
        "Number Detective",
        "reasoning-games",
        "Find the next number in the series in this free reasoning game.",
        "Pick the next number. Solve five in a row to clear the level.",
        "Check the gaps between numbers first, then try multiplication.",
    ),
    (
        "sand",
        "sand-fall-game",
        "Sand Fall",
        "physics-games",
        "Pour falling sand past ledges and fill the bucket in this free physics game.",
        "Press and drag on the field to pour sand. Fill the bucket before the sand runs out.",
        "Let sand pile up on a ledge and see which side it spills from.",
    ),
    (
        "slicer",
        "fruit-slicer-game",
        "Fruit Slicer",
        "archery-games",
        "Swipe to slice flying fruit and avoid bombs in this free reflex game.",
        "Swipe across fruit to cut it. Missing three fruits ends the round. Do not cut bombs.",
        "Wait for fruits to bunch together, then cut them in one swipe.",
    ),
    (
        "merge",
        "fruit-merge-game",
        "Fruit Merge",
        "puzzle-games",
        "Drop and merge matching fruit in this free puzzle game.",
        "Tap to drop a fruit. Two matching fruits merge into a bigger one. Keep the pile below the red line.",
        "Keep the biggest fruit in one corner.",
    ),
    (
        "sudoku",
        "sudoku-online",
        "Sudoku",
        "reasoning-games",
        "Play free sudoku online with basic and challenge puzzles.",
        "Tap an empty cell, then a number. Each row, column and box needs 1 to 9 once.",
        "Start with the row, column or box that has the fewest blanks.",
    ),
]
TOP = ad("AD_TOP")
BOTTOM = ad("AD_BOTTOM")
GAMEAD = ad("AD_GAME")
LEFT = ad("AD_LEFT", "ad side", "aside")
RIGHT = ad("AD_RIGHT", "ad side", "aside")
NEW = {
    "sand": "2026-12-29",
    "slicer": "2026-12-29",
    "merge": "2026-12-29",
    "sudoku": "2026-12-29",
    "g2048": "2026-12-29",
    "nmerge": "2026-12-29",
    "blocks": "2026-12-29",
}
GAMES += [
    (
        "g2048",
        "2048-game",
        "2048",
        "puzzle-games",
        "Play 2048 online free.",
        "Swipe to slide all tiles. Matching numbers merge.",
        "Keep the largest tile in a corner.",
    ),
    (
        "nmerge",
        "number-merge-game",
        "Number Merge",
        "puzzle-games",
        "Drop and merge numbers in this free puzzle game.",
        "Tap a column to drop the next number.",
        "Keep larger numbers at the top of each column, where new ones reach them last.",
    ),
    (
        "blocks",
        "color-blocks-game",
        "Color Blocks",
        "puzzle-games",
        "Clear groups of colored blocks in this free game.",
        "Tap a group of matching blocks to clear it.",
        "Clear small groups first to build bigger ones.",
    ),
]
for i, slug, name, cat, desc in [
    (
        "snake",
        "snake-game",
        "Snake",
        "puzzle-games",
        "Play the classic snake game free online.",
    ),
    (
        "nuts",
        "nuts-and-bolts-sort",
        "Nuts and Bolts",
        "brain-games",
        "Sort coloured nuts onto bolts in this free puzzle.",
    ),
    (
        "csort",
        "color-sort-puzzle",
        "Color Sort",
        "brain-games",
        "Sort colours into matching tubes in this free puzzle.",
    ),
    (
        "escape",
        "maze-escape-game",
        "Escape",
        "brain-games",
        "Escape the maze before time runs out.",
    ),
    (
        "ballrun",
        "ball-run-game",
        "Ball Run",
        "physics-games",
        "Steer a rolling ball through the gaps.",
    ),
    (
        "tower",
        "tower-stack-game",
        "Tower Stack",
        "physics-games",
        "Stack blocks to build the tallest tower.",
    ),
]:
    NEW[i] = "2026-12-30"
    GAMES.append(
        (i, slug, name, cat, desc, desc, "Start on Basic, then try Challenge.")
    )
NEW["ttt"] = "2026-12-30"
GAMES.append(
    (
        "ttt",
        "tic-tac-toe",
        "Tic Tac Toe",
        "brain-games",
        "Play tic tac toe online against the computer.",
        "Tap a square. Get three in a row. In Challenge, a draw clears the level.",
        "Take the centre or a corner first.",
    )
)
# Set GAME_<ID>=false to disable a game, for example GAME_SAND=false
GAMES = [
    g
    for g in GAMES
    if os.getenv("GAME_" + g[0].upper(), "true").strip().lower() != "false"
]
urls = []


def write(path, title, desc, body, up="", cls=""):
    url = SITE + "/" + ("" if path == "index.html" else path[:-5])
    urls.append(url)
    (out / path).write_text(
        f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title}</title><meta name="description" content="{desc}">{f'<link rel="canonical" href="{url}">' if SITE else ""}<link rel="icon" href="{up}favicon.svg"><meta name="theme-color" content="#201a4d">{'' if INDEX else '<meta name="robots" content="noindex,nofollow">'}<meta property="og:type" content="website"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:site_name" content="{NAME}">{f'<meta property="og:url" content="{url}">' if SITE else ''}<script type="application/ld+json">{json.dumps({'@context':'https://schema.org','@type':'WebPage','name':title,'description':desc})}</script><link rel="stylesheet" href="{up}style.css"><script src="{up}analytics.js"></script></head>
<body><header><a href="{up}index.html">{NAME}</a></header>
<div class="page">{LEFT}<main class="{cls}">{body}</main>{RIGHT}</div></body></html>""",
        encoding="utf-8",
    )


def R(x, y, w, h, f):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="3" fill="{f}"/>'


def O(x, y, r, f):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{f}"/>'


def T(t, x=60, y=57, z=34):
    return f'<text x="{x}" y="{y}" font-size="{z}" font-weight="700" font-family="sans-serif" text-anchor="middle" fill="#fff">{t}</text>'


def L(d, c="#fff"):
    return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="5" stroke-linecap="round"/>'


Y, W, N = "#ffcb3d", "#fff", "#201a4d"
ART = {
    "archery": O(75, 45, 30, W)
    + O(75, 45, 19, N)
    + O(75, 45, 8, Y)
    + L("M10 45H72M62 36l12 9-12 9", Y),
    "cannon": R(12, 60, 30, 18, N)
    + L("M25 62l20-18", N)
    + L("M50 40Q75 5 100 68")
    + R(88, 70, 24, 10, Y),
    "memory": "".join(
        R(33 + x * 19, 18 + y * 19, 16, 16, Y if (x + y * 2) % 4 == 0 else W)
        for x in range(3)
        for y in range(3)
    ),
    "series": T("2 4 8 ?"),
    "sand": L("M20 30l45 15M55 55l45-10")
    + "".join(O(38 + k % 3 * 5, 5 + k * 4, 3, Y) for k in range(8))
    + L("M45 62v20h35V62"),
    "slicer": O(45, 50, 22, Y) + O(80, 40, 18, "#2f9e44") + L("M12 75L108 15"),
    "merge": O(40, 60, 22, Y) + O(79, 65, 17, "#d8483b") + O(68, 32, 12, W),
    "sudoku": R(30, 15, 60, 60, W)
    + L("M50 15v60M70 15v60M30 35h60M30 55h60", N)
    + T('<tspan fill="#201a4d">5</tspan>', 40, 32, 16),
    "g2048": R(20, 18, 80, 54, Y) + T("2048", y=55, z=30),
    "nmerge": R(45, 8, 30, 26, W)
    + R(45, 48, 30, 26, Y)
    + T("8", y=68, z=20)
    + L("M60 36v8"),
    "blocks": "".join(
        R(24 + x * 19, 18 + y * 19, 17, 17, [Y, W, "#d8483b"][(x // 2 + y) % 3])
        for x in range(4)
        for y in range(3)
    ),
    "snake": L("M20 70h35V45h25V25", Y) + O(98, 62, 7, "#d8483b"),
    "nuts": L("M40 10v70M80 10v70")
    + "".join(
        R(x, y, 28, 13, f)
        for x, y, f in [
            (26, 62, Y),
            (26, 47, "#d8483b"),
            (66, 62, "#2f9e44"),
            (66, 47, Y),
        ]
    ),
    "csort": "".join(
        L(f"M{x} 15v55q10 14 20 0V15") + R(x + 3, 45, 14, 28, f)
        for x, f in [(22, Y), (50, "#d8483b"), (78, "#2f9e44")]
    ),
    "escape": L("M15 15h90v60H45M15 15v60M35 35h50v20") + O(27, 62, 7, Y),
    "ballrun": R(10, 28, 60, 9, W) + R(92, 28, 18, 9, W) + O(82, 62, 12, Y),
    "ttt": L("M48 15v60M72 15v60M25 35h70M25 55h70")
    + L("M29 19l12 11M41 19l-12 11", Y)
    + O(60, 45, 6, Y),
    "tower": "".join(
        R(30 + k * 4, 72 - k * 14, 60 - k * 8, 12, [Y, W][k % 2]) for k in range(5)
    ),
}


def thumb(i, colour):
    for e in ("png", "jpg", "webp", "svg"):
        f = src / "thumbs" / f"{i}.{e}"
        if f.exists():
            shutil.copy(f, out / "thumbs" / f.name)
            return f"thumbs/{f.name}"
    (out / "thumbs" / f"{i}.svg").write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90"><rect width="120" height="90" fill="{colour}"/>{ART.get(i,"")}</svg>',
        encoding="utf-8",
    )
    return f"thumbs/{i}.svg"


def card(g):
    c = CATS[g[3]]
    return f'<div class="card" data-id="{g[0]}" data-added="{NEW.get(g[0],"")}"><a href="games/{g[1]}.html"><img loading="lazy" alt="" src="{thumb(g[0],c[2])}"><b>{g[2]}</b><span>{c[0]}</span></a><button class="fav" aria-label="Favourite {g[2]}">☆</button></div>'


def listing(path, title, h1, desc, games, active):
    chips = "".join(
        f'<a class="chip {"on" if k==active else ""}" href="{k}.html">{v}</a>'
        for k, v in [("index", "All")] + [(k, v[0]) for k, v in CATS.items()]
    )
    body = f"""<h1>{h1}</h1><p>{desc}</p><input type="search" id="q" placeholder="Search games" aria-label="Search games"><nav class="chips">{chips}</nav>{'<p><small id="arrange">Press and hold a game to move it.</small></p>' if active=="index" else ""}{TOP}<div class="grid">{''.join(map(card,games))}</div><p id="none" hidden>No game found. Try another word.</p>{BOTTOM}
<script src="list.js"></script>"""
    write(path, title, desc, body)


listing(
    "index.html",
    f"{NAME}: free brain, physics and archery games",
    "Free online games",
    "Play free archery, physics, memory and reasoning games in your browser.",
    GAMES,
    "index",
)
for k, v in CATS.items():
    listing(
        k + ".html",
        f"{v[0]} games online, free | {NAME}",
        f"{v[0]} games",
        v[3],
        [g for g in GAMES if g[3] == k],
        k,
    )
for g in GAMES:
    if not g[1]:
        continue
    i, slug, name, cat, desc, how, tip = g
    js = (
        (src / f"{i}.js").read_text(encoding="utf-8")
        if i not in ("nuts", "csort")
        else f"const SORT='{i}';\n" + (src / "sort.js").read_text(encoding="utf-8")
    )
    body = f'<div id="app"></div>{GAMEAD}<section class="text"><h2>How to play</h2><p>{how}</p><h2>Tip</h2><p>{tip}</p><p><a href="../{cat}.html">More {CATS[cat][0].lower()} games</a></p></section>{BOTTOM}<script src="../shell.js"></script><script>\n{js}</script>'
    write(
        f"games/{slug}.html",
        f"{name}: free online game | {NAME}",
        desc,
        body,
        "../",
        "play",
    )
(out / "analytics.js").write_text(
    f"window.HINT_AD={str(on('AD_HINT')).lower()};\nconst GA_ID={json.dumps(GA)};\n"
    + (src / "analytics.js").read_text()
)
for f in ["style.css", "shell.js", "list.js"]:
    shutil.copy(src / f, out / f)
if SITE and INDEX:
    (out / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
        + "".join(f"<url><loc>{u}</loc></url>" for u in urls)
        + "</urlset>"
    )
(out / "robots.txt").write_text(
    "User-agent: *\nAllow: /\n"
    + (f"Sitemap: {SITE}/sitemap.xml\n" if SITE and INDEX else "")
)

(out / "favicon.svg").write_text(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#201a4d"/><path d="M11 8l14 8-14 8z" fill="#ffcb3d"/></svg>'
)
(out / "404.html").write_text(
    f'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found | {NAME}</title><h1>Page not found</h1><p><a href="/">See all games</a></p>'
)
