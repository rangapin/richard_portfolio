import { type Metadata } from 'next'

import { PageLayout } from '@/components/PageLayout'
import { TextLink } from '@/components/TextLink'

export const metadata: Metadata = {
  title: 'Richard Angapin - This site has been discontinued',
  description: 'This site has been discontinued and is no longer updated.',
}

export default function Home() {
  return (
    <PageLayout>
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
        This site has been discontinued
      </h1>
      <div className="mt-6 space-y-6 text-base leading-7 text-zinc-800 dark:text-zinc-300">
        <p>
          This was my portfolio. I&apos;m no longer maintaining it, and it will
          go offline when the domain expires.
        </p>
        <p>
          You can still find me on{' '}
          <TextLink href="https://github.com/rangapin">GitHub</TextLink> and{' '}
          <TextLink href="https://www.linkedin.com/in/rangapin/">
            LinkedIn
          </TextLink>
          , or by{' '}
          <TextLink href="mailto:richard.angapin@outlook.com">email</TextLink>.
        </p>
        <p>Thanks for stopping by.</p>
        <p>Richard Angapin</p>
      </div>
    </PageLayout>
  )
}
