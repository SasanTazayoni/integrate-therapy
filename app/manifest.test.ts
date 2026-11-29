import { describe, test, expect } from 'vitest'
import { existsSync } from 'node:fs'
import path from 'node:path'
import manifest from './manifest'

describe('web manifest', () => {
  const result = manifest()

  test('has the required fields', () => {
    expect(result.name).toBeTruthy()
    expect(result.short_name).toBeTruthy()
    expect(result.start_url).toBe('/')
    expect(result.display).toBeTruthy()
    expect(result.theme_color).toMatch(/^#[0-9a-f]{6}$/i)
  })

  test('declares 192x192 and 512x512 icons that exist in public/', () => {
    const icons = result.icons ?? []
    expect(icons.map((icon) => icon.sizes)).toEqual(expect.arrayContaining(['192x192', '512x512']))
    icons.forEach((icon) => {
      expect(existsSync(path.resolve('public', icon.src.replace(/^\//, '')))).toBe(true)
    })
  })
})
