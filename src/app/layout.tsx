import { type Metadata } from 'next'
import { Newsreader } from 'next/font/google'

import { Providers } from '@/app/providers'

import '@/styles/tailwind.css'

const newsreader = Newsreader({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-newsreader',
})

export const metadata: Metadata = {
  title: {
    template: '%s - Richard Angapin',
    default: 'Richard Angapin - Homelab, networking, and Linux',
  },
  description:
    "I'm Richard, based in Gdynia, Poland. I document my home lab, networking and Linux practice, and progress towards the CCNA, building on fifteen years in customer and technical support.",
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  alternates: {
    types: {
      'application/rss+xml': `${process.env.NEXT_PUBLIC_SITE_URL}/feed.xml`,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-white font-serif text-zinc-900 dark:bg-zinc-950 dark:text-zinc-200">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
