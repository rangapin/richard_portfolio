import { SimpleLayout } from '@/components/SimpleLayout'
import { TextLink } from '@/components/TextLink'

function ToolsSection({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section>
      <h2 className="text-sm font-semibold tracking-widest text-zinc-400 uppercase dark:text-zinc-500">
        {title}
      </h2>
      <ul role="list" className="mt-5 space-y-6">{children}</ul>
    </section>
  )
}

function Tool({
  title,
  href,
  children,
}: {
  title: string
  href?: string
  children: React.ReactNode
}) {
  return (
    <li>
      {href ? (
        <TextLink href={href}>{title}</TextLink>
      ) : (
        <span className="font-semibold text-zinc-900 dark:text-zinc-100">
          {title}
        </span>
      )}
      <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
        {children}
      </p>
    </li>
  )
}

export const metadata = {
  title: 'Uses',
  description: 'The hardware and software I use for my home lab and learning.',
}

export default function Uses() {
  return (
    <SimpleLayout
      title="Uses"
      intro="The hardware and software behind my home lab and day-to-day learning."
    >
      <div className="space-y-12">
        <ToolsSection title="Hardware">
          <Tool title="Dell XPS 15">
            My everyday Windows laptop for studying, managing the lab, and
            working on projects.
          </Tool>
          <Tool title="Dell XPS 13">
            My home lab machine for hands-on Linux and self-hosting practice.
          </Tool>
          <Tool title="UniFi Express">
            My home network router, with separate main, guest, and IoT networks.
          </Tool>
        </ToolsSection>
        <ToolsSection title="Lab and learning">
          <Tool title="Linux, Docker, and Proxmox">
            The tools I&apos;m learning through services, containers, virtual
            machines, and plenty of troubleshooting.
          </Tool>
          <Tool title="Immich and Uptime Kuma">
            Photo management and service monitoring as practical self-hosting
            projects.
          </Tool>
          <Tool title="Jeremy&apos;s IT Lab">
            The CCNA course I&apos;m following, alongside labs and revision.
          </Tool>
          <Tool title="Simplenote">
            Where I keep my study notes and explanations to revisit.
          </Tool>
        </ToolsSection>
        <ToolsSection title="Everyday tools">
          <Tool title="Claude Code and VS Code">
            For building small tools, working with code, and reviewing changes.
          </Tool>
          <Tool title="Wispr Flow" href="https://wisprflow.ai/">
            Voice dictation for drafting and working through ideas.
          </Tool>
        </ToolsSection>
      </div>
    </SimpleLayout>
  )
}
