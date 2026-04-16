import React from 'react'
import { FileCheck2 } from 'lucide-react'

const TermsOfService = ({ compact = false }) => {
  const wrapperClass = compact
    ? 'text-slate-100'
    : 'min-h-screen bg-[#05070f] text-slate-100 py-12'

  return (
    <div className={wrapperClass}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#0f172a] to-[#111827] p-6 sm:p-10 shadow-[0_20px_70px_rgba(0,0,0,0.45)]">
          <div className="flex items-center gap-3 mb-6">
            <FileCheck2 className="w-7 h-7 text-blue-300" />
            <h1 className="text-3xl sm:text-4xl font-bold">Terms of Service</h1>
          </div>
          <p className="text-sm text-slate-300 mb-8">Effective date: February 27, 2026</p>

          <div className="space-y-7 text-sm sm:text-base leading-7 text-slate-200">
            <section>
              <h2 className="text-xl font-semibold text-white mb-2">1. Acceptance</h2>
              <p>By using IntelliHire, you agree to these terms. If you do not agree, please do not use the service.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-2">2. Account Responsibility</h2>
              <p>You are responsible for accurate account information and for maintaining account security.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-2">3. Acceptable Use</h2>
              <p>Users must not upload unlawful content, misuse candidate data, bypass security controls, or abuse platform features.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-2">4. Resume and ATS Processing</h2>
              <p>By uploading documents, you allow automated analysis for insights and scoring. Results are informational and not legal hiring advice.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-2">5. Service Availability</h2>
              <p>We aim for reliable operation but do not guarantee uninterrupted service. Features may change as the platform evolves.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-2">6. Limitation of Liability</h2>
              <p>IntelliHire is a platform. Hiring decisions remain the responsibility of users and organizations.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white mb-2">7. Changes to Terms</h2>
              <p>Terms may be updated. Continued use after updates means acceptance of revised terms.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TermsOfService
