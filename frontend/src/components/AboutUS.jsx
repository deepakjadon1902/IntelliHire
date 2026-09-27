import React from 'react'
import Navbar from './shared/Navbar'
import Footer from './shared/Footer'
import { BarChart3, BrainCircuit, Shield, Sparkles } from 'lucide-react'
import FlipFadeText from './ui/flip-fade-text'

const pillars = [
  {
    title: 'Skills before labels',
    desc: 'Profiles highlight practical abilities, resumes, projects, and career-ready strengths instead of relying only on degrees or past titles.',
    icon: BrainCircuit,
  },
  {
    title: 'Clearer recruiter decisions',
    desc: 'Recruiters can review structured applications, compare fit signals, and move from job post to shortlist with less manual noise.',
    icon: BarChart3,
  },
  {
    title: 'Respectful workflows',
    desc: 'Candidate data, resumes, and application activity stay connected to the hiring workflow with role-based access and transparent use.',
    icon: Shield,
  },
]

const workflow = [
  'Candidates build a profile with skills, resume, experience, strengths, and saved roles.',
  'Recruiters publish focused job posts with role, location, salary, type, and requirements.',
  'IntelliHire keeps applications, resumes, and applicant review in one organized place.',
]

const AboutUS = () => {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-black">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <section className="relative overflow-hidden rounded-lg border border-[var(--color-border)] bg-white/80 p-8 sm:p-12">
          <div
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              backgroundImage: "url('/assets/brand/office-meeting.jpg')",
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-[#f5f4fb]/82" />
          <div className="relative">
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-black mb-4">
            <Sparkles className="w-4 h-4" />
            About IntelliHire
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
            Hiring works better when skills,
            <span className="block">context, and clarity meet.</span>
          </h1>
          <FlipFadeText
            words={['SKILLS', 'CONTEXT', 'CLARITY']}
            interval={2300}
            className="mt-3 justify-start"
            textClassName="text-3xl font-bold text-black sm:text-5xl"
            letterDuration={0.48}
            staggerDelay={0.075}
            exitStaggerDelay={0.035}
          />
          <p className="text-black max-w-3xl mt-6 text-base sm:text-lg leading-8">
            IntelliHire is a job matching and application management platform for
            candidates and recruiters. It turns profiles, resumes, job posts, and
            applications into a clearer hiring flow built around evidence and fit.
          </p>
          </div>
        </section>

        <section className="grid md:grid-cols-3 gap-5 mt-8">
          {pillars.map((item) => {
            const Icon = item.icon
            return (
              <article key={item.title} className="rounded-lg border border-[var(--color-border)] bg-white/80 p-6">
                <div className="w-12 h-12 rounded-xl bg-[rgba(91,76,202,0.12)] border border-[rgba(91,76,202,0.22)] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-black" />
                </div>
                <h2 className="text-xl font-semibold">{item.title}</h2>
                <p className="text-black mt-3 leading-7">{item.desc}</p>
              </article>
            )
          })}
        </section>

        <section className="mt-8 rounded-lg border border-[var(--color-border)] bg-white/80 p-6 sm:p-8">
          <p className="section-kicker">How the platform works</p>
          <h2 className="mt-2 text-2xl font-semibold text-black">Simple flow, stronger hiring signals</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {workflow.map((item, index) => (
              <div key={item} className="rounded-lg border border-[var(--color-border)] bg-[rgba(145,134,225,0.1)] p-4">
                <span className="text-xs font-semibold text-black">0{index + 1}</span>
                <p className="mt-2 text-sm leading-6 text-black">{item}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default AboutUS
