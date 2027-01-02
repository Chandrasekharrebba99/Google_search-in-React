import test from 'node:test'
import assert from 'node:assert/strict'
import {nextActiveIndex, filterSuggestions} from '../src/utils/navigation.mjs'
test('navigates and wraps suggestions', () => {
  assert.equal(nextActiveIndex(-1, 3, 'ArrowDown'), 0)
  assert.equal(nextActiveIndex(2, 3, 'ArrowDown'), 0)
  assert.equal(nextActiveIndex(0, 3, 'ArrowUp'), 2)
  assert.equal(nextActiveIndex(-1, 3, 'ArrowUp'), 2)
  assert.equal(nextActiveIndex(0, 0, 'ArrowDown'), -1)
})

test('filters suggestions safely and preserves original ordering', () => {
  const items = [{suggestion: 'React hooks'}, null, {suggestion: 'React router'}, {suggestion: 'Node'}]
  assert.deepEqual(filterSuggestions(items, ' REACT '), [items[0], items[2]])
  assert.deepEqual(filterSuggestions(items, 'missing'), [])
})
