import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Github, Linkedin } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog'
import PrivacyPolicy from '../PrivacyPolicy'
import TermsOfService from '../TermsOfService'

const Footer = () => {
  const [openPrivacy, setOpenPrivacy] = useState(false)
  const [openTerms, setOpenTerms] = useState(false)

  return (
    <footer className="border-t border-[rgba(91,76,202,0.22)] bg-[var(--color-text)] text-white">
      <div className="app-container py-12">
        <div className="grid gap-8 md:grid-cols-[1.4fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg border border-white/20 bg-white">
                <img src="/IntelliHire-logo.jpeg" alt="IntelliHire logo" className="h-full w-full object-cover" />
              </div>
              <h3 className="text-lg font-bold text-white">IntelliHire</h3>
            </div>
            <p className="mt-3 max-w-md text-sm leading-6 text-white">
              Skills-first job matching for candidates building credible profiles
              and recruiters managing clearer shortlists.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-white">Quick links</h4>
            <div className="flex flex-col gap-2 text-sm">
              <Link to="/" className="text-white transition hover:translate-x-0.5 hover:text-white">Home</Link>
              <Link to="/jobs" className="text-white transition hover:translate-x-0.5 hover:text-white">Jobs</Link>
              <Link to="/browse" className="text-white transition hover:translate-x-0.5 hover:text-white">Browse</Link>
              <Link to="/aboutus" className="text-white transition hover:translate-x-0.5 hover:text-white">About</Link>
              <Link to="/contact" className="text-white transition hover:translate-x-0.5 hover:text-white">Contact</Link>
            </div>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-white">Legal & social</h4>
            <div className="flex flex-col gap-2 text-sm">
              <button onClick={() => setOpenPrivacy(true)} className="text-left text-white transition hover:translate-x-0.5 hover:text-white">Privacy Policy</button>
              <button onClick={() => setOpenTerms(true)} className="text-left text-white transition hover:translate-x-0.5 hover:text-white">Terms of Service</button>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/5 text-white transition hover:bg-white/12 hover:text-white">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/5 text-white transition hover:bg-white/12 hover:text-white">
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-white/15 pt-5 text-xs font-medium text-white">
          © {new Date().getFullYear()} IntelliHire. Built for candidate-first hiring.
        </div>
      </div>

      <Dialog open={openPrivacy} onOpenChange={setOpenPrivacy}>
        <DialogContent className="max-h-[90vh] w-[95vw] max-w-5xl overflow-y-auto border-white/10 bg-slate-950 text-white">
          <DialogHeader>
            <DialogTitle>Privacy Policy</DialogTitle>
          </DialogHeader>
          <PrivacyPolicy compact />
        </DialogContent>
      </Dialog>

      <Dialog open={openTerms} onOpenChange={setOpenTerms}>
        <DialogContent className="max-h-[90vh] w-[95vw] max-w-5xl overflow-y-auto border-white/10 bg-slate-950 text-white">
          <DialogHeader>
            <DialogTitle>Terms of Service</DialogTitle>
          </DialogHeader>
          <TermsOfService compact />
        </DialogContent>
      </Dialog>
    </footer>
  )
}

export default Footer
