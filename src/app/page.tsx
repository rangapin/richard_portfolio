import { type Metadata } from 'next'

import { PageLayout } from '@/components/PageLayout'
import { TextLink } from '@/components/TextLink'

export const metadata: Metadata = {
  title:
    'Richard Angapin - Homelab, networking, and Linux',
}

const projectGroups = [
  {
    label: 'Homelab',
    projects: [
      { name: 'Networking, Linux, and self-hosting', href: '/homelab' },
    ],
  },
  {
    label: 'Learning',
    projects: [
      { name: 'CCNA study notes', href: 'https://github.com/rangapin/ccna-notes' },
    ],
  },
  {
    label: 'Earlier work',
    projects: [
      { name: 'Software and automation projects', href: '/projects' },
    ],
  },
]

export default function Home() {
  return (
    <PageLayout>
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
        Richard Angapin
      </h1>
      <div className="mt-6 space-y-6 text-base leading-7 text-zinc-800 dark:text-zinc-300">
        <p>
          I&apos;m Richard, based in Gdynia, Poland. I&apos;m building a home
          lab to learn networking, Linux, and how to run my own services.
          This is where I document what I try, what breaks, and what I learn
          along the way.
        </p>
        <p>
          I bring fifteen years of customer and technical support experience
          across online gaming and SaaS. I&apos;m now building on that
          background with hands-on infrastructure work, starting with the
          CCNA. A little more <TextLink href="/about">about me</TextLink>.
          Outside of tech, I freedive.
        </p>
        <p>What I&apos;m working on:</p>
        <div className="space-y-5">
          {projectGroups.map((group) => (
            <div key={group.label}>
              <h2 className="text-xs font-semibold tracking-widest text-zinc-400 uppercase dark:text-zinc-500">
                {group.label}
              </h2>
              <ul className="mt-2 list-[square] space-y-2 pl-5 marker:text-zinc-400 dark:marker:text-zinc-600">
                {group.projects.map((project) => (
                  <li key={project.href}>
                    <TextLink href={project.href}>{project.name}</TextLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p>
          You can see <TextLink href="/uses">what I use</TextLink>, or find me
          on <TextLink href="https://github.com/rangapin">GitHub</TextLink> and{' '}
          <TextLink href="https://www.linkedin.com/in/rangapin/">
            LinkedIn
          </TextLink>
          .{' '}
          <TextLink href="mailto:richard.angapin@outlook.com">
            Reach out
          </TextLink>{' '}
          if you&apos;d like to work together.
        </p>
      </div>
    </PageLayout>
  )
}
