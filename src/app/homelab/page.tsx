import { type Metadata } from 'next'

import { SimpleLayout } from '@/components/SimpleLayout'
import { Prose } from '@/components/Prose'
import { TextLink } from '@/components/TextLink'

export const metadata: Metadata = {
  title: 'Homelab',
  description: 'Hands-on networking, Linux, virtualisation, and self-hosting practice while studying for the CCNA.',
}

export default function Homelab() {
  return (
    <SimpleLayout
      title="Homelab"
      intro="A place to put the theory into practice. The lab is a work in progress, and so is this page."
    >
      <Prose>
        <h2>Networking</h2>
        <p>
          CCNA is my current priority. I&apos;m studying subnetting, switching,
          VLANs, and routing, alongside configuring my UniFi home network with
          separate main, guest, and IoT networks.
        </p>
        <h2>Linux and virtualisation</h2>
        <p>
          I&apos;m using Linux, Docker, and Proxmox to learn how services and
          virtual machines fit together. Getting the setup working and
          troubleshooting it are part of the practice.
        </p>
        <h2>Self-hosting</h2>
        <p>
          My experiments include Immich for photos and Uptime Kuma for
          monitoring, along with backups and moving data between machines.
          I&apos;ll add short write-ups as the lab develops.
        </p>
        <p>
          My <TextLink href="https://github.com/rangapin/ccna-notes">CCNA notes</TextLink>
          {' '}are on GitHub. You can also see <TextLink href="/uses">what I use</TextLink>.
        </p>
      </Prose>
    </SimpleLayout>
  )
}
