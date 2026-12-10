import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import Footer from '@frontend/components/Footer'
import { Container, Section } from '@frontend/components/ui/Container'

// POPIA-aligned privacy policy. Content reflects what this website actually
// collects and where it is stored; keep it in step with any new forms, cookies,
// analytics or service providers.
export const PRIVACY_LAST_UPDATED = '10 December 2026'

const INFO_OFFICER = {
  name: 'Michelle Fanoe',
  email: 'michellef@flowtech.africa',
  phone: '012 881 1930',
}

const SECTIONS: { id: string; title: string; body: React.ReactNode }[] = [
  {
    id: 'who-we-are',
    title: 'Who we are',
    body: (
      <>
        <p>
          FlowTech Africa (Pty) Ltd (&ldquo;FlowTech&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is a South African ICT company based at
          Block H, 92 Haymeadow Cres, Faerie Glen, Pretoria, 0081. We are the responsible party for the personal information
          described in this policy.
        </p>
        <p>
          This policy explains what personal information we collect through this website and when you deal with us, why we
          collect it, and the rights you have under the Protection of Personal Information Act, 2013 (POPIA).
        </p>
      </>
    ),
  },
  {
    id: 'what-we-collect',
    title: 'Information we collect',
    body: (
      <>
        <ul>
          <li>
            <strong>Enquiries.</strong> When you use our contact form we collect your first and last name, email address,
            phone number (optional), company size, the service you are interested in, and your message.
          </li>
          <li>
            <strong>Job applications.</strong> When you email us your CV we receive the CV and anything you include with it,
            such as your contact details, work history, qualifications and references.
          </li>
          <li>
            <strong>Client portal and staff accounts.</strong> If you have an account, we hold your name, email address,
            organisation, sign-in details (your password is stored only in encrypted, hashed form), and the documents,
            registration requests and billing records linked to your account.
          </li>
          <li>
            <strong>Technical information.</strong> Like most websites, our web server automatically records your IP address,
            browser type, the pages you request and the date and time, to keep the site secure and working.
          </li>
        </ul>
        <p>We only ask for what we need. Please don&apos;t send us special personal information (for example health or ID numbers) unless we ask for it.</p>
      </>
    ),
  },
  {
    id: 'how-we-use',
    title: 'How we use your information',
    body: (
      <ul>
        <li>To respond to your enquiry, prepare quotes and proposals, and arrange Discovery Workshops.</li>
        <li>To consider your application for a current or future role at FlowTech.</li>
        <li>To provide and manage the services, documents and billing in your client account.</li>
        <li>To keep our website, systems and your information secure, and to prevent fraud or misuse.</li>
        <li>To meet our legal, tax and regulatory obligations.</li>
      </ul>
    ),
  },
  {
    id: 'legal-basis',
    title: 'Why we are allowed to process it',
    body: (
      <p>
        Under section 11 of POPIA we process your information because you have given us consent (for example by submitting
        an enquiry or sending your CV), because it is needed to enter into or perform a contract with you, because we have a
        legitimate interest in running and protecting our business, or because the law requires it. You may withdraw your
        consent at any time; this does not affect processing that already took place.
      </p>
    ),
  },
  {
    id: 'sharing',
    title: 'Who we share it with',
    body: (
      <>
        <p>We do not sell or rent your personal information. We share it only with:</p>
        <ul>
          <li>
            <strong>Service providers who act for us</strong> (&ldquo;operators&rdquo; under POPIA), such as our database
            hosting provider, our email provider, and the infrastructure that hosts this website. They may use your
            information only to provide their service to us and must keep it secure and confidential.
          </li>
          <li><strong>Our professional advisers</strong>, such as auditors and lawyers, where needed.</li>
          <li><strong>Authorities</strong>, where we are legally required to.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'cross-border',
    title: 'Information stored outside South Africa',
    body: (
      <p>
        Our website database is hosted by a cloud provider in the European Union (Ireland), and our email services may store
        information in other countries. As permitted by section 72 of POPIA, we only use providers in countries, or under
        agreements, that give your information a level of protection substantially similar to POPIA. The EU&apos;s General Data
        Protection Regulation (GDPR) provides such protection.
      </p>
    ),
  },
  {
    id: 'security',
    title: 'How we protect it',
    body: (
      <p>
        We use appropriate technical and organisational measures to protect your information, including encrypted (HTTPS)
        connections, hashed passwords, restricting access to authorised staff only (CVs and enquiries are visible only to
        signed-in administrators), and choosing reputable service providers. If we become aware of a security compromise
        that affects your information, we will notify you and the Information Regulator as POPIA requires.
      </p>
    ),
  },
  {
    id: 'retention',
    title: 'How long we keep it',
    body: (
      <ul>
        <li><strong>Enquiries:</strong> for as long as needed to respond and follow up, and then for up to 2 years as a business record, unless you become a client.</li>
        <li><strong>CVs and applications:</strong> for up to 12 months so we can consider you for future roles, unless you ask us to delete them sooner.</li>
        <li><strong>Client records:</strong> for the duration of our relationship and afterwards for as long as tax and company law requires (generally 5 years).</li>
        <li><strong>Server logs:</strong> for a limited period, typically no longer than 90 days.</li>
      </ul>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies',
    body: (
      <p>
        This website does not use advertising or tracking cookies, and we do not use third-party analytics. We set one
        essential cookie only when you sign in to the client portal or staff dashboard; it keeps you signed in and is removed
        when you sign out or it expires. Because it is strictly necessary, it does not require consent.
      </p>
    ),
  },
  {
    id: 'your-rights',
    title: 'Your rights',
    body: (
      <>
        <p>Under POPIA you have the right to:</p>
        <ul>
          <li>ask whether we hold personal information about you, and request a copy of it;</li>
          <li>ask us to correct, update or delete information that is inaccurate, out of date, excessive or unlawfully obtained;</li>
          <li>object to us processing your information, or withdraw your consent;</li>
          <li>object to direct marketing at any time; and</li>
          <li>lodge a complaint with the Information Regulator.</li>
        </ul>
        <p>
          To exercise any of these rights, contact our Information Officer (below). We may need to confirm your identity
          before acting on a request. Requests for records can also be made under the Promotion of Access to Information Act
          (PAIA); our PAIA manual is available on request.
        </p>
      </>
    ),
  },
  {
    id: 'children',
    title: 'Children',
    body: <p>Our services are aimed at businesses. We do not knowingly collect personal information from children under 18.</p>,
  },
  {
    id: 'contact',
    title: 'Information Officer and complaints',
    body: (
      <>
        <p>For any privacy question, request or complaint, please contact our Information Officer:</p>
        <p className="!mt-3 rounded-card border border-brand-600/10 bg-ink-50 px-5 py-4 not-italic">
          <strong className="text-ink-950">{INFO_OFFICER.name}</strong>, Information Officer<br />
          Email: <a href={`mailto:${INFO_OFFICER.email}?subject=Privacy%20request`}>{INFO_OFFICER.email}</a><br />
          Phone: <a href={`tel:${INFO_OFFICER.phone.replace(/\s/g, '')}`}>{INFO_OFFICER.phone}</a><br />
          Block H, 92 Haymeadow Cres, Faerie Glen, Pretoria, 0081
        </p>
        <p>
          If you are not satisfied with our response, you may complain to the Information Regulator (South Africa):{' '}
          <a href="https://inforegulator.org.za" target="_blank" rel="noopener noreferrer">inforegulator.org.za</a>,{' '}
          <a href="mailto:POPIAComplaints@inforegulator.org.za">POPIAComplaints@inforegulator.org.za</a>.
        </p>
      </>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: <p>We may update this policy from time to time. The latest version will always be on this page, with the date it was last updated.</p>,
  },
]

export default function PrivacyView() {
  return (
    <main className="min-h-screen bg-white">
      <Section className="!py-0 !pb-6 !pt-24 sm:!pt-28">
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
          <div className="mx-auto max-w-3xl">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-600/25 bg-brand-600/10 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-brand-600">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-600" />
              POPIA
            </span>
            <h1 className="mb-4 font-display text-[clamp(2.2rem,5vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-ink-950">
              Privacy Policy
            </h1>
            <p className="mb-10 text-sm text-ink-400">Last updated: {PRIVACY_LAST_UPDATED}</p>

            <nav aria-label="On this page" className="mb-12 rounded-card border border-brand-600/10 bg-ink-50 p-6">
              <p className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-brand-600">On this page</p>
              <ol className="grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
                {SECTIONS.map((s, i) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="text-ink-700 transition-colors hover:text-brand-600">
                      {i + 1}. {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="flex flex-col gap-10">
              {SECTIONS.map((s, i) => (
                <section key={s.id} id={s.id} className="scroll-mt-28">
                  <h2 className="mb-3 font-display text-xl font-bold tracking-tight text-ink-950 sm:text-2xl">
                    {i + 1}. {s.title}
                  </h2>
                  <div className="space-y-3 text-[15px] leading-relaxed text-ink-500 [&_a]:font-medium [&_a]:text-brand-600 [&_a:hover]:underline [&_li]:pl-1 [&_strong]:text-ink-700 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                    {s.body}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Footer />
    </main>
  )
}
