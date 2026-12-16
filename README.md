# rt-cursor-interpolator

Smooth multiplayer cursor/pointer interpolation buffer compensating network jitter with render delay and capped extrapolation. Built with TypeScript for realtime sync, state machines, and presence, it runs locally in the browser and its test suite is fully testable offline.

## Problem

Remote cursors arrive jittery and late. Buffering samples and interpolating at a delayed render time produces smooth motion instead of teleporting dots.

## Quickstart

1. Install:

```bash
npm install
```

2. Use it:

```ts
import { CursorInterpolator } from 'rt-cursor-interpolator';

const cursors = new CursorInterpolator({ delayMs: 100 });
cursors.add({ t: performance.now(), x, y });
const point = cursors.sample(performance.now());
```

3. Run checks:

```bash
npm run lint && npm test && npm run build
```

## Architecture

Samples sort by timestamp and prune to a bounded window. Rendering samples at `now - delay`: before-first clamps, between samples linearly interpolates, past-last extrapolates with the last segment velocity capped at `maxExtrapolateMs`.

## Usage

```ts
import { CursorInterpolator } from 'rt-cursor-interpolator';

const interp = new CursorInterpolator();
interp.add({ t: 0, x: 0, y: 0 });
```

## License

Apache-2.0. See [LICENSE](LICENSE).
