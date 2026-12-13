import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

// Offline validation: no cloud calls, credentials, or usage costs.
// Keep the English source list up to date after auditing public page copy.
const root = fileURLToPath(new URL('..', import.meta.url))
const dir = join(root, 'public', 'languages')
const locales = ['fr-CA', 'es', 'de', 'ru', 'pt', 'it', 'nl', 'pl', 'uk', 'ja']
const keys = JSON.parse(readFileSync(join(root, 'scripts', 'site-language-source.json'), 'utf8'))
if (!Array.isArray(keys) || keys.some(k => typeof k !== 'string' || !k.trim()) || new Set(keys).size !== keys.length) {
  throw new Error('Invalid or duplicate English source keys')
}
let failures = 0
for (const locale of locales) {
  const catalog = JSON.parse(readFileSync(join(dir, locale + '.json'), 'utf8'))
  if (!catalog || typeof catalog !== 'object' || Array.isArray(catalog)) throw new Error('Invalid catalog: ' + locale)
  const missing = keys.filter(key => !Object.hasOwn(catalog, key) || typeof catalog[key] !== 'string' || !catalog[key].trim())
  const source = new Set(keys)
  const extra = Object.keys(catalog).filter(key => !source.has(key))
  const unchanged = keys.filter(key => catalog[key] === key)
  console.log(locale + ': ' + (keys.length - missing.length) + '/' + keys.length + ' nonempty entries; ' + unchanged.length + ' unchanged (review names/terms)')
  if (missing.length || extra.length) {
    console.error('Missing or empty:', missing, 'Unexpected:', extra)
    failures++
  }
}
if (failures) process.exitCode = 1
else console.log('All ten catalogs match the English reference. This does not establish route coverage or linguistic quality.')
