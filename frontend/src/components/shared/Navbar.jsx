import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { LogOut, Menu, User2, X } from 'lucide-react'
import axios from 'axios'
import { toast } from 'sonner'
import { USER_API_END_POINT } from '@/utils/constant'
import { setUser } from '@/redux/authSlice'

const Navbar = () => {
  const { user } = useSelector(store => store.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${USER_API_END_POINT}/logout`, {
        withCredentials: true,
      })
      if (res.data.success) {
        dispatch(setUser(null))
        navigate('/')
        toast.success(res.data.message || 'Logged out successfully')
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Logout failed')
    }
  }

  const navLinks = user?.role === 'recruiter'
    ? [
        { label: 'Companies', to: '/admin/companies' },
        { label: 'Jobs', to: '/admin/jobs' },
      ]
    : [
        { label: 'Home', to: '/' },
        { label: 'Jobs', to: '/jobs' },
        { label: 'Browse', to: '/browse' },
      ]

  const closeMobileMenu = () => setIsMobileMenuOpen(false)

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-transparent bg-transparent text-black">
      <div className="app-container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-3" onClick={closeMobileMenu}>
          <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-white">
            <img src="/IntelliHire-logo.jpeg" alt="IntelliHire logo" className="h-full w-full object-cover" />
          </span>
          <span className="text-lg font-bold tracking-normal">
            Intelli<span className="text-black">Hire</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} className="text-sm font-medium text-black transition hover:text-black">
                {link.label}
              </Link>
            ))}
          </div>

          {!user ? (
            <div className="flex items-center gap-2">
              <Link to="/login" className="rounded-lg px-4 py-2 text-sm font-semibold text-black transition hover:bg-[rgba(91,76,202,0.1)]">
                Login
              </Link>
              <Link to="/signup" className="rounded-lg bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#4f41bd]">
                Sign up
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              {user.role === 'employee' && (
                <Link to="/profile" className="inline-flex items-center gap-2 rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm font-medium text-black transition hover:bg-[rgba(91,76,202,0.1)]">
                  <User2 className="h-4 w-4" />
                  Profile
                </Link>
              )}
              <button
                onClick={logoutHandler}
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm font-medium text-black transition hover:bg-[rgba(91,76,202,0.1)]"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          )}
        </div>

        <button
          onClick={() => setIsMobileMenuOpen(prev => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-border)] text-black md:hidden"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="border-t border-[var(--color-border)] bg-white md:hidden">
          <div className="app-container space-y-2 py-4">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} onClick={closeMobileMenu} className="block rounded-lg px-3 py-3 text-sm font-medium text-black hover:bg-[rgba(91,76,202,0.1)]">
                {link.label}
              </Link>
            ))}

            {!user ? (
              <div className="grid grid-cols-2 gap-2 pt-2">
                <Link to="/login" onClick={closeMobileMenu} className="rounded-lg border border-[var(--color-border)] px-3 py-3 text-center text-sm font-semibold text-black">
                  Login
                </Link>
                <Link to="/signup" onClick={closeMobileMenu} className="rounded-lg bg-[var(--color-primary)] px-3 py-3 text-center text-sm font-semibold text-white">
                  Sign up
                </Link>
              </div>
            ) : (
              <div className="space-y-2 pt-2">
                {user.role === 'employee' && (
                  <Link to="/profile" onClick={closeMobileMenu} className="block rounded-lg border border-[var(--color-border)] px-3 py-3 text-sm font-medium text-black">
                    Profile
                  </Link>
                )}
                <button
                  onClick={() => {
                    closeMobileMenu()
                    logoutHandler()
                  }}
                  className="w-full rounded-lg border border-[var(--color-border)] px-3 py-3 text-left text-sm font-medium text-black"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
