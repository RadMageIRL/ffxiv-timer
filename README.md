# FFXIV Timer v0.13.0

Eorzea Time, weather forecasts, weather transitions, resets, timed gathering nodes, market board
prices and crafting costs for FINAL FANTASY XIV. No account and nothing to install. Your settings stay in your browser;
the page asks for nothing beyond itself until you open Latest news or Market & Crafting.

![FFXIV Timer v0.13.0 at ET 12:05 on the 17th Sun of the 4th Umbral Moon: Streamer Mode in the header, rain in Middle La Noscea, snow in Urqopacha and blizzards in Eureka Pagos, with the next weather changes and sunset in the Upcoming timeline](screenshots/ffxiv-timer.png)

The build is made to be served at two addresses, with the first as the canonical one:

- https://radmagelabs.com/ffxiv/
- https://radmageirl.github.io/ffxiv-timer/

## What it does

The page has two modes, switched with the buttons at the top: **Timers & Weather** (everything
below up to Latest news) and **Market & Crafting** (market board prices and crafting costs).

- **Eorzea clock.** ET time, the Eorzean date (sun and moon), local time, day or night, and
  countdowns to the next bell, the next weather change and the next sunrise or sunset.
- **Weather now.** Current weather in every supported zone, how long it lasts, and the next
  three changes. Search by zone, region or current weather; filter by region; star zones.
- **Upcoming.** One timeline of weather changes in starred zones plus sunrise and sunset, and of
  starred nodes and starred resets.
- **Resets.** The daily reset, the Mini Cactpot, Grand Company missions, leve allowances, the
  weekly reset, your data center's Jumbo Cactpot drawing and the housing lottery's current
  period, each in your time zone (named on the page) with its UTC time beside it, since guides
  give reset times in UTC and the Lodestone in Pacific time. Times that only community sources
  give are marked "time unverified". Starred resets show in Upcoming and can remind you when they
  happen or up to 30 minutes before, while the page is open.
- **Add to calendar.** Calendar buttons in Upcoming, Resets, Timed gathering and Weather
  transitions make a calendar file (.ics) of the times you choose, with an optional alarm. The
  calendar tool loads from this site the first time you use it; the page writes the file itself
  and sends nothing. Each entry is a UTC start, so a calendar shows it in its own time zone;
  something already under way starts when the file is made, and a file holds at most 500
  entries.
- **Forecast.** Any supported zone's weather odds and its next 12 to 72 weather periods, each with
  the weather before it.
