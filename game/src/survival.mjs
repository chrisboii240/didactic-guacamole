export const monsters = Object.freeze({
  husk: Object.freeze({ health: 60, speed: 1.05, damage: 11, reward: 32 }),
  skitter: Object.freeze({ health: 35, speed: 1.95, damage: 8, reward: 40 }),
  ballast: Object.freeze({ health: 155, speed: .73, damage: 21, reward: 72 })
});

export function wavePlan(wave) {
  const count = Math.min(6 + 3 * (wave - 1), 30);
  return Array.from({ length: count }, (_, index) => {
    if (wave >= 3 && index % 7 === 6) return 'ballast';
    if (wave >= 2 && index % 3 === 2) return 'skitter';
    return 'husk';
  });
}

export class Director {
  constructor({ breakTime = 10, activeCap = 10 } = {}) {
    this.breakTime = breakTime;
    this.activeCap = activeCap;
    this.wave = 0;
    this.phase = 'break';
    this.timer = 3;
    this.pending = [];
    this.active = new Map();
    this.nextId = 1;
  }

  step(seconds, spawn) {
    this.timer = Math.max(0, this.timer - seconds);
    if (this.timer > 0 || this.phase === 'ended') return;
    if (this.phase === 'break') {
      this.phase = 'wave';
      this.wave += 1;
      this.pending = wavePlan(this.wave);
    }
    if (!this.pending.length) {
      if (!this.active.size) {
        this.phase = 'break';
        this.timer = this.breakTime;
      }
      return;
    }
    if (this.active.size >= this.activeCap) return;
    const kind = this.pending[0];
    const ticket = {
      id: this.nextId,
      kind,
      ...monsters[kind],
      health: Math.round(monsters[kind].health * (1 + Math.min(this.wave - 1, 24) * .055))
    };
    // A rejected spawn leaves its ticket in the queue.
    if (!spawn(ticket)) {
      this.timer = .25;
      return;
    }
    this.nextId += 1;
    this.pending.shift();
    this.active.set(ticket.id, ticket.reward);
    this.timer = Math.max(.33, .95 - this.wave * .055);
  }

  resolve(id, defeated = true) {
    const reward = this.active.get(id) ?? 0;
    this.active.delete(id);
    return defeated ? reward : 0;
  }

  end() {
    this.phase = 'ended';
    this.pending.length = 0;
    this.active.clear();
  }
}

export const terminalPrices = Object.freeze({ supplies: 90, repair: 120, overcharge: 260 });

export class Run {
  constructor() {
    this.health = 100;
    this.credits = 0;
    this.kills = 0;
    this.overcharged = false;
  }

  damage(amount) {
    this.health = Math.max(0, this.health - amount);
  }

  recordKill(reward) {
    if (this.health <= 0 || reward <= 0) return;
    this.credits += reward;
    this.kills += 1;
  }

  purchase(kind, combat) {
    if (this.health <= 0 || !Object.hasOwn(terminalPrices, kind)) return false;
    const cost = terminalPrices[kind];
    if (this.credits < cost) return false;
    if (kind === 'repair' && this.health >= 100) return false;
    if (kind === 'supplies' && combat.reserve >= combat.profile.reserve) return false;
    if (kind === 'overcharge' && this.overcharged) return false;
    this.credits -= cost;
    if (kind === 'repair') this.health = Math.min(100, this.health + 45);
    if (kind === 'supplies') combat.refill();
    if (kind === 'overcharge') this.overcharged = true;
    return true;
  }
}
