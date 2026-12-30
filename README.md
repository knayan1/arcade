# Tap Trove Games

A collection of small browser games that works on phones and desktops. It is a static site: a Python script builds plain HTML, CSS and JavaScript. No database, server code or packages are needed.

## Features
- 18 games, most with Basic and Challenge modes
- Search and category pages
- Favourites, press-and-hold reordering and best scores (saved in each visitor's browser)
- Switches for games, ad spaces, Google Analytics and search indexing

## Quick start

You need [Git](https://git-scm.com) and [Python 3.10+](https://python.org) (on Windows, tick "Add to PATH").

```bash
git clone https://github.com/YOUR_NAME/arcade.git
cd arcade
cp .env.example .env        # Windows: copy .env.example .env
python src/build.py         # macOS/Linux may need: python3
```

Open `site/index.html` in your browser. Rebuild after every change.

### Or use Docker
With [Docker Desktop](https://www.docker.com/products/docker-desktop/) running:

```bash
docker compose up --build
```

Open http://localhost:8080. Press Ctrl+C to stop.

## Settings

Edit `.env`, then rebuild. All settings are optional.

| Key | Default | What it does |
|---|---|---|
| `SITE_NAME` | Tap Trove Games | Name shown on every page |
| `SITE_URL` | empty | Full address, such as `https://example.com`. Used for canonical links and the sitemap |
| `ALLOW_INDEX` | false | `false` asks search engines not to list the site. Set `true` at launch |
| `GA_ID` | empty | Google Analytics Measurement ID (`G-...`) |
| `AD_TOP`, `AD_BOTTOM` | false | Ad boxes above and below content |
| `AD_LEFT`, `AD_RIGHT` | false | Side ad boxes on wide screens |
| `AD_GAME` | false | Ad box on game pages |
| `AD_HINT` | false | Shows a "watch ad" step before a hint |
| `GAME_<ID>` | true | `false` removes that game, for example `GAME_SAND=false` |

The ad settings show **placeholders only**. To earn, add your ad network's code in `src/build.py` (the `ad` function) and `src/shell.js` (the hint button).

## Games

| Game | ID |
|---|---|
| Wind Archer | `archery` |
| Cannon Lab | `cannon` |
| Memory Grid | `memory` |
| Number Detective | `series` |
| Sand Fall | `sand` |
| Fruit Slicer | `slicer` |
| Fruit Merge | `merge` |
| Sudoku | `sudoku` |
| 2048 | `g2048` |
| Number Merge | `nmerge` |
| Color Blocks | `blocks` |
| Snake | `snake` |
| Nuts and Bolts | `nuts` |
| Color Sort | `csort` |
| Escape | `escape` |
| Ball Run | `ballrun` |
| Tower Stack | `tower` |
| Tic Tac Toe | `ttt` |

In `.env`, write the ID in capitals: `GAME_G2048`, `GAME_TTT`.

## Deploy on Cloudflare Pages (free)

1. Push the code to your GitHub repository.
2. In Cloudflare, open **Workers & Pages**, choose the legacy **Pages** option and connect the repository.
3. Use these settings:
   - **Framework preset:** None
   - **Build command:** `python3 src/build.py`
   - **Build output directory:** `site`
4. Add environment variables such as `SITE_NAME`, `SITE_URL`, `ALLOW_INDEX` and `GA_ID` (see Settings). `.env` is not uploaded to Git.
5. Deploy. Every `git push` redeploys. After changing a variable, redeploy.

**Quick preview without Git:** build, then drag the `site` folder to https://www.cloudflare.com/drop/.

**Netlify** also works: build command `python3 src/build.py`, publish folder `site`.

## Google Analytics
1. At https://analytics.google.com, create a property and a **Web** data stream.
2. Put the `G-...` ID in `GA_ID` and rebuild or redeploy.
3. Visit the site and check the **Realtime** report.

Add a privacy policy, and cookie consent where the law requires it.

## Project layout

```
src/build.py     page templates, game list, built-in thumbnails
src/shell.js     shared game screen: levels, scores, hints, swipes
src/list.js      search, favourites, reordering
src/style.css    styles
src/<id>.js      one script per game (nuts and csort share sort.js)
src/thumbs/      your own thumbnails
site/            build output (do not edit or commit)
```

## Custom thumbnail
Save a 4:3 image as `src/thumbs/<id>.png` (or `jpg`, `webp`, `svg`), then rebuild.

## Add a game

1. Create `src/mygame.js`:

```js
board.innerHTML = '<button id="tap">Tap me</button>';
let taps = 0;
G.setup('mygame', 'My Game', 'Tap ten times.', level => { taps = 0; });
tap.onclick = () => {
  if (!G.playing) return;          // Start not pressed yet
  G.score(++taps);                 // saves the best score
  if (taps >= 10) G.end(true, 'You win!');
};
G.hint = () => 'Tap faster.';
```

2. In `src/build.py`, add this **above** the line starting `# Set GAME_`:

```python
NEW['mygame'] = '2027-01-01'   # optional: "NEW" tag for 30 days from this date
GAMES.append(('mygame', 'my-game', 'My Game', 'puzzle-games',
              'Short description for search engines.',
              'How to play.', 'A tip.'))
```

The values are: ID, page address, name, category, description, instructions, tip. Categories are `archery-games`, `physics-games`, `brain-games`, `reasoning-games` and `puzzle-games`.

3. Add `GAME_MYGAME=true` to `.env.example` and rebuild.

## What to commit
Commit everything except `.env`, `site/`, caches and zip files; `.gitignore` already excludes them. Never put passwords or secret keys in the repository.

```bash
git add .
git commit -m "Describe your change"
git push
```

## Troubleshooting
| Problem | Fix |
|---|---|
| `python` not found | Try `python3` or `py`, or reinstall with "Add to PATH" |
| Changes not visible | Rebuild, then hard refresh (Ctrl+Shift+R) |
| Port 8080 in use | Change `"8080:80"` in `docker-compose.yml` |
| Site not on Google | Set `ALLOW_INDEX=true` and `SITE_URL`, then submit `sitemap.xml` in Search Console |
| Game missing | Check its `GAME_<ID>` setting |

## License
Released under the [MIT License](LICENSE).