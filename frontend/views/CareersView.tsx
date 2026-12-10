'use client'

import { motion } from 'framer-motion'
import { ArrowLeft, MapPin, Briefcase, Send, FileText, Mail, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'
import Footer from '@frontend/components/Footer'
import { Container, Section } from '@frontend/components/ui/Container'
import Button from '@frontend/components/ui/Button'

// Candidates email their CV directly; there is no vacancy list on this page.
const CAREERS_EMAIL = 'michellef@flowtech.africa'
const CV_MAILTO = `mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent('CV Submission — FlowTech Africa')}&body=${encodeURIComponent(
  'Hi FlowTech Africa team,\n\nPlease find my CV attached.\n\nName:\nPhone:\nArea of interest:\n\nKind regards,',
)}`

const TIPS = [
  'Attach your CV as a PDF or Word document',
  'Mention the kind of role or area you are interested in',
  'Include a phone number we can reach you on',
]

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-white">

      <Section className="!py-0 !pb-10 !pt-24 sm:!pt-28">
        <Container>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-control text-[13px] text-ink-400 transition-colors hover:text-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to FlowTech Africa
          </Link>
        </Container>
      </Section>

      <Section className="!pt-6">
        <Container>
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-600/25 bg-brand-600/10 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-brand-600">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-600" />
              Careers
            </span>
            <h1 className="mb-5 font-display text-[clamp(2.2rem,6vw,4.5rem)] font-bold leading-[1.08] tracking-tight text-ink-950">
              Build the future of<br />
              <span className="bg-gradient-to-r from-brand-600 to-sky-500 bg-clip-text text-transparent">African technology</span>
            </h1>
            <p className="mb-8 max-w-xl text-[clamp(15px,2vw,18px)] leading-relaxed text-ink-500">
              FlowTech Africa is a proudly South African ICT company with over 20 years of experience. Join a team that powers enterprise digital transformation across the continent.
            </p>
            <div className="flex flex-wrap gap-3">
              {[
                { label: 'Pretoria HQ', icon: <MapPin size={13} /> },
                { label: 'B-BBEE Level 1', icon: <Briefcase size={13} /> },
              ].map(({ label, icon }) => (
                <span key={label} className="inline-flex items-center gap-1.5 rounded-full border border-brand-600/15 bg-ink-100 px-3.5 py-1.5 text-xs font-medium text-ink-700">
                  <span aria-hidden="true" className="text-brand-600">{icon}</span> {label}
                </span>
              ))}
            </div>
          </motion.div>
        </Container>
      </Section>

      <Section className="!pt-0">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="grid gap-8 rounded-panel border border-brand-600/10 bg-ink-100 p-7 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:items-center"
          >
            <div>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-control bg-brand-600/10 text-brand-600" aria-hidden="true">
                <FileText size={22} />
              </div>
              <h2 className="mb-3 font-display text-2xl font-bold tracking-tight text-ink-950 sm:text-3xl">Send us your CV</h2>
              <p className="mb-6 max-w-lg text-[15px] leading-relaxed text-ink-500">
                We&apos;re always looking for exceptional talent. Email your CV to our team and we&apos;ll be in touch when a suitable opportunity opens up.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Button href={CV_MAILTO} size="lg" icon={<Send size={16} />}>
                  Email Your CV
                </Button>
                <a
                  href={`mailto:${CAREERS_EMAIL}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-accent-600"
                >
                  <Mail size={15} aria-hidden="true" /> {CAREERS_EMAIL}
                </a>
              </div>
            </div>

            <ul className="flex flex-col gap-3 rounded-card border border-brand-600/10 bg-white p-6">
              <li className="mb-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-accent-600">Before you send</li>
              {TIPS.map(tip => (
                <li key={tip} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-700">
                  <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0 text-brand-600" aria-hidden="true" />
                  {tip}
                </li>
              ))}
              <li className="mt-2 border-t border-brand-600/10 pt-3 text-xs leading-relaxed text-ink-400">
                We keep CVs for up to 12 months to consider you for future roles. See our{' '}
                <Link href="/privacy" className="font-medium text-brand-600 hover:underline">Privacy Policy</Link>.
              </li>
            </ul>
          </motion.div>
        </Container>
      </Section>

      <Footer />
    </main>
  )
}
