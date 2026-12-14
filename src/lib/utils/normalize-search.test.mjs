import assert from 'node:assert/strict'
import { test } from 'node:test'
import { normalizeSearchText } from './normalize-search.ts'

test('unaccented queries match accented French labels', () => {
 const query = normalizeSearchText('equipes')
 const label = normalizeSearchText('Équipes')

 assert.equal(label.includes(query), true)
})

test('normalization is case-insensitive and removes combining accents', () => {
 assert.equal(normalizeSearchText('ÉQUIPÉS'), 'equipes')
})