// Invariants for the editing-environment registry. The side panel maps over
// this array and uses `id` as a React key and `status` to pick a CSS class, so
// duplicate ids or an unknown status would break the UI silently.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  type EnvironmentStatus,
  vexyEnvironments,
} from '../src/vexyEnvironments.ts'

const validStatuses: EnvironmentStatus[] = ['ready', 'planned', 'research']

test('registry is non-empty', () => {
  assert.ok(vexyEnvironments.length > 0, 'expected at least one environment')
})

test('every id is unique', () => {
  const ids = vexyEnvironments.map((environment) => environment.id)
  assert.equal(new Set(ids).size, ids.length, 'environment ids must be unique')
})

test('every environment is fully populated', () => {
  for (const environment of vexyEnvironments) {
    assert.ok(environment.id, `${environment.name} is missing an id`)
    assert.ok(environment.name, `${environment.id} is missing a name`)
    assert.ok(environment.summary, `${environment.id} is missing a summary`)
    assert.ok(
      validStatuses.includes(environment.status),
      `${environment.id} has unknown status "${environment.status}"`,
    )
    assert.ok(
      environment.capabilities.length > 0,
      `${environment.id} lists no capabilities`,
    )
  }
})
