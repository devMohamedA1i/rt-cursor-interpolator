import { describe, expect, it } from 'vitest';
import { CursorInterpolator } from '../src/cursor';

describe('cursor interpolator', () => {
  it('interpolates between samples with render delay', () => {
    const interp = new CursorInterpolator({ delayMs: 100 });
    interp.add({ t: 0, x: 0, y: 0 });
    interp.add({ t: 100, x: 100, y: 50 });
    expect(interp.sample(150)).toEqual({ x: 50, y: 25 });
    expect(interp.sample(50)).toEqual({ x: 0, y: 0 });
  });

  it('extrapolates briefly past the last sample, capped', () => {
    const interp = new CursorInterpolator({ delayMs: 0, maxExtrapolateMs: 100 });
    interp.add({ t: 0, x: 0, y: 0 });
    interp.add({ t: 100, x: 100, y: 0 });
    expect(interp.sample(150)).toEqual({ x: 150, y: 0 });
    expect(interp.sample(100000)).toEqual({ x: 200, y: 0 });
    interp.add({ t: 50, x: 50, y: 0 });
    expect(interp.sample(75)).toEqual({ x: 75, y: 0 });
  });
});
