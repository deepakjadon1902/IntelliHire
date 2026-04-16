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
    <div className="min-h-screen bg-[#05070f] text-white">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#0b1220] p-8 sm:p-12 shadow-[0_30px_90px_rgba(0,0,0,0.45)]">
          <div
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              backgroundImage: "url('/assets/brand/teamwork-office.jpg')",
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-black/55" />
          <div className="relative">
          <h1 className="text-4xl sm:text-5xl font-bold">Lets Build the Best Hiring Experience</h1>
          <p className="text-slate-300 max-w-2xl mt-5 leading-8">
            We are here for candidates and recruiters. Share feedback, request features, or talk partnerships that make hiring more human and more accurate.
          </p>
          </div>
        </section>

        <section className="grid lg:grid-cols-2 gap-6 mt-8">
          <div className="rounded-2xl border border-white/10 bg-[#0b1324]/80 p-6">
            <h2 className="text-2xl font-semibold mb-5">Direct Team Line</h2>
            <div className="space-y-4 text-slate-200">
              <p className="flex items-start gap-3"><Mail className="w-5 h-5 mt-1 text-blue-300" /> deepak.jadon_cs22@gla.ac.in</p>
              <p className="flex items-start gap-3"><Mail className="w-5 h-5 mt-1 text-blue-300" /> alok.jadon_cs22@gla.ac.in</p>
              <p className="flex items-start gap-3"><MapPin className="w-5 h-5 mt-1 text-blue-300" /> GLA University, Mathura, Uttar Pradesh, India</p>
              <p className="flex items-start gap-3"><Phone className="w-5 h-5 mt-1 text-blue-300" /> Mon-Fri, 10:00 AM to 6:00 PM</p>
            </div>
          </div>

          <form onSubmit={onSubmit} className="rounded-2xl border border-white/10 bg-[#0b1324]/80 p-6">
            <h2 className="text-2xl font-semibold mb-5">Send a Message</h2>
            <div className="grid gap-4">
              <div className="relative">
                <User className="w-4 h-4 text-blue-300 absolute left-3 top-1/2 -translate-y-1/2" />
                <input className="h-11 w-full rounded-xl border border-white/20 bg-white/5 pl-10 pr-3 text-white placeholder:text-slate-400" placeholder="Full Name" required />
              </div>
              <div className="relative">
                <Mail className="w-4 h-4 text-blue-300 absolute left-3 top-1/2 -translate-y-1/2" />
                <input className="h-11 w-full rounded-xl border border-white/20 bg-white/5 pl-10 pr-3 text-white placeholder:text-slate-400" placeholder="Email" type="email" required />
              </div>
              <div className="relative">
                <Tag className="w-4 h-4 text-blue-300 absolute left-3 top-1/2 -translate-y-1/2" />
                <input className="h-11 w-full rounded-xl border border-white/20 bg-white/5 pl-10 pr-3 text-white placeholder:text-slate-400" placeholder="Subject" required />
              </div>
              <div className="relative">
                <MessageSquare className="w-4 h-4 text-blue-300 absolute left-3 top-3" />
                <textarea className="min-h-[120px] w-full rounded-xl border border-white/20 bg-white/5 pl-10 pr-3 py-2 text-white placeholder:text-slate-400" placeholder="Your message" required />
              </div>
              <button className="h-11 rounded-xl bg-blue-600 hover:bg-blue-700 font-semibold inline-flex items-center justify-center gap-2">
                <Send className="w-4 h-4" />
                Submit
              </button>
              {submitted && <p className="text-emerald-300 text-sm">Message sent. We will reach you soon.</p>}
            </div>
          </form>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Contact

