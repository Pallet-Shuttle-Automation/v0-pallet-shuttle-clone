import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const configUrl = new URL('../microfrontends.json', import.meta.url)
const config = JSON.parse(await readFile(configUrl, 'utf8'))

test('Lucy routes, including cache status APIs, belong to the Lucy child app', () => {
  assert.equal(config.applications['v0-pallet-shuttle-clone'].packageName, 'my-project')
  assert.equal(config.applications['lucy-webapp'].packageName, 'lucy2-vercel-standalone')

  const childPaths = config.applications['lucy-webapp'].routing.flatMap(({ paths }) => paths)
  assert.ok(childPaths.includes('/lucy'))
  assert.ok(childPaths.includes('/lucy/:path*'))
  assert.ok(childPaths.includes('/api/lucy/:path*'))
})
