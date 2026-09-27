import React, { useState } from 'react'
import Navbar from './shared/Navbar'
import Footer from './shared/Footer'
import { Mail, MapPin, Phone, Send, User, Tag, MessageSquare } from 'lucide-react'

const Contact = () => {
  const [submitted, setSubmitted] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 2500)
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-black">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <section className="relative overflow-hidden rounded-lg border border-[var(--color-border)] bg-white/80 p-8 sm:p-12">
          <div
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              backgroundImage: "url('/assets/brand/teamwork-office.jpg')",
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-[#f5f4fb]/82" />
          <div className="relative">
          <h1 className="text-4xl sm:text-5xl font-bold">Let&apos;s build a clearer hiring experience</h1>
          <p className="text-black max-w-2xl mt-5 leading-8">
            Reach out for candidate profile help, recruiter workflow questions,
            job-post feedback, resume upload issues, or partnership ideas.
          </p>
          </div>
        </section>

        <section className="grid lg:grid-cols-2 gap-6 mt-8">
          <div className="rounded-lg border border-[var(--color-border)] bg-white/80 p-6">
            <h2 className="text-2xl font-semibold mb-5">Direct team line</h2>
            <div className="space-y-4 text-black">
              <p className="flex items-start gap-3"><Mail className="w-5 h-5 mt-1 text-black" /> deepak.jadon_cs22@gla.ac.in</p>
              <p className="flex items-start gap-3"><Mail className="w-5 h-5 mt-1 text-black" /> alok.jadon_cs22@gla.ac.in</p>
              <p className="flex items-start gap-3"><MapPin className="w-5 h-5 mt-1 text-black" /> GLA University, Mathura, Uttar Pradesh, India</p>
              <p className="flex items-start gap-3"><Phone className="w-5 h-5 mt-1 text-black" /> Mon-Fri, 10:00 AM to 6:00 PM</p>
            </div>
            <div className="mt-6 rounded-lg border border-[var(--color-border)] bg-[rgba(145,134,225,0.1)] p-4">
              <h3 className="text-sm font-semibold text-black">Best for</h3>
              <p className="mt-2 text-sm leading-6 text-black">
                Account access, recruiter onboarding, job posting quality, resume
                parsing questions, application status issues, and product feedback.
              </p>
            </div>
          </div>

          <form onSubmit={onSubmit} className="rounded-lg border border-[var(--color-border)] bg-white/80 p-6">
            <h2 className="text-2xl font-semibold mb-2">Send a message</h2>
            <p className="mb-5 text-sm leading-6 text-black">
              Include your role, email, and a short description so the team can route your request quickly.
            </p>
            <div className="grid gap-4">
              <div className="relative">
                <User className="w-4 h-4 text-black absolute left-3 top-1/2 -translate-y-1/2" />
                <input className="h-11 w-full rounded-xl border border-[var(--color-border)] bg-white pl-10 pr-3 text-black placeholder:text-black" placeholder="Full Name" required />
              </div>
              <div className="relative">
                <Mail className="w-4 h-4 text-black absolute left-3 top-1/2 -translate-y-1/2" />
                <input className="h-11 w-full rounded-xl border border-[var(--color-border)] bg-white pl-10 pr-3 text-black placeholder:text-black" placeholder="Email" type="email" required />
              </div>
              <div className="relative">
                <Tag className="w-4 h-4 text-black absolute left-3 top-1/2 -translate-y-1/2" />
                <input className="h-11 w-full rounded-xl border border-[var(--color-border)] bg-white pl-10 pr-3 text-black placeholder:text-black" placeholder="Subject" required />
              </div>
              <div className="relative">
                <MessageSquare className="w-4 h-4 text-black absolute left-3 top-3" />
                <textarea className="min-h-[120px] w-full rounded-xl border border-[var(--color-border)] bg-white pl-10 pr-3 py-2 text-black placeholder:text-black" placeholder="Your message" required />
              </div>
              <button className="h-11 rounded-xl bg-[var(--color-primary)] hover:bg-[#4f41bd] text-white font-semibold inline-flex items-center justify-center gap-2">
                <Send className="w-4 h-4" />
                Submit
              </button>
              {submitted && <p className="text-black text-sm">Message sent. We will reach you soon.</p>}
            </div>
          </form>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Contact

