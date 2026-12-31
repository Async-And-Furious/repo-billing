import assert from 'node:assert/strict';
import test from 'node:test';
import { uuidV5 } from './uuid-v5.mjs';

test('Billing demo OS IDs are deterministic UUIDv5 values', () => {
  for (const name of ['billing-demo:pending-budget', 'billing-demo:pending-payment']) {
    const id = uuidV5(name);
    assert.match(id, /^[0-9a-f]{8}-[0-9a-f]{4}-5[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    assert.equal(uuidV5(name), id);
  }
});
