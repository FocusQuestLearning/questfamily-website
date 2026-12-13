'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { translatePublic } from './translatePublic'

const routes = new Set(['/', '/sun-and-fern', '/get-sun-and-fern', '/quietly-woven',
  '/support', '/privacy', '/terms', '/quietly-woven/privacy', '/quietly-woven/terms'])
const languages = [
  ['en', 'English', 'Language', 'The apps are in English.'],
  ['fr-CA', 'Français (Canada)', 'Langue', 'Traduction automatique du site. Les applications sont en anglais.'],
  ['es', 'Español', 'Idioma', 'Traducción automática del sitio. Las aplicaciones están en inglés.'],
  ['de', 'Deutsch', 'Sprache', 'Maschinell übersetzte Website. Die Apps sind auf Englisch.'],
  ['ru', 'Русский', 'Язык', 'Машинный перевод сайта. Приложения доступны на английском языке.'],
  ['pt', 'Português', 'Idioma', 'Tradução automática do site. Os aplicativos estão em inglês.'],
  ['it', 'Italiano', 'Lingua', 'Traduzione automatica del sito. Le app sono in inglese.'],
  ['nl', 'Nederlands', 'Taal', 'Automatisch vertaalde website. De apps zijn in het Engels.'],
  ['pl', 'Polski', 'Język', 'Automatyczne tłumaczenie strony. Aplikacje są po angielsku.'],
  ['uk', 'Українська', 'Мова', 'Машинний переклад сайту. Застосунки доступні англійською мовою.'],
  ['ja', '日本語', '言語', 'このサイトは機械翻訳です。アプリは英語のみです。']
]
const preference = 'quest.website.language'
export default function SiteLanguage() {
  const path = usePathname()
  const enabled = routes.has(path.replace(/\/+$/, '') || '/')
  const [locale, setLocale] = useState('en')
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(preference)
      if (saved && languages.some(([code]) => code === saved)) setLocale(saved)
    } catch { /* Browsing without storage is supported. */ }
  }, [])

  function choose(code: string) {
    setFailed(false)
    setLocale(code)
    try { localStorage.setItem(preference, code) } catch { /* session only */ }
  }

  useEffect(() => {
    if (!enabled || locale === 'en') return
    const request = new AbortController()
    let restore: (() => void) | undefined
    fetch('/languages/' + locale + '.json', {signal: request.signal})
      .then(response => {
        if (!response.ok) throw new Error('Translation unavailable')
        return response.json()
      })
      .then(copy => {
        if (!request.signal.aborted) restore = translatePublic(copy, locale)
      })
      .catch(() => {
        if (!request.signal.aborted) {
          setLocale('en')
          setFailed(true)
        }
      })
    return () => {
      request.abort()
      restore?.()
    }
  }, [enabled, locale, path])

  if (!enabled) return null
  const [, , label, note] = languages.find(([code]) => locale === code)!
  return (
    <div lang={locale} className="bg-forest text-cream text-sm">
      <div className="max-w-5xl mx-auto px-4 py-2 flex flex-wrap items-center justify-end gap-3">
        <label htmlFor="site-language">{label}</label>
        <select id="site-language" className="bg-cream text-forest rounded px-2 py-2 max-w-full"
          value={locale} onChange={event => choose(event.target.value)}>
          {languages.map(([code, name]) => <option key={code} lang={code} value={code}>{name}</option>)}
        </select>
        {locale !== 'en' && <button type="button" lang="en" className="underline py-2"
          onClick={() => choose('en')}>English</button>}
        <span role="status">{failed ? 'Translation unavailable. Please try again.' : note}</span>
      </div>
    </div>
  )
}
