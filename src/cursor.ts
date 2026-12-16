export interface CursorSample {
  t: number;
  x: number;
  y: number;
}

export interface InterpolatorOptions {
  delayMs?: number;
  maxExtrapolateMs?: number;
  maxSamples?: number;
}

export class CursorInterpolator {
  private samples: CursorSample[] = [];

  constructor(private options: InterpolatorOptions = {}) {}

  add(sample: CursorSample): void {
    const max = this.options.maxSamples ?? 120;
    this.samples.push({ ...sample });
    this.samples.sort((a, b) => a.t - b.t);
    while (this.samples.length > max) this.samples.shift();
  }

  sample(now: number): { x: number; y: number } | null {
    if (!this.samples.length) return null;
    const delay = this.options.delayMs ?? 100;
    const maxExtrapolate = this.options.maxExtrapolateMs ?? 250;
    const at = now - delay;
    const first = this.samples[0]!;
    const last = this.samples[this.samples.length - 1]!;
    if (at <= first.t) return { x: first.x, y: first.y };
    if (at >= last.t) {
      const prev = this.samples[this.samples.length - 2];
      if (!prev || last.t === prev.t) return { x: last.x, y: last.y };
      const over = Math.min(at - last.t, maxExtrapolate);
      const vx = (last.x - prev.x) / (last.t - prev.t);
      const vy = (last.y - prev.y) / (last.t - prev.t);
      return { x: last.x + vx * over, y: last.y + vy * over };
    }
    for (let i = 1; i < this.samples.length; i++) {
      const a = this.samples[i - 1]!;
      const b = this.samples[i]!;
      if (at >= a.t && at <= b.t) {
        const span = b.t - a.t;
        if (span === 0) return { x: b.x, y: b.y };
        const ratio = (at - a.t) / span;
        return { x: a.x + (b.x - a.x) * ratio, y: a.y + (b.y - a.y) * ratio };
      }
    }
    return { x: last.x, y: last.y };
  }
}
