import { type Metadata } from 'next'

import { PageLayout } from '@/components/PageLayout'
import { Prose } from '@/components/Prose'
import { TextLink } from '@/components/TextLink'


export const metadata: Metadata = {
  title: 'About',
  description:
    "Richard Angapin: customer and technical support experience, hands-on homelab learning, networking, and Linux.",
}

export default function About() {
  return (
    <PageLayout backHref="/" backLabel="Richard Angapin">
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
        I&apos;m Richard. I learn by building things and figuring out why
        they break.
      </h1>
      <Prose className="mt-8">
        <p>
          I&apos;m based in Gdynia, Poland, with fifteen years of customer and
          technical support experience across online gaming and SaaS.
          Troubleshooting, explaining problems clearly, and helping people
          through them have been a big part of my work.
        </p>
        <p>
          My focus now is networking and Linux. I&apos;m studying for the CCNA
          and using my home lab to put the theory into practice: configuring
          networks, working with virtual machines, and running my own services.
        </p>
        <p>
          I&apos;m considering two paths: NOC work towards network engineering,
          or Linux administration towards systems engineering, with the RHCSA
          as a possible next step. The CCNA comes first. Security is an interest
          I may explore further once those foundations are in place.
        </p>
        <p>
          This site is a record of that practical work as it develops. I&apos;ve
          also built software and automation projects, and outside of tech,
          I&apos;m a freediver.
        </p>
      </Prose>

      <h2 className="mt-16 text-sm font-semibold tracking-widest text-zinc-400 uppercase dark:text-zinc-500">
        Work
      </h2>
      <ul role="list" className="mt-5 space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
        <li className="flex justify-between gap-4">
          <span className="text-zinc-900 dark:text-zinc-100">Quable</span>
          <span>2023 — 2025</span>
        </li>
        <li className="flex justify-between gap-4">
          <span className="text-zinc-900 dark:text-zinc-100">ROI Hunter</span>
          <span>2022</span>
        </li>
        <li className="flex justify-between gap-4">
          <span className="text-zinc-900 dark:text-zinc-100">
            Run It Once Poker
          </span>
          <span>2019 — 2022</span>
        </li>
        <li className="flex justify-between gap-4">
          <span className="text-zinc-900 dark:text-zinc-100">PokerStars</span>
          <span>2010 — 2019</span>
        </li>
      </ul>

      <p className="mt-12 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
        Find me on{' '}
        <TextLink href="https://github.com/rangapin">GitHub</TextLink> and{' '}
        <TextLink href="https://www.linkedin.com/in/rangapin/">
          LinkedIn
        </TextLink>
        , email{' '}
        <TextLink href="mailto:richard.angapin@outlook.com">
          richard.angapin@outlook.com
        </TextLink>
        .
      </p>
    </PageLayout>
  )
}
