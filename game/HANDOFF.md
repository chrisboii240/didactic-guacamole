# Hellbound: Nightfall Run · Handoff

Chrisboii's browser 3D shooter. It's built on the look of the Blender renders (the kid in the white tank top, the gas station explosion, the angular truck and the black muscle car), with a scary city and horror setting.

- **Play online:** https://claude.ai/artifact/TrGTvj4j2CnyyA6ASSonEz
- **Source:** GitHub `chrisboii240/didactic-guacamole`, branch `claude/blender-adventure-game-phbwva`, folder `game/`

---

## 1. Play it on your computer (offline)

The game is a web page, so it needs a tiny local web server. Opening the file straight from disk won't work, because browsers block modules on `file://`.

| Computer | What to do |
|---|---|
| **Mac** | Double-click `start-mac.command`. The first time, macOS may say it's from an unidentified developer: right-click it → **Open** → **Open**. If macOS asks to install command line tools for `python3`, click Install, then run it again. |
| **Windows** | Double-click `start-windows.bat`. It uses Python (`py`/`python`) or Node.js (`npx serve`). If neither is installed, get Python from python.org (tick **Add to PATH**). |
| **Linux** | `./start-linux.sh` |
| **Anything else** | Open a terminal in this folder and run `python3 -m http.server 8080`, then go to http://localhost:8080/play.html |

Close the terminal window to stop the server. Use a recent Chrome, Edge, Firefox or Safari. A real graphics card makes **Quality: High** smooth. Use **Low** on phones and on the Raspberry Pi handheld.

