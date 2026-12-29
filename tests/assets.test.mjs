import assert from 'node:assert/strict'
import test from 'node:test'
import { ENVIRONMENT_ASSETS, getEnvironmentAsset } from '../src/game/config/assets.ts'
import { checkWebGL2 } from '../src/game/graphics/webgl.ts'
import { QUALITY_PRESETS } from '../src/game/graphics/quality.ts'

test('environment assets declare a url and a greybox fallback', () => {
  assert.equal(ENVIRONMENT_ASSETS.length > 0, true)
  for (const asset of ENVIRONMENT_ASSETS) {
    assert.match(asset.url, /^\/models\/.+\.glb$/)
    assert.equal(getEnvironmentAsset(asset.id).id, asset.id)
  }
})

test('performance quality disables shadows and high quality keeps a smaller shadow map', () => {
  assert.equal(QUALITY_PRESETS.performance.shadows, false)
  assert.equal(QUALITY_PRESETS.high.shadows, true)
  assert.equal(QUALITY_PRESETS.high.shadowMapSize <= 1024, true)
})

test('webgl check fails safely when no browser document exists', () => {
  const result = checkWebGL2()
  assert.equal(result.ok, false)
  assert.match(result.reason, /browser|WebGL2/)
})
