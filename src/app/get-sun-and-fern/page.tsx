import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { AppleAppStoreComingSoon, GooglePlayButton } from '@/components/GooglePlayButton'
import { SUN_AND_FERN_GOOGLE_PLAY_URL } from '@/lib/constants'

// Enable only after the Canadian public listing resolves to Sun & Fern.
const APP_STORE_PUBLIC = true
const APP_STORE_URL = 'https://apps.apple.com/ca/app/sun-fern/id6798818268'

export const metadata: Metadata = {
  title: 'Get Sun & Fern | The Quest Family',
  description:
    'Open Sun & Fern in a desktop browser or download the app for Android, iPhone and iPad. Explore Canadian nature quests and keep a family Nature Journal.',
  alternates: { canonical: '/get-sun-and-fern/' },
  openGraph: {
    url: '/get-sun-and-fern/',
    title: 'Get Sun & Fern',
    description: 'Explore Canadian nature quests in your desktop browser or download Sun & Fern for Android, iPhone and iPad.',
    siteName: 'The Quest Family',
    type: 'website',
  },
}

export default function GetSunAndFernPage() {
  return (
    <article className="max-w-3xl mx-auto px-4 py-16 text-center" aria-label="Get Sun & Fern">
      <Image
        src="/images/icon-compass.webp"
        alt=""
        width={96}
        height={96}
        className="mx-auto mb-5 object-contain"
        priority
      />
      <span className="inline-block bg-amber/15 text-bark text-xs font-bold uppercase tracking-widest px-4 py-1 rounded-full mb-4">
        Desktop · Android · iPhone · iPad
      </span>

      <h1 className="font-display text-4xl md:text-5xl text-forest font-bold mb-4 leading-tight">
        Take Sun & Fern Outside
      </h1>

      <p className="text-bark text-lg leading-relaxed max-w-xl mx-auto mb-10">
        Explore Canadian quests and discoveries with Fennick, Aria, Birch, and Moss.
        Open the free adventures in your desktop browser or download the app for your next walk.
      </p>

      <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-4 mb-8">
        <a href="https://summerquest.netlify.app/"
          className="btn-outline min-h-14 inline-flex items-center justify-center px-6 py-3">
          Open free desktop app
        </a>
        <GooglePlayButton appName="Sun & Fern" href={SUN_AND_FERN_GOOGLE_PLAY_URL} />
        {APP_STORE_PUBLIC ? (
          <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer"
            aria-label="Download Sun & Fern on the Apple App Store (opens in a new tab)"
            className="btn-primary min-h-14 inline-flex items-center justify-center px-6 py-3">
            Download on the Apple App Store
          </a>
        ) : (
          <AppleAppStoreComingSoon
            appName="Sun & Fern"
            className="!border-forest/20 !bg-forest/5 !text-forest"
          />
        )}
      </div>

      <div className="nature-card bg-forest/5 border-forest/20 max-w-xl mx-auto mb-10 text-left">
        <h2 className="font-display text-xl font-bold text-forest mb-3">Free vs. Explorer Membership</h2>
        <div className="space-y-4 text-bark leading-relaxed">
          <p><strong className="text-forest">Start free.</strong> Try a selection of nature quests and discovery cards. Keep notes on what your family finds in the free Nature Journal.</p>
          <p><strong className="text-forest">Unlock Explorer.</strong> Get every nature quest across Canada and the full Discovery Library. Choose monthly or yearly for the same Explorer access.</p>
          <ul aria-label="Explorer Membership prices in Canada" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <li className="rounded-xl border border-forest/20 bg-cream p-4">
              <p className="text-sm font-bold text-forest">Monthly</p>
              <p><strong className="font-display text-2xl text-forest">CA$9.99</strong> / month</p>
            </li>
            <li className="rounded-xl border-2 border-forest bg-cream p-4">
              <p className="text-sm font-bold text-forest">Yearly</p>
              <p><strong className="font-display text-2xl text-forest">CA$79.99</strong> / year</p>
              <p className="mt-2 inline-block rounded-full bg-forest px-3 py-1 text-base font-bold text-cream">Save CA$39.89</p>
              <p className="mt-2 text-sm">Before tax versus 12 monthly payments (CA$119.88).</p>
            </li>
          </ul>
          <p className="text-sm">
            Canadian prices shown. On Android, iPhone and iPad, your store confirms the price,
            taxes and renewal terms. Manage or cancel mobile purchases in that store.
          </p>
          <p className="text-sm">
            On desktop, a parent signs in by email to buy Explorer. The browser checkout shows
            the total and renewal terms before payment. Use <em>Manage desktop membership</em> to
            manage or cancel. Desktop and mobile memberships are separate.
          </p>
        </div>
      </div>

      <p className="text-bark/70 text-sm leading-relaxed max-w-lg mx-auto mb-10">
        Desktop quests and the Nature Journal open without signing in. Your journal and trail progress stay in this browser.
      </p>

      {/* Secondary navigation */}
      <div className="mt-4 pt-8 border-t border-amber/20 flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/sun-and-fern/" className="btn-outline text-sm px-6 py-2">
          Learn About Sun & Fern
        </Link>
        <Link href="/support/" className="btn-outline text-sm px-6 py-2">
          Contact Support
        </Link>
      </div>
    </article>
  )
}