**`play.html` vs `index.html`:** `index.html` is the master file and loads Three.js from the internet (it's the version published as the online artifact). `play.html` is generated from it and loads Three.js from `vendor/`, so it works with no internet. After editing `index.html`, rebuild the offline copy:

```
node tools/build-local.mjs
```

---

## 2. What's in the folder

```
game/
  index.html            the whole game (HTML + CSS + JavaScript, one file)
  play.html             offline build of index.html (generated, don't edit by hand)
  vendor/three/         Three.js 0.160.0 + the add-ons the game uses (MIT license)
  src/combat.mjs        Blackout Station guns module (from the handoff, unchanged)
  src/survival.mjs      Blackout Station waves / economy module (unchanged)
  tests/blackout.test.mjs   acceptance tests (also checks index.html embeds src/ exactly)
  tools/build-local.mjs     rebuilds play.html
  start-mac.command / start-windows.bat / start-linux.sh   one-click launchers
  README.md             feature list by update
  HANDOFF.md            this file
```

Run the tests (needs Node.js 18+): `node --test tests/blackout.test.mjs`. All 7 should pass.

---

## 3. Map of `index.html`

Everything is in one `<script type="module">`. Sections are marked with banner comments, so search for the name in quotes.

| Section (search for) | What it does |
|---|---|
| `renderer / scene` | WebGL renderer, post-processing (MSAA, bloom, output, color-grade pass) |
| `procedural texture pack` | Every texture is drawn in code (brick, facade, asphalt, concrete, metal, rock, wood, siding, shingle, fence, racks) plus generated normal maps |
| `monster builders` | Hound, Crawler, Eye Stalker, Charred Bear, Watcher, Specimen Zero, Abomination, all built from shapes in code |
| `hero (matches the render…)` | Geared-up hero, five launchers, jetpack |
| `audio` + `REAL-WORLD DETAIL PASS` | Gunshots, explosions, footsteps per surface, reverb, volume |
| `levels` | The 4 maps (`LEVELS` array): layout, fog/sky, spawns |
| `REALISTIC CITY` | 3D building generator, street furniture, physical sky |
| `REAL-WORLD DETAIL PASS` | Detailed cars, houses, road wear, gas station, shader flames, lamp pools, look-behind |
| `enemies` / `enemies update` | Stats (`ETYPES`), spawning, size variants, AI, attacks |
| `CAMPAIGN 2.0` | Treasure chests and force fields, objectives agent, stronghold pad + 100 swarm, flashlight battery and chargers, golden caches, monster behaviors and voices, set dressing, debris, jetpack FX, weapon wheel, home-screen tabs |
| `PARKOUR` | Wall-run, wall-climb, wall-jump, lean |
| `Blackout Station modules` … `survival (Blackout Station director)` | Survival mode, guns, terminal, reticle |
| `console & cvars` | Developer console (`~`) and all commands |
| `graphics theme packs` | Looks (City Dusk, City Day, Zombies, Village Horror, Anime Toon, Original), first person, `.glb` character import |
| `main loop` | Frame update order |

**Where to tune things**
- `BALANCE`: gun stats, shop prices, survival director, overcharge.
- `ETYPES`: monster health, speed and damage. The Charred Bear is `bear`.
- `threat()`: how fast difficulty climbs (currently hard from the start, maxing out around 2½ minutes).
- `LEVEL_EXTRA`: per-map objective text, stronghold position, hints, landmarks.
- `CHESTS_PER_LEVEL`, `SWARM_TOTAL`, `SHIELD_TIME` (25 s), `OPEN_TIME`: chest and finale rules.
- `THEMES`: lighting and color grade for each look. The default is `dusk`.
- `GUN_SFX` / `STEP`: gun and footstep sound character.

---

## 4. How the game plays (current design)

- **Campaign (4 maps, about 2-3 min each):** hard from the first minute and gets harder every second. 4 treasure chests crash down at hidden spots, each inside a **force-field bubble** (monsters can't enter or shoot in; 25 s of cover once you step inside). Chests open automatically when you walk up. The **Agent** panel (top left, J) gives hints. With all 4 cores, get to the stronghold (gas station roof via crates, church bell tower, or the high platforms) and stand on the pad: a **100-monster swarm**, then the boss, then a portal to the next map.
- **Survival (Blackout Station):** endless waves, credits per kill, buy terminal.
- **Weapons:** 5 launchers plus 20 guns (AK-47, M4A1, AWP, shotguns, SMGs, pistols, snipers, M249) and grenades. **Tab** opens the weapon wheel, **G** drops the current weapon, and Golden upgraded guns appear in hidden caches at 15, 40 and 75 kills.
- **Movement:** run, sprint, double jump, jetpack (hold Space in the air), wall-run, wall-climb and wall-jump. **Z** looks behind you, **X** switches first/third person.
- **Flashlight:** steady, runs on a battery, recharge at blue stations.

**Controls:** WASD move · mouse aim · click fire · right-click aim/scope · Space jump/fly · Shift sprint · C walk · R reload · E pick up / lift · Q or 1-9 or wheel switch · Tab weapon wheel · G drop · F flashlight modes · Z look back · X view · J agent · B buy · N night vision · V spray · T on-screen controller · ~ console · Esc pause. Gamepad: sticks, RT fire, LT aim, A jump, B lift, X/RB swap, Y light, R3 reload, Back look-behind, Start pause.

**Console (~):** `sv_cheats 1`, then `give weapon_ak47`, `impulse 101`, `god`, `noclip`, `chests`, `cores`, `changelevel 1-4`, `survival 3`, `theme city`, `sv_gravity 200`, `cmdlist`, `cvarlist`.

---

## 5. Putting your own Blender models in

- **Your character:** in Blender, File → Export → **glTF Binary (.glb)**, with animations ticked. In the game: Settings → More options → **Import your character (.glb)**. Animations named idle / walk / run / jump play automatically, and Mixamo clips work. It's remembered in that browser.
- **Monsters (next step):** each monster is one function (`makeHound`, `makeCrawler`, `makeBear`…). Swapping in a `.glb` means loading it with `GLTFLoader` (already imported) in place of the matching function. Put the files next to `index.html` (for example a `models/` folder), because the offline build can load local files.

---

## 6. Keep building with Claude on your computer

1. Install **Claude Code** (https://claude.com/claude-code) or use the Claude desktop app.
2. Clone the repo and switch to the branch:
   ```
   git clone https://github.com/chrisboii240/didactic-guacamole.git
   cd didactic-guacamole
   git checkout claude/blender-adventure-game-phbwva
   ```
   (Or unzip `hellbound-game.zip` into any folder.)
3. Start Claude in that folder and paste this:

> This is my game "Hellbound: Nightfall Run" in `game/`. Read `game/HANDOFF.md` and `game/README.md` first. The whole game is `game/index.html` (Three.js 0.160, one module script, sections marked with banner comments). `play.html` is generated by `node tools/build-local.mjs`, so never edit it by hand. Keep `src/*.mjs` byte-identical to the copy embedded in index.html and run `node --test game/tests/blackout.test.mjs` after changes. Test in a browser via `start-*.command/.bat/.sh` (http://localhost:8080/play.html). Keep the look realistic city / horror (default theme `dusk`), and keep the controls listed in HANDOFF.md working. My next request is: …

**Ideas already discussed for next time:** import your own monster `.glb` models, a Poly Haven photo texture pack, more levels, a story between levels, and fine-tuning difficulty, sound and parkour timings after playtesting.

---

## 7. Known limits

- Everything is built from code (no downloaded art), so characters and monsters are stylized. Realistic faces and bodies need imported models (section 5).
- Very large hordes plus High quality can be heavy on older laptops, so use Quality: Low.
- Sounds are synthesized in the browser, not recorded samples. If you want, recorded `.wav` or `.mp3` gun sounds can be dropped in later.