- **Weather transitions.** Find when a zone changes from one weather to another ("Fog, then Heat
  Waves"), optionally only at 00:00, 08:00 or 16:00 ET, up to 30 days ahead. The search is in
  the address, so a link shares it and a reload or bookmark keeps it.

- **Timed gathering.** Every timed unspoiled and legendary node from A Realm Reborn through
  Dawntrail (189), with its items (level, stars, collectable), job and level, zone, area and map
  coordinates, folklore tome and spawn times. The list shows the nodes up now, ending soonest
  first, then the ones appearing within the next 15 minutes, 30 minutes or hour of real time
  (the default), soonest first; All drops the time limit. Filter by job, kind, expansion, level range, up now or starred, or set your
  Miner and Botanist levels and hide nodes above them; search matches items, places, tomes and
  expansions. Filters are remembered. Starred nodes show in Upcoming (marked "Up now" while they
  are up) and can remind you when they appear or a few minutes before. Reminders only work while
  the page is open in a tab, and system notifications also need your browser's permission
  (without it, reminders show on the page only).

- **Latest news.** A bar at the top, closed until you open it, with the five newest Topics and
  the five newest Notices and maintenance headlines from the official Lodestone. Every link goes
  to the Lodestone. Opening it asks radmagelabs.com, which passes the Lodestone's news feeds
  through; at the GitHub Pages address the bar links to the Lodestone instead. Headlines are
  refreshed every 15 minutes while the bar is open, and the bar remembers whether you left it
  open. If a refresh fails, the last headlines stay up and it tries again shortly. A headline the
  Lodestone files under Maintenance is flagged on the bar for 7 days, even while it is closed,
  from the headlines this browser already has; the flag asks for nothing.

- **Market & Crafting.** Market board prices from [Universalis](https://universalis.app) for a
  data center, a world or a region. The first visit asks which data center to show (prefilled
  from the one chosen in Resets) and saves nothing until you choose. The home has Market Watch
  (commonly traded items in groups, priced in one request), your favorites and the market board's
  categories. Search covers all 16,845 items that can be sold on the market board and shows each
  one's lowest NQ and HQ listing with its world, units sold a day, and its listing age: how long
  ago Universalis last received the market board of the world with the lowest listing shown (for a
  data center or a region, not the newest upload anywhere in it). Sorts and filters say what they
  cover. An item's details give the data's age first, then NQ and HQ apart, current listings
  apart from completed sales, and the market tax per city for a world. Ages under 6 hours read as
  current, under 3 days as recent, and older ones are marked old with their date. When the price
  service is busy or failing, the last prices stay on screen with their ages and nothing is
  estimated. Each item has its own address (`#market/item/<id>`). The page asks radmagelabs.com
  for prices and radmagelabs.com asks Universalis, so your browser never contacts Universalis; at
  the GitHub Pages address Market & Crafting links to the same view at radmagelabs.com instead.
- **Crafting.** The second part of Market & Crafting (`#market/craft`). Search the 9,490 market
  items that the game's 9,644 recipes make (patch 7.58), choose a recipe where several make the
  item, set a quantity, and see the whole tree down to the raw materials, with Buy or Craft at
  every step. The demand from every branch is added up before rounding to whole crafts, and what
  a craft makes beyond the need is listed as left over. Plans side by side: the item bought
  finished, crafted with every direct material bought, crafted at every step, the cheapest plan
  (every buy-or-craft combination is tried) and your own, each with what you pay and what the
  materials are worth. Materials are priced at their lowest listing (the cheaper of NQ and HQ, or
  HQ only if you choose), plus a purchase tax you set (0% unless you change it). What one sells
  for comes from its lowest listing and its 4-day average sale on the quality you sell as, with
  units sold a day and the estimated profit and margin against both. A shopping list adds up
  what to buy, with Have marks for what you already have or will gather and Copy. Materials from
  a supported timed node show when it is next up, with a link to Timed gathering. Crafting Watch
  ranks the 132 items made by level 100 recipes of 4 stars and by expert recipes; thinner data
  (few sales, old prices, one reference) is listed apart and anything unpriced is left out. Each
  recipe has its own address (`#market/craft/<id>`), and an item's details in Prices link to it.
  A recipe asks for its whole tree's prices in one request and Crafting Watch in three fixed
  ones, the same for every visitor; changing a quantity, step or assumption asks for nothing.
  What is saved: HQ or NQ, how materials are priced and the purchase tax, once you change them.
  Have marks, quantities and choices last only while the page is open.
- **Light and dark.** The moon and sun button switches to a light theme and back. Dark is the
  default, and the choice is saved only once you make it.
- **Share.** A link to radmagelabs.com/ffxiv/ with what the page shows now (the part of the
  address after `#`), through your device's share sheet where there is one, otherwise copied.
  Nothing else goes with it.

Zones without a verified weather table are named as not supported. They never get a guess.

## Streamer Mode

Overlays for OBS, or any other program with a browser source: Eorzea Time, sunrise and sunset, the
next weather period, every reset, the Jumbo Cactpot drawings, the housing lottery, any timed
gathering node or a list of them, and the weather of any supported zone. Open **Streamer Mode** at
the top of the page (on a phone, at the bottom), pick timers and a look, watch the live preview,
and copy the address. Everything is in that address. There is no account and nothing to install,
nothing is saved, and every browser source can have its own.

![Streamer Mode open over the page: Eorzea Time, the next weather period and the next gathering nodes picked and in order, the layout, background and text size under the live preview of the overlay, the recommended source size, the overlay address, and the Copy OBS URL button](screenshots/streamer-mode.png)

### Add it to OBS

1. In Streamer Mode, press **Copy OBS URL**, and note the recommended width and height shown under
   the preview.
2. In OBS, under **Sources**, choose **+** and then **Browser**.
3. Paste the address into **URL**, and enter the **Width** and **Height**.
4. Leave **Custom CSS** as OBS fills it in, and confirm.
5. For another set of timers, add another browser source with its own address.

The overlay is transparent unless you choose a background, updates by itself, and keeps counting
if the connection drops. It starts again correctly when OBS does, and it works with "Shutdown
source when not visible" and "Refresh browser source when scene becomes active" on or off.

### Examples

- Eorzea Time and the next nodes to appear:  
  <https://radmagelabs.com/ffxiv/overlay.html?v=1&events=eorzea-clock,next-nodes>
- The botanist nodes that are up, then the next ones, five in all, on a dark background:  
  <https://radmagelabs.com/ffxiv/overlay.html?v=1&events=all-botanist&bg=semi&rows=5>
- Both resets and the weather in Middle La Noscea as a thin strip:  
  <https://radmagelabs.com/ffxiv/overlay.html?v=1&events=daily-reset,weekly-reset,weather-middle-la-noscea&layout=compact>

### The address

The dialog writes it for you. By hand, anything left out has its default, a value that isn't
allowed falls back to it, and unknown timers are left out. Version 1 addresses keep working: timer
ids are never renamed and these defaults never change.

| Setting | Values | Default | What it does |
| --- | --- | --- | --- |
| `v` | `1` | `1` | Version of the address format |
| `events` | timer ids with commas between them, up to 24 | a few to start with | Which timers, in this order |
| `layout` | `vertical`, `horizontal`, `compact` | `vertical` | How the timers are arranged |
| `bg` | `transparent`, `semi`, `solid` | `transparent` | Background behind the timers |
| `bgcolor` | 3 or 6 hex digits, without # | `0b0d12` | Background color for semi and solid |
| `opacity` | 0 to 100 | `60` | How solid the semi background is, in percent |
| `font` | 10 to 72 | `20` | Text size in pixels |
| `color` | 3 or 6 hex digits, without # | `ffffff` | Text color |
| `accent` | 3 or 6 hex digits, without # | the tracker's | Color of running timers, icons and the heading |
| `gap` | 0 to 60 | `8` | Space between timers in pixels |
| `pad` | 0 to 60 | `8` | Space around the timers in pixels |
| `labels` | `1`, `0` | `1` | Timer names |
| `details` | `1`, `0` | `1` | The second line: the place, the weather and the like |
| `icons` | `1`, `0` | `1` | Icons |
| `heading` | `1`, `0` | `0` | The tracker's name on top |
| `fx` | `shadow`, `outline`, `none` | `shadow` | Shadow or outline that keeps text readable over a game |
| `rows` | 1 to 10 | `3` | How many entries each list shows |
| `brand` | `1`, `0` | `1` | The small radmagelabs.com line |

The timers, by id:

- **Eorzea:** `eorzea-clock`, `day-night`, `weather-change`
- **Resets:** `daily-reset`, `weekly-reset`, `mini-cactpot`, `grand-company`, `leves`,
  `jumbo-cactpot-` and the data center, such as `jumbo-cactpot-aether`
- **Housing:** `housing-lottery`, `housing-entry`, `housing-results`
- **Gathering:** `all-nodes`, `all-unspoiled`, `all-legendary`, `all-miner`, `all-botanist`,
  `next-nodes`, and `node-` and a number for one node
- **Weather:** `weather-` and the zone, such as `weather-middle-la-noscea`

To find an id, tick the timer in the dialog and look at the address.

### Good to know

- A reset the page marks "time unverified" says Unverified in an overlay too.
- Like the page, an overlay goes by the clock of the computer it runs on.
- Stars, reminders, the weather transition search, market prices and crafting stay on the page.
  There are no fishing timers, because the page has none.
- A small radmagelabs.com line is shown by default. Turn off **Show RadMage Labs branding**
  (`brand=0`) and it is gone, with no space left in its place.
- An overlay stores nothing and contacts only the site it came from: it loads its files, then asks
  for its own address every six hours to see whether there is a newer version. It is kept out of
  search results.

## What a crafting estimate leaves out

- A profit is an estimate, never a promise. Market listings are offers, not completed sales, and
  buying many may take more than the cheapest listing holds. The 4-day average sale price is of
  sales that already happened.
- An HQ estimate assumes you reach HQ, which depends on your stats, gear and crafting actions.
- Materials you gather or already own still count at their market value: using one means not
  selling it. Have marks take them out of what you pay, not out of what the materials are worth.
- NPC vendor prices come from the game's data and are not verified, so they are shown but never
  used in a total or a choice. Costs in currencies other than gil (tomestones, scrips, seals) are
  not counted.
- When you choose a world, Crafting Watch uses that world's data center's prices (it ranks data
  centers and regions, so it stays within a fixed number of requests); a recipe uses the world's
  own prices.
- No seller fee is taken off a sale. Universalis describes the market tax as paid by the buyer;
  that has not been checked in the game.

## How the forecast works

Weather in FFXIV is not random per player. Every eight bells (00:00, 08:00 and 16:00 ET, every
23 minutes 20 seconds of real time) the game turns the time into a number from 0 to 99 and walks
the zone's weather table, adding up percentages until the total passes that number. FFXIV Timer
does the same arithmetic (unsigned 32-bit, as the game does) on the same tables, so a forecast is
the weather the game will pick.

```
unix      = floor(real milliseconds / 1000)
bell      = floor(unix / 175)                 one bell = 175 real seconds
increment = (bell + 8 - bell % 8) % 24        00:00 -> 8, 08:00 -> 16, 16:00 -> 0
base      = floor(unix / 4200) * 100 + increment     (one sun = 4200 real seconds)
step1     = (base << 11) ^ base
step2     = (step1 >>> 8) ^ step1
roll      = step2 % 100
```

Eorzea Time runs 144/7 times faster than real time and reads 00:00 on the 1st Sun of the 1st
Astral Moon at the Unix epoch, the same zero the weather calculation uses. The game shows only the
time; the date here counts suns (days) and moons (32 suns each) from that zero.

## Where the data comes from

Weather tables, gathering nodes, market items and recipes are generated from the game's own data
tables for patch 7.58 (TerritoryType, WeatherRate, Weather, PlaceName, ExVersion, GatheringPoint,
GatheringPointBase, GatheringItem, GatheringRarePopTimeTable, Item, ItemSearchCategory, Recipe,
RecipeLevelTable, SecretRecipeBook, the gil shop tables and related tables), read from a
pinned commit of [xivapi/ffxiv-datamining](https://github.com/xivapi/ffxiv-datamining) with every
file's SHA-256 checked. `NOTICE` lists every source. All calculations are deterministic: the same
moment always gives the same answer, in every time zone.

## How it is checked

### Against reference data (done)

- Every supported weather table and gathering node is compared with a second, independent
  extraction of the game data from [XIVAPI](https://v2.xivapi.com).
- The weather roll was compared with two independent implementations,
  [ffxivweather](https://github.com/karashiiro/ffxivweather-py) and
  [eorzea-weather](https://github.com/flowercartelet/eorzea-weather), on 71,002 timestamps from
  2013 to 2045 with no differences. A sample of their results is kept as fixed test vectors.
- Every gathering node is compared with the node tables players keep on the
  [FFXIV wiki](https://ffxiv.consolegameswiki.com) (zone, spawn times, coordinates, item level and
  stars, folklore tome), read at pinned revisions. The game stores spawn lengths as hours and
  minutes (160 is two hours, 300 is three), which matches the wiki.
- The unit tests also check the roll against a BigInt version of the same arithmetic (including
  dates past the 32-bit wrap), the clock against the known real-time lengths of a bell, sun, moon
  and year, and the transition finder and node windows against brute-force searches.
- Reset times are checked against the words of their sources through the time zone database:
  every Jumbo Cactpot drawing from 2026 to 2028 must read in Pacific time exactly as the
  Lodestone's Cactpot guide gives it, in standard and in daylight time; the Mini Cactpot likewise;
  the weekly reset must be the patch 7.5 notes' Tuesday 1:00 a.m. PDT, 8:00 GMT and 18:00 AEST.
  The housing lottery's cycle was compared with PaissaDB's current lottery period.
- Calendar files are read back by a strict reader in the tests, in five time zones, and sample
  files were read with two independent iCalendar libraries (ical.js and Python icalendar) with no
  differences.
- The market's item list is the game's own (every item with a market board category), and
  Universalis lists the same 16,845 items for 7.58. The price client and the page are tested
  against Universalis answers captured once, and against a fake Universalis that answers slowly,
  wrongly, with 429 and 503, or not at all. Before release the page was also run against live
  Universalis answers through an isolated copy of the radmagelabs.com price function.
- The recipe catalog is checked against a sample of 87 recipes read from XIVAPI (ingredients,
  amounts, yields, jobs, levels and flags), and the build must reproduce it byte for byte from the
  pinned tables. The tests check every craftable item's tree, rounding and shared intermediates
  against hand-worked cases, and the cheapest plan against a brute-force search on real recipe
  trees. Before release, a second calculator written apart from the page's code, reading the raw
  game tables, agreed with every recipe, every tree and over 11,000 random price cases, and with
  the page's figures on live prices.

### In the game and in calendar apps (not done yet)

Nobody has yet compared these forecasts and node times with what the game itself shows (a
Skywatcher NPC, the weather on the minimap, a node appearing). Until that happens they are
computed from the game's data, not observed. The reset times marked "time unverified" have not
been checked in the game either, nor have NPC vendor prices or whether a seller pays a fee on a
market sale. Calendar files have not yet been imported into Google Calendar,
Outlook or Apple Calendar. Differences are welcome as
[issues](https://github.com/RadMageIRL/ffxiv-timer/issues).

## Run it locally

Open `index.html` in a browser. That is the whole app; there is no build step for development.

To see it the way each host serves it, run `node tools/serve.mjs` (Node 22 or later) and open:

- http://127.0.0.1:8017/dev/ (the source tree)
- http://127.0.0.1:8017/ffxiv-timer/ (the GitHub Pages build)
- http://127.0.0.1:8017/ffxiv/ (the same build as radmagelabs.com serves it)

Under `/ffxiv/` and `/dev/` the local server fetches the Lodestone news feeds the way the
radmagelabs.com rewrites do; under `/ffxiv-timer/` they are missing, as on GitHub Pages. Market
prices come from the radmagelabs.com price function, which the local server does not run; the
browser tests use a fake Universalis instead (`tests/lib/fake-universalis.mjs`).

## Tests

```
node tests/run.mjs            # unit tests: clock, weather, transitions, resets, calendar files, data,
                              # build, the market's search and price client, the price function,
                              # the recipe catalog and crafting costs, Streamer Mode
node tests/smoke.mjs          # browser and base-path tests in headless Chrome (CHROME_PATH if needed)
node tests/smoke-market.mjs   # Market & Crafting's Prices in headless Chrome, against a fake Universalis
node tests/smoke-crafting.mjs # Crafting in headless Chrome, against the same fake Universalis
node tools/screenshot.mjs     # retake screenshots/ffxiv-timer.png at a fixed moment
```

Neither installs anything. The browser tests serve the built site under `/ffxiv-timer/`, through
an imitation of the radmagelabs.com proxy under `/ffxiv/` (with saved copies of the Lodestone news
feeds), and from the source tree and `file://`, and fail on any request outside the base path.

## Weather data

```
node tools/build-weather.mjs           # regenerate js/weather-data.js (downloads into tools/.cache)
node tools/build-weather.mjs --check   # fail if js/weather-data.js is out of date
node tools/verify-weather.mjs          # compare every supported zone with XIVAPI
node tools/build-gathering.mjs         # regenerate js/gathering-data.js (and --check)
node tools/verify-gathering.mjs        # compare every node with XIVAPI and the wiki
node tools/build-market.mjs            # regenerate js/market-items.js and the price function's allow list (and --check)
node tools/build-recipes.mjs           # regenerate js/recipes.js and data/recipes.lock.json (and --check)
node tools/verify-recipes.mjs          # compare the sampled recipes with XIVAPI
```

Supported zones are listed in `data/supported-zones.json` by their game territory id. To add one:
add its id, rebuild, run `verify-weather.mjs --write-fixture`, and run the tests. Gathering nodes
work the same way from `data/supported-nodes.json` (game GatheringPointBase ids) with
`verify-gathering.mjs --write-fixtures`. A new game patch
means a new pinned commit and new hashes in `tools/lib/gamedata.mjs`.

## Hosting

Every path inside the site is relative and all view state lives in the address after `#`, so the
same files work under any base path and a reload never asks the server for a path that does not
exist. `tools/build.mjs` makes a copy for a hosting target in `deploy/targets.json` and adds only
what must be absolute: the canonical URL, a 404 page that sends visitors back to the app under the
base path they came in on, and version stamps on every file. It also leaves the comments out of
the stylesheets it copies (they stay in the source), so visitors download less.

- `pages` is the deployed build. GitHub Pages serves it at `/ffxiv-timer/`, and radmagelabs.com
  proxies `/ffxiv/` to the same files.
- `labs` is a standalone copy laid out for a host that serves the files under `/ffxiv/` itself.

`.github/workflows/pages.yml` tests, builds and deploys the `pages` target on every push to
`main`; a commit that fails the tests is not deployed.

Latest news reads `news/topics.xml` and `news/news.xml` next to the page. The Lodestone's feeds
(https://na.finalfantasyxiv.com/lodestone/news/topics.xml and `news.xml`) do not allow
cross-origin reads, so radmagelabs.com rewrites those two paths under `/ffxiv/` to them. GitHub
Pages cannot, so at `/ffxiv-timer/` the bar links to the Lodestone instead.

Market prices are read from `prices/` next to the page. On radmagelabs.com that path is a small
function, kept in this repository under `radmagelabs/` and copied into the radmagelabs.com
project at release: it checks each path against the items, places and worlds the page can ask
for, asks Universalis with fixed headers and nothing from the visitor, keeps only the price
fields (no player, retainer or listing names or ids), and lets Vercel's CDN keep good answers
for 2 to 5 minutes (tax rates for an hour). `radmagelabs/vercel.prices.json` holds its rewrite and the page's
Content-Security-Policy, which radmagelabs.com sends with the page: it runs only the page's own
scripts and connects only to its own site. GitHub Pages runs no function, so there Market &
Crafting is a link to radmagelabs.com.

Settings and starred zones are saved in the browser under keys starting with `ffxiv-timer:`. Each
address is its own browser origin, so the two addresses keep separate settings.

## Project layout

```
index.html              the page
css/style.css
js/eorzea.js            Eorzea Time math (no time zone, shared with the tests)
js/weather.js           weather roll, forecasts, transition search
js/weather-data.js      generated weather tables
js/gathering.js         gathering node windows
js/gathering-data.js    generated gathering nodes
js/format.js            countdown text and URL keys
js/store.js             saved settings
js/icons.js             weather icons
js/news.js              Lodestone headlines: feed parsing and link checks
js/resets.js            daily and weekly resets
js/streamer-source.js   Streamer Mode: its timers, answered by the files above
js/streamer-core.js     Streamer Mode: the address format and the overlay's drawing
js/streamer-dialog.js   Streamer Mode: the dialog (loaded on first use)
js/overlay.js           starts overlay.html
overlay.html            the page an overlay address opens, with css/overlay.css
js/ics.js               calendar files (loaded on first use)
js/app.js               the page logic
js/router.js            the address after # for both modes (loaded with the market)
js/market-items.js      generated market item list (loaded with the market)
js/market-catalog.js    item search
js/prices.js            the price client: pacing, retries, waits
js/market.js            Market & Crafting: Prices, the tabs and Crafting's loader
css/market.css          Market & Crafting styles (loaded with the market)
js/recipes.js           generated recipe catalog (loaded when Crafting first opens)
js/craft-calc.js        crafting quantities and costs, no page and no network
js/crafting.js          Crafting
css/crafting.css        Crafting styles (loaded when Crafting first opens)
radmagelabs/            the radmagelabs.com price function and its rules
data/                   which zones and nodes are supported, and the market and recipe lock files
deploy/targets.json     hosting targets and base paths
tools/                  data generator, data check, build, local server, screenshot
screenshots/            the README screenshot
tests/                  unit tests, browser tests, fixtures
```

## License and credits

The code is MIT licensed (see `LICENSE`). `NOTICE` lists what the license does not cover.

FINAL FANTASY XIV &copy; SQUARE ENIX. Zone, weather and item names and weather percentages come from
the game and are used under the FINAL FANTASY XIV Materials Usage Policy. Market prices come from
[Universalis](https://universalis.app), which collects them from players' market board visits. FFXIV Timer is a free fan
tool and is not affiliated with or endorsed by Square Enix. The icons are original; no game images
are used.
