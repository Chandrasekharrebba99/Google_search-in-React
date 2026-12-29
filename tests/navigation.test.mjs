import test from 'node:test'
import assert from 'node:assert/strict'
import {nextActiveIndex} from '../src/utils/navigation.mjs'
test('navigates and wraps suggestions', () => {
  assert.equal(nextActiveIndex(-1, 3, 'ArrowDown'), 0)
  assert.equal(nextActiveIndex(2, 3, 'ArrowDown'), 0)
  assert.equal(nextActiveIndex(0, 3, 'ArrowUp'), 2)
  assert.equal(nextActiveIndex(-1, 3, 'ArrowUp'), 2)
  assert.equal(nextActiveIndex(0, 0, 'ArrowDown'), -1)
})
