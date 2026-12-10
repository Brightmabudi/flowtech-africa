import Hero            from '@frontend/components/Hero'
import Differentiators from '@frontend/components/Differentiators'
import About            from '@frontend/components/About'
import Services         from '@frontend/components/Services'
import TechStack        from '@frontend/components/TechStack'
import Solutions        from '@frontend/components/Solutions'
import HowWeWork        from '@frontend/components/HowWeWork'
import Industries       from '@frontend/components/Industries'
import Purpose          from '@frontend/components/Purpose'
import Offerings       from '@frontend/components/Offerings'
import CEOStatement     from '@frontend/components/CEOStatement'
import WhyChooseUs      from '@frontend/components/WhyChooseUs'
import FeaturedProjects from '@frontend/components/FeaturedProjects'
import CTA              from '@frontend/components/CTA'
import Contact          from '@frontend/components/Contact'
import Footer           from '@frontend/components/Footer'

// Sections below the hero are laid out and painted only when they approach the
// viewport (CSS content-visibility), which saves seconds of start-up work on
// phones. The numbers are approximate section heights so the scrollbar and
// in-page links (#offerings, #contact) stay accurate before a section renders.
function Deferred({ mobile, desktop, children }: { mobile: number; desktop: number; children: React.ReactNode }) {
  return (
    <div className="cv-auto" style={{ ['--cv-m' as string]: `${mobile}px`, ['--cv-d' as string]: `${desktop}px` } as React.CSSProperties}>
      {children}
    </div>
  )
}

export default function Home() {
  return (
    <main>
      <Hero />
      <Deferred mobile={2000} desktop={1300}><Differentiators /></Deferred>
      <Deferred mobile={1850} desktop={1200}><About /></Deferred>
      <Deferred mobile={2700} desktop={1300}><Services /></Deferred>
      <Deferred mobile={1650} desktop={1150}><Offerings /></Deferred>
      <Deferred mobile={2900} desktop={1400}><WhyChooseUs /></Deferred>
      <Deferred mobile={1200} desktop={850}><CEOStatement /></Deferred>
      <Deferred mobile={1500} desktop={900}><TechStack /></Deferred>
      <Deferred mobile={2300} desktop={1300}><Solutions /></Deferred>
      <Deferred mobile={1150} desktop={900}><HowWeWork /></Deferred>
      <Deferred mobile={2250} desktop={1100}><Industries /></Deferred>
      <Deferred mobile={2400} desktop={1300}><Purpose /></Deferred>
      <Deferred mobile={2000} desktop={1000}><FeaturedProjects /></Deferred>
      <Deferred mobile={700} desktop={600}><CTA /></Deferred>
      <Deferred mobile={2000} desktop={1500}><Contact /></Deferred>
      <Deferred mobile={1000} desktop={700}><Footer /></Deferred>
    </main>
  )
}
