# Hellbound: Nightfall Run

A browser 3D action game built on the look of Chrisboii's Blender renders: the kid in the white tank top, the gas station explosion, the angular steel truck and the black muscle car. Here it's set at night and it's scary.

Open `index.html` in a desktop or phone browser (it loads Three.js 0.160.0 from jsDelivr).

## Levels
All maps are walled in (solid walls you can't walk through) and about 3x bigger than the first version.
1. **Gas Station Burn**: the burning gas station inside a walled dead town: brick buildings with lit windows, a cross street, street lights, a fenced parking lot, wrecks. Boss: The Charred Bear (weak to Thumper).
2. **Hollow Woods**: black-and-white mist inside a ring of cliffs, a walled graveyard, a ruined church with a bell tower, cabins, lightning. Boss: The Watcher (weak to Hellhound).
3. **Neon Bio-Lab**: steel-walled lab with a central atrium (four doorways), server racks, specimen tanks, pipes, catwalks, strobes. Jet fuel recharges. Boss: Specimen Zero (weak to Hornet).
4. **Hellbound Gate**: lava crater with cliff walls, rock islands linked by bridges, floating stone. Boss: Hellbound Abomination (weak to Inferno).

The Charred Bear has 1,900 HP. It charges and rams you (heavy hit and knockback), slams the ground, spits fire, and roars to call in hounds.
Monsters come in sizes: runts (small, fast, weak), normal (random size), and brutes (huge, 2.6x health, worth 3x score).
Textures (asphalt, grass, brick facades, concrete, steel, rock, wood, chain-link, server racks) are drawn in code, so nothing is downloaded.

Each level has 3 waves, then a boss, then a portal to the next level.

## Launchers (keys 1-5)
RPG-9 rocket · Thumper bouncing grenades · Hellhound homing missiles · Hornet 6-rocket swarm · Inferno thermobaric with a napalm pool.

## Controls
- Keyboard and mouse: WASD move, mouse aim, click fire, Space jump / double jump / hold to fly, Shift sprint, C walk, E lift and throw barrels, Q / wheel / 1-5 swap, F flashlight modes (on, high beam, strobe that stuns monsters in the beam, off), T on-screen controller, Esc pause.
- On-screen controller (touch): joystick, drag to look, FIRE, JUMP/FLY, LIFT, SWAP, LIGHT, RUN.
- Gamepad: sticks, RT fire, A jump, B lift, X/RB swap, Y light, Start pause.

## Swapping in your own Blender models
All monsters and the hero are built in code (`makeHound`, `makeCrawler`, `makeStalker`, `makeBear`, `makeWatcher`, `makeSpecimen`, `makeAbom`, `makeHero`). To use your own, export from Blender as `.glb` (File > Export > glTF 2.0, include animations) and load with `GLTFLoader` in place of the matching `make*` function.

Quality "Low" is meant for phones and the Pi 4 handheld.

## Difficulty ramp
Every level starts easy: for the first ~10 seconds monsters are level 1 (small, slow, weak hits, ~1/3 health).
Between 30 and 60 seconds they grow to about full size and strength, and after that they keep evolving up to level 10:
bigger, more health, faster, harder hits, quicker spitting, and larger waves. Reinforcements also show up during long boss fights.
A health bar with level pips floats over every monster (green = LV 1-2, yellow = 3-5, red = 6+).

## Close range
Firing at a monster within about 4.5 m hits it instantly. Your own launchers never hurt you, but the blast still pushes you, so rocket jumps work.

## Blackout Station survival (from the handoff)
Main menu → **Blackout Station · Survival** → pick a map (Neon Bio-Lab is the recommended first encounter). The campaign is unchanged and still starts from the level cards.

- The first wave starts after 3 seconds; waves grow (`wavePlan`), with a 10-second break once every monster in a wave is dead.
- Monster mapping: **husk** → Crawler (upright half-man), **skitter** → Hound (low and fast), **ballast** → armored Crawler (wide, plated).
- Kills pay credits through the director's ticket IDs, so a monster can only pay once. The **amber terminal** near the start sells Supplies $90, Repair $120 and Overcharge $260, plus every gun and item. Use it with E or B.
- You start with the Arc Driver and Pulse Carbine (the handoff loadouts) plus an RPG with 6 rockets.

Files: `src/combat.mjs` and `src/survival.mjs` are the handoff modules, unchanged. `index.html` embeds the same code, and a test fails if they drift apart. All tuning lives in the `BALANCE` object in `index.html` (director cap and break time, survival speed and health scale, gun stats, shop prices).

Tests: `node --test game/tests/blackout.test.mjs` (7 acceptance checks: spread and bloom, frame-rate-independent cooldown and reload, ammo transfer, queued spawns, live cap, single reward per death, terminal rules, reticle shape, and module sync).

## Guns
R reloads, right mouse aims (snipers scope in), and auto-reload is on. Shots go where the crosshair points and stop at the first wall. Moving or jumping widens spread, and holding the trigger blooms it.
Pistols: Glock 18, SIG P228, Desert Eagle, Dual Berettas · SMGs: MAC-10, MP5, P90 · Shotguns: M3, XM1014 · Rifles: AK-47, M4A1, SG 552, M249 Para · Snipers: Scout, SIG 550, G3SG1, AWP "Arctic", Arctic Sniper Rifle (pierces) · Grenades: HE, Flashbang (blinds monsters), Smoke (monsters lose you) · Kevlar, Night vision (N), Defuse kit.
The crosshair editor is in the menu and the pause screen (presets Signal, Harbor and Ember, or custom). It's saved between sessions.

## Developer console (~)
Press **~** (or the Console button) and type `help`. Cheats need `sv_cheats 1` first.
- `give weapon_ak47 · weapon_awp · spaceweapon_awp · weapon_xm1014 · weapon_m4a1 · weapon_sg552 · weapon_deagle · weapon_elite · weapon_p90 · weapon_glock18 · weapon_g3sg1 · weapon_m3 · weapon_mac10 · weapon_mp5navy · weapon_m249 · weapon_scout · weapon_sig550 · weapon_p228 · weapon_hegrenade · weapon_flashbang · weapon_smokegrenade · weapon_kevlar · weapon_nightvision · weapon_defuser`
- `impulse 101` ($16,000 and full ammo), `god`, `noclip` / `sv_clipmode 1`, `kill`, `changelevel <1-4|gas|woods|lab|gate>`, `survival <1-4>`, `coop 1` / `deathmatch 1`, `sv_restartround 1`, `timeleft`, `timerefresh`, `net_address`, `+graph` / `-graph` / `net_graph 1`, `-numericping`, `+reload` / `-reload`, `adjust crosshair`, `reticle <preset|setting value>`, `skin [1-5]`, `bind` / `unbind`, `spray` (V), `buy` (B), `cmdlist`, `cvarlist`.
- Settings: `sv_gravity`, `sv_maxspeed`, `sv_accelerate`, `sv_airaccelerate`, `sv_friction`, `sv_stopspeed`, `cl_forwardspeed` / `cl_backspeed` / `cl_sidespeed`, `sv_aim`, `sv_clienttrace 999999999` (every shot hits), `gl_zmax 0` (see and shoot through walls), `lambert 1` / `r_lightmap 1` (fullbright), `mp_flashlight`, `mp_footsteps`, `mp_startmoney`, `mp_freezetime`, `mp_roundtime`, `mp_timelimit`, `mp_buytime`, `mp_buyanywhere`, `mp_allowmonsters`, `pausable`, `hud_fastswitch`, `hud_deathnoticetime`, `crosshair <0-5>`, `gl_spriteblend 1` (thicker blood), `decalfrequency 0` (unlimited sprays), `ah`, `dm`, `cl_hidefrags`. These are stored but have nothing to act on yet: `mp_autokick`, `mp_friendlyfire`, `mp_c4timer`, `ghosts`, `cl_observercrosshair`, `sv_wateraccelerate`, `sv_waterfriction`.

## Graphics looks, first person, your own character
- **Look** button (menu or pause) or console `theme <name>`: Original · City Day (sunny Bully-style town) · Zombies (cold moonlit fog, desaturated) · Village Horror (warm dusty haze) · Anime Toon (saturated with ink outlines). Each look sets the sky, fog, ambient light and sun, plus a final color grade (contrast, saturation, tint, vignette, grain, chromatic aberration, and posterize with outlines for toon).
- Every look gets sky reflections on all materials, sun shadows that follow you (Quality: High), and normal maps generated from every texture so walls and ground show relief.
- **X**, or the **View** / **VIEW** buttons: switch between first person (Call of Duty / Counter-Strike style, with arms and the weapon in view) and third person.
- **Import your character (.glb)** in the menu: export your Blender character as glTF Binary. Animations named idle / walk / run / jump play automatically (Mixamo clips work). The model is resized to 1.8 m, faces forward, keeps the weapon and flashlight, and is remembered in this browser. **Use built-in character** switches back.

## Campaign 2.0: chests, force fields, stronghold
Each map runs about 2-3 minutes. It's hard from the first minute and gets harder every second (monster level climbs continuously).
- **Treasure chests:** 4 chests crash down from the sky at hidden spots during the level (around 15s, 50s, 80s and 120s). Each lands inside a translucent **force-field bubble** that monsters can't enter or shoot into. Stepping inside starts a **10-second** window, so press **E** to open the chest and take its power core. Each core also gives +$150, health, ammo and flashlight charge.
- **Hints:** the **Agent** panel (top left, **J** to fold) tells you the direction (north, east and so on) and the nearest landmark. After 25s it adds the distance, and after 55s a faint gold light rises over the chest. It also shows which way you're facing.
- **Stronghold:** with all 4 cores, the agent hints at high ground. Level 1: crates on the east side of the gas station lead onto the **roof**. Level 2: crates inside the church lead up the bell tower. Levels 3-4: fly up to the glowing platform. Standing on the pad (it stays dead until you have 4 cores) starts a **100-monster swarm** that ground monsters can't climb to. The boss arrives at 70%. Clear it, and a portal opens on the pad to the next map.
- **Hidden weapon caches:** at 15, 40 and 75 kills, a case with a **Golden** gun (1.6× damage, 1.5× magazine, 2× reserve) is hidden somewhere. The agent names the area, and after 40s it glows. **G** drops your current gun, and **E** picks it back up.
- **Flashlight:** always on and steady (no flicker), but it runs on a **battery** (normal ~2 min, high beam and strobe drain faster). Stand on a **blue charging station** (3 per map, one near the start) to recharge.
- **Monsters:** each one gets a behavior: chasers, stalkers (creep slowly, then sprint when close), flankers (circle to your side), wanderers (roam until they see you) and sleepers (snore until you get close or hit them, then yawn and wake). Speeds vary. Voices: grunts, burps, yawns, snores, squelches, growls and shrieks, panned left and right by where they are.
- **World:** trash bags, cans, cardboard, tires, rubble, glass, oily puddles, newspapers, bones and graffiti. Level 1 adds more wrecked cars (doors open, one flipped) and a dead gas sign. Papers and leaves blow in the wind and kick up when you walk or fly through them or when something explodes.
- **Jetpack:** blinking navigation lights, glowing nozzles, inner and outer flames, exhaust light, smoke, sparks, ground dust, an engine hum, and dust when you land hard.
- **Weapon wheel:** **Tab** (or **GUNS**) opens it and slows time. Move the mouse or tap a weapon to pick it.
- **Home screen:** Game / Settings / Controls tabs. Settings has a tick-box list of graphics looks plus 4 simple toggles. Everything else is under "More options".
- Console cheats for testing: `chests` drops the next chest, `cores` gives all 4 (needs `sv_cheats 1`).

## Parkour
- **Wall-run:** jump next to a building and keep holding forward (and a little toward the wall). You run along it for up to about 2 s, and the camera and your body lean with the run.
- **Wall-climb:** run straight at a wall and jump to run up it (about 6-8 m).
- **Wall-jump:** press Space while on or touching a wall to kick off it. It resets your double jump and adds a little jet fuel. Keep holding Space to fly with the jetpack, and shoot the whole time.
- Strafing also leans the camera a little. Jet fuel now slowly recharges on the ground on every map.

## Realistic city
- Buildings are generated in 3D: real window frames, glass that reflects the sky, sills, stone lintels, lit rooms with curtains, boarded and broken windows, AC units, storefront glass or graffiti-tagged roll-down shutters, canvas awnings, neon shop signs (some flicker or have dead letters), ledges between floors, cornices and parapets, fire escapes, drainpipes, rooftop water towers, AC units and antennas, plus darkening where walls meet the ground. Wall materials vary: red, brown and painted brick, concrete, stucco.
- Street: crosswalks, blinking amber traffic signals, wooden utility poles with sagging power lines, hydrants, parking meters, newspaper boxes, benches, manholes.
- Trees and bushes use leafy textures and irregular shapes instead of smooth cones and balls.
- **City Dusk** (new default look) and **City Day** use a physically based sky with matching sun shadows and reflections. Glow and flashlight haze are tuned per look so daylight stays crisp.

## Sound, lighting and detail pass
- **Guns sound like guns:** each shot is layered from a sharp muzzle crack, a distorted blast body, a low thump and an outdoor echo (reverb). Snipers add a bolt cycle, shotguns a pump, and pistols and rifles sometimes a shell-casing clink. Rockets launch with a whoosh and thump. Explosions have a deep blast, a sub rumble and falling debris.
- **Footsteps** follow your stride and the surface: asphalt, concrete sidewalks, grass, dirt, metal (lab), rock (gate) and wood. Running is louder than walking, plus there's a landing thud.
- **Quieter overall** with a **Volume** slider in Settings. The background drone (the watery sound) and the heartbeat pulse are gone, and monster voices are quieter and less frequent.
- **Lighting:** warm light pools under every street lamp, a cool backlight that gives characters shape, and smoother firelight flicker.
- **Flames** are real animated shader fire instead of sprites, with rising embers.
- **Pickups are limited:** fewer placed health and ammo boxes, monsters drop them only about 10% of the time, and at most 5 drops per level and 4 on the ground at once.
- **Look behind you:** hold **Z** (or LOOK BACK on touch, Back/Select on a gamepad).
- **City detail:** detailed cars (sedans, hatchbacks, SUVs, pickups and vans with glass cabins, pillars, chrome rims and spokes, headlights, taillights, bumpers, grilles, mirrors, door seams and plates; wrecks have rust, flat tires and smashed glass) parked along the street. Suburban houses with clapboard siding, shingle gable roofs, chimneys, shuttered windows, porches with columns, picket fences and mailboxes. Road patches, cracks, potholes, storm drains and gutters. The gas station has detailed pumps with screens and hoses, canopy lights (some dead), oil stains, lot lines, an ice chest, a propane cage, an air machine and trash cans, plus a FOOD MART sign.
- **Chests open automatically** the moment you walk up (under a second), and the force field now lasts **25 seconds**.
