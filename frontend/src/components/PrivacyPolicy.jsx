import React from 'react'
import { ShieldCheck } from 'lucide-react'

const PrivacyPolicy = ({ compact = false }) => {
  const wrapperClass = compact
    ? 'text-slate-100'
    : 'min-h-screen bg-[#05070f] text-slate-100 py-12'

  return (
    <div className={wrapperClass}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#0f172a] to-[#111827] p-6 sm:p-10 shadow-[0_20px_70px_rgba(0,0,0,0.45)]">
          <div className="flex items-center gap-3 mb-6">
            <ShieldCheck className="w-7 h-7 text-blue-300" />
            <h1 className="text-3xl sm:text-4xl font-bold">Privacy Policy</h1>
          </div>
          <p className="text-sm text-slate-300 mb-8">Effective date: February 27, 2026</p>

          <div className="space-y-7 text-sm sm:text-base leading-7 text-slate-200">
            <section>
              <h2 className="text-xl font-semibold text-white mb-2">1. What We Collect</h2>
              <p>We collect account details (name, email, phone), resume files, application data, and basic usage diagnostics so the platform works reliably and securely.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-2">2. How We Use Data</h2>
              <p>We use data to provide login, matching, ATS insights, profile improvements, and support. Our goal is clearer visibility for candidates and faster, fairer decisions for recruiters.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-2">3. Resume Processing</h2>
              <p>Resumes are parsed to extract skills, experience, and evidence signals. ATS scoring is generated from role requirements and resume context.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-2">4. Sharing</h2>
              <p>We do not sell personal data. Candidate information is visible only to authorized recruiters and admins within the application workflow.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-2">5. Security</h2>
              <p>We apply access control, authentication, and secure storage practices. No system is perfectly secure, but we continuously improve safeguards.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-2">6. Your Rights</h2>
              <p>You may request profile updates, corrections, and account deletion as allowed by applicable law and platform policy.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-2">7. Contact</h2>
              <p>For privacy concerns, contact the IntelliHire team through the Contact page.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PrivacyPolicy
