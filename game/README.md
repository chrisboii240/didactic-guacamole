# Hellbound: Nightfall Run

A browser 3D action game built on the look of Chrisboii's Blender renders: the kid in the white tank top, the gas station explosion, the angular steel truck and the black muscle car. Here it's set at night and it's scary.

Open `index.html` in a desktop or phone browser (it loads Three.js 0.160.0 from jsDelivr).

## Levels
1. **Gas Station Burn**: red sky, black smoke, burning pumps. Boss: The Charred Bear (weak to Thumper).
2. **Hollow Woods**: black-and-white mist, lightning, flickering flashlight. Boss: The Watcher (weak to Hellhound).
3. **Neon Bio-Lab**: strobes, specimen tanks, catwalks, jet fuel recharges. Boss: Specimen Zero (weak to Hornet).
4. **Hellbound Gate**: lava sea, floating rock. Boss: Hellbound Abomination (weak to Inferno).

Each level has 3 waves, then a boss, then a portal to the next level.

## Launchers (keys 1-5)
RPG-9 rocket · Thumper bouncing grenades · Hellhound homing missiles · Hornet 6-rocket swarm · Inferno thermobaric with a napalm pool.

## Controls
- Keyboard and mouse: WASD move, mouse aim, click fire, Space jump / double jump / hold to fly, Shift sprint, C walk, E lift and throw barrels, Q / wheel / 1-5 swap, F flashlight, T on-screen controller, Esc pause.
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
