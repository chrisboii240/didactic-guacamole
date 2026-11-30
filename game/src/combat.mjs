export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export const loadouts = Object.freeze({
  arc: Object.freeze({ name: 'Arc Driver', magazine: 16, reserve: 96, interval: .23, reload: 1.15, damage: 34, spread: .012, bloom: .012 }),
  pulse: Object.freeze({ name: 'Pulse Carbine', magazine: 26, reserve: 130, interval: .115, reload: 1.65, damage: 22, spread: .019, bloom: .016 })
});

// Spread is a fraction of viewport height. Engine adapters can convert to
// camera-space angles through their projection matrix.
export class Combat {
  constructor(profile = loadouts.arc, random = Math.random) {
    this.profile = profile;
    this.random = random;
    this.magazine = profile.magazine;
    this.reserve = profile.reserve;
    this.cooldown = 0;
    this.reloadLeft = 0;
    this.bloom = 0;
    this.kick = 0;
  }

  step(seconds) {
    this.cooldown = Math.max(0, this.cooldown - seconds);
    this.kick *= Math.exp(-seconds * 13);
    this.bloom *= Math.exp(-seconds * 6);
    if (!this.reloadLeft) return;
    this.reloadLeft = Math.max(0, this.reloadLeft - seconds);
    if (this.reloadLeft) return;
    const moved = Math.min(this.reserve, this.profile.magazine - this.magazine);
    this.reserve -= moved;
    this.magazine += moved;
  }

  reload() {
    if (this.reloadLeft || !this.reserve || this.magazine >= this.profile.magazine) return false;
    this.reloadLeft = this.profile.reload;
    return true;
  }

  refill() {
    this.reserve = this.profile.reserve;
  }

  dispersion({ movement = 0, focused = false } = {}) {
    const base = this.profile.spread + clamp(movement, 0, 1) * .021 + this.bloom;
    return focused ? base * .65 : base;
  }

  fire(stance) {
    if (this.cooldown || this.reloadLeft || !this.magazine) return null;
    const radius = Math.sqrt(this.random()) * this.dispersion(stance);
    const angle = this.random() * Math.PI * 2;
    this.cooldown = this.profile.interval;
    this.magazine -= 1;
    this.bloom = Math.min(.067, this.bloom + this.profile.bloom);
    this.kick = Math.min(1, this.kick + .62);
    return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius, damage: this.profile.damage };
  }
}

export const reticlePresets = Object.freeze({
  Signal: Object.freeze({ color: '#aaff6a', size: 10, gap: 7, thickness: 2, opacity: 1, outline: true, dot: true, tShape: false, dynamic: true }),
  Harbor: Object.freeze({ color: '#70e8ff', size: 8, gap: 5, thickness: 2, opacity: .9, outline: true, dot: false, tShape: true, dynamic: false }),
  Ember: Object.freeze({ color: '#ffc377', size: 13, gap: 8, thickness: 3, opacity: .85, outline: true, dot: true, tShape: false, dynamic: true })
});

export function reticleRects(settings, spreadPixels = 0) {
  const { size, thickness } = settings;
  const gap = settings.gap + (settings.dynamic ? spreadPixels : 0);
  const half = thickness / 2;
  const segments = [
    [-gap - size, -half, size, thickness],
    [gap, -half, size, thickness],
    [-half, gap, thickness, size]
  ];
  if (!settings.tShape) segments.push([-half, -gap - size, thickness, size]);
  if (settings.dot) segments.push([-half, -half, thickness, thickness]);
  return segments;
}
