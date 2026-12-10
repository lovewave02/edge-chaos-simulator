import { expect, it } from 'vitest';
import { runSimulation } from '../src/engine.js';

it('portfolio boundary', () => {
  const run = () => runSimulation({scenario:'packet_loss',policy:'fail_open',primaryRegion:'apne2',requestCount:0});
  expect(run, 'daily-regression').toThrow(RangeError);
});
