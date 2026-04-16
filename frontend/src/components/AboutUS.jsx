import React from 'react'
import Navbar from './shared/Navbar'
import Footer from './shared/Footer'
import { BarChart3, BrainCircuit, Shield, Sparkles } from 'lucide-react'

const pillars = [
  {
    title: 'Candidate-First Clarity',
    desc: 'We spotlight evidence, projects, and real skills so talent is seen for what they can do, not just keywords.',
    icon: BrainCircuit,
  },
  {
    title: 'Faster, Fairer Hiring',
    desc: 'Recruiters get structured, comparable profiles that cut noise and speed up quality decisions.',
    icon: BarChart3,
  },
  {
    title: 'Trust by Design',
    desc: 'Clear privacy, verified workflows, and role-based access keep every profile safe and respected.',
    icon: Shield,
  },
]

const AboutUS = () => {
  return (
    <div className="min-h-screen bg-[#05070f] text-white">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#0b1220] p-8 sm:p-12 shadow-[0_30px_90px_rgba(0,0,0,0.45)]">
          <div
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              backgroundImage: "url('/assets/brand/office-meeting.jpg')",
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-black/55" />
          <div className="relative">
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-blue-300 mb-4">
            <Sparkles className="w-4 h-4" />
            About IntelliHire
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
            We Serve Candidates
            <span className="block text-blue-300">and Recruiters Equally Well</span>
          </h1>
          <p className="text-slate-300 max-w-3xl mt-6 text-base sm:text-lg leading-8">
            IntelliHire is built around a simple promise: candidates deserve visibility, and recruiters deserve clarity.
            We are different because we prioritize real proof of work, contextual skill signals, and transparent matching over vague keywords.
          </p>
          </div>
        </section>

        <section className="grid md:grid-cols-3 gap-5 mt-8">
          {pillars.map((item) => {
            const Icon = item.icon
            return (
              <article key={item.title} className="rounded-2xl border border-white/10 bg-[#0b1324]/80 p-6 shadow-[0_18px_50px_rgba(0,0,0,0.35)]">
                <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-400/30 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-blue-300" />
                </div>
                <h2 className="text-xl font-semibold">{item.title}</h2>
                <p className="text-slate-300 mt-3 leading-7">{item.desc}</p>
              </article>
            )
          })}
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default AboutUS
