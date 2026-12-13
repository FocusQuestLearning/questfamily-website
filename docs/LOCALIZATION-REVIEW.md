# The Quest Family multilingual review
Review branch: review/website-languages-2026-12-12. Do not merge or deploy without the owner approving.

## Existing catalogs
Ten non-English website catalogs (421 source keys each) plus the existing English page source. The runtime covers the nine explicit public routes in SiteLanguage.tsx. The selector remembers language on the same origin. These are machine-translated drafts, not a verified full-site translation; the current DOM matching cannot guarantee complete copy, SEO metadata, text within images, forms or dynamic/split strings.

## Reusable zero-runtime-cost workflow
1. Audit every public page and navigation state on the branch, including extended routes, FAQs, metadata, accessible labels, pricing and legal copy. Exclude private/user-generated content, journal text, accounts, checkout fields, form inputs, API keys and credentials.
2. Normalize candidate English strings and compare against scripts/site-language-source.json. Reuse existing exact keys only in matching context. Review ambiguous strings and preserve placeholders, domain names, product names, price currency, dates, and legal meaning.
3. Add new unique approved English keys to the source list. Translate only missing keys for the ten locales, after verifying remaining eligible credits and a conservative cost ceiling. Do not use runtime API calls or add a subscription.
4. Run node scripts/check-site-language-catalogs.mjs from the repository. Resolve missing/empty or unexpected keys. Review unchanged values (proper names can legitimately be identical).
5. Prefer React-level message lookup with stable semantic keys when extending integration. Avoid indiscriminate translation of private content or unsafe mutation of interactive UI. Test new routes explicitly before extending the existing allowlist.
6. Native-language review including French Canadian usage, privacy, pricing, refund terms and nature safety. Test navigation, reload, English fallback, responsive layout, keyboard and screen-reader accessibility. Test the desktop experiences separately from marketing pages.
7. Review with owner before opening production deployment or publishing anything. Back up source/dictionaries before edits; keep branch-only commits and an export.

## App review
Quietly Woven: Mindful-Journal. Sun & Fern: SummerQuest. First draft archives have 901 and 5,540 keys per app respectively, with English, fr-CA and es; more locale output must be recovered from the existing Cloud Shell job before any duplicate calls. Source index coverage is partial (87 mobile files), so it must not be described as complete desktop or app localization.
