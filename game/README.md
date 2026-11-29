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
