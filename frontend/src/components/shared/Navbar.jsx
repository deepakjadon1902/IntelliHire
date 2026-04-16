import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Briefcase, Home, LogOut, Menu, Search, User2, X } from 'lucide-react'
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

  const closeMobileMenu = () => setIsMobileMenuOpen(false)

  return (
    <nav className="relative bg-black border-b-2 border-gray-800 z-50">
      <div className="flex items-center justify-between mx-auto max-w-7xl h-16 sm:h-20 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-blue-900 to-blue-950 flex items-center justify-center border-2 border-blue-700 overflow-hidden">
            <img
              src="/IntelliHire-logo.jpeg"
              alt="IntelliHire logo"
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white">
            Intelli
            <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
              Hire
            </span>
          </h1>
        </Link>

        <div className="hidden md:flex items-center gap-10">
          <ul className="flex font-semibold items-center gap-6">
            {user?.role === 'recruiter' ? (
              <>
                <li>
                  <Link to="/admin/companies" className="text-gray-300 hover:text-blue-400 transition-colors flex items-center gap-2">
                    <Briefcase className="w-4 h-4" />
                    Companies
                  </Link>
                </li>
                <li>
                  <Link to="/admin/jobs" className="text-gray-300 hover:text-blue-400 transition-colors flex items-center gap-2">
                    <Search className="w-4 h-4" />
                    Jobs
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/" className="text-gray-300 hover:text-blue-400 transition-colors flex items-center gap-2">
                    <Home className="w-4 h-4" />
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/jobs" className="text-gray-300 hover:text-blue-400 transition-colors flex items-center gap-2">
                    <Briefcase className="w-4 h-4" />
                    Jobs
                  </Link>
                </li>
                <li>
                  <Link to="/browse" className="text-gray-300 hover:text-blue-400 transition-colors flex items-center gap-2">
                    <Search className="w-4 h-4" />
                    Browse
                  </Link>
                </li>
              </>
            )}
          </ul>

          {!user ? (
            <div className="flex items-center gap-3">
              <Link to="/login" className="px-5 py-2 rounded-xl bg-gray-800 text-white font-bold border-2 border-gray-700 text-sm">
                Login
              </Link>
              <Link to="/signup" className="px-5 py-2 rounded-xl bg-blue-900 text-white font-bold border-2 border-blue-700 text-sm">
                Signup
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              {user.role === 'employee' && (
                <Link to="/profile" className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-800 text-white border border-gray-700 text-sm">
                  <User2 className="w-4 h-4 text-blue-400" />
                  Profile
                </Link>
              )}
              <button
                onClick={logoutHandler}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-800 text-white border border-gray-700 text-sm"
              >
                <LogOut className="w-4 h-4 text-red-400" />
                Logout
              </button>
            </div>
          )}
        </div>

        <button
          onClick={() => setIsMobileMenuOpen(prev => !prev)}
          className="md:hidden w-10 h-10 rounded-xl bg-gray-800 border-2 border-gray-700 flex items-center justify-center"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-gray-900 border-b-2 border-gray-800">
          <div className="px-4 py-6 space-y-3">
            {user?.role === 'recruiter' ? (
              <>
                <Link to="/admin/companies" onClick={closeMobileMenu} className="block px-4 py-3 rounded-xl bg-gray-800 text-white">Companies</Link>
                <Link to="/admin/jobs" onClick={closeMobileMenu} className="block px-4 py-3 rounded-xl bg-gray-800 text-white">Jobs</Link>
              </>
            ) : (
              <>
                <Link to="/" onClick={closeMobileMenu} className="block px-4 py-3 rounded-xl bg-gray-800 text-white">Home</Link>
                <Link to="/jobs" onClick={closeMobileMenu} className="block px-4 py-3 rounded-xl bg-gray-800 text-white">Jobs</Link>
                <Link to="/browse" onClick={closeMobileMenu} className="block px-4 py-3 rounded-xl bg-gray-800 text-white">Browse</Link>
              </>
            )}

            {!user ? (
              <>
                <Link to="/login" onClick={closeMobileMenu} className="block px-4 py-3 rounded-xl bg-gray-800 text-white">Login</Link>
                <Link to="/signup" onClick={closeMobileMenu} className="block px-4 py-3 rounded-xl bg-blue-900 text-white">Signup</Link>
              </>
            ) : (
              <>
                {user.role === 'employee' && (
                  <Link to="/profile" onClick={closeMobileMenu} className="block px-4 py-3 rounded-xl bg-gray-800 text-white">Profile</Link>
                )}
                <button
                  onClick={() => {
                    closeMobileMenu()
                    logoutHandler()
                  }}
                  className="w-full text-left px-4 py-3 rounded-xl bg-gray-800 text-white"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
