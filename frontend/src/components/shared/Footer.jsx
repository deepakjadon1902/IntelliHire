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
    <footer className="bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-blue-700/20 border border-blue-500/30 flex items-center justify-center overflow-hidden">
                <img
                  src="/IntelliHire-logo.jpeg"
                  alt="IntelliHire logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-white">IntelliHire</h3>
            </div>
            <p className="text-slate-300 mt-3 text-sm leading-6">
              We put candidates first with skill‑based visibility, and give recruiters clearer, faster shortlists. We are different because we serve with transparency, precision, and respect for every application.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <div className="flex flex-col gap-2 text-sm">
              <Link to="/" className="text-slate-300 hover:text-white">Home</Link>
              <Link to="/jobs" className="text-slate-300 hover:text-white">Jobs</Link>
              <Link to="/browse" className="text-slate-300 hover:text-white">Browse</Link>
              <Link to="/aboutus" className="text-slate-300 hover:text-white">About Us</Link>
              <Link to="/contact" className="text-slate-300 hover:text-white">Contact</Link>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Legal & Social</h4>
            <div className="flex flex-col gap-2 text-sm">
              <button onClick={() => setOpenPrivacy(true)} className="text-left text-slate-300 hover:text-white">Privacy Policy</button>
              <button onClick={() => setOpenTerms(true)} className="text-left text-slate-300 hover:text-white">Terms of Service</button>
            </div>
            <div className="flex items-center gap-3 mt-4">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-lg border border-white/20 text-slate-300 hover:text-white flex items-center justify-center">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-lg border border-white/20 text-slate-300 hover:text-white flex items-center justify-center">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-5 text-xs text-slate-400">
          (c) {new Date().getFullYear()} IntelliHire - Built for candidate-first hiring
        </div>
      </div>

      <Dialog open={openPrivacy} onOpenChange={setOpenPrivacy}>
        <DialogContent className="w-[95vw] max-w-5xl max-h-[90vh] overflow-y-auto border-white/10 bg-[#060913] text-white">
          <DialogHeader>
            <DialogTitle>Privacy Policy</DialogTitle>
          </DialogHeader>
          <PrivacyPolicy compact />
        </DialogContent>
      </Dialog>

      <Dialog open={openTerms} onOpenChange={setOpenTerms}>
        <DialogContent className="w-[95vw] max-w-5xl max-h-[90vh] overflow-y-auto border-white/10 bg-[#060913] text-white">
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

