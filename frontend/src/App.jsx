
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Login from './components/auth/Login'
import Signup from './components/auth/Signup'
import GoogleAuthCallback from './components/auth/GoogleAuthCallback'
import Home from './components/Home'
import Jobs from './components/Jobs'
import Browse from './components/Browse'
import Profile from './components/Profile'
import JobDescription from './components/JobDescription'
import AboutUS from './components/AboutUS'
import Contact from './components/Contact'
import PrivacyPolicy from './components/PrivacyPolicy'  // ✅ NEW: Privacy Policy
import TermsOfService from './components/TermsOfService'  // ✅ NEW: Terms of Service
import Companies from './components/admin/Companies'
import CompanyCreate from './components/admin/CompanyCreate'
import CompanySetup from './components/admin/CompanySetup'
import AdminJobs from "./components/admin/AdminJobs";
import PostJob from './components/admin/PostJob'
import Applicants from './components/admin/Applicants'
import ProtectedRoute from './components/admin/ProtectedRoute'

const appRouter = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/login', element: <Login /> },
  { path: '/signup', element: <Signup /> },
  { path: '/auth/google/callback', element: <GoogleAuthCallback /> },
  { path: "/jobs", element: <Jobs /> },
  { path: "/description/:id", element: <JobDescription /> },
  { path: "/browse", element: <Browse /> },
  { path: "/profile", element: <Profile /> },
  // ✅ PERFECTLY WORKING ROUTES
  { path: "/aboutus", element: <AboutUS /> },
  { path: "/contact", element: <Contact /> },
  // ✅ NEW LEGAL PAGES
  { path: "/privacy", element: <PrivacyPolicy /> },      // ✅ http://localhost:5173/privacy
  { path: "/terms", element: <TermsOfService /> },       // ✅ http://localhost:5173/terms
  // Admin routes
  { path: "/admin/companies", element: <ProtectedRoute><Companies/></ProtectedRoute> },
  { path: "/admin/companies/create", element: <ProtectedRoute><CompanyCreate/></ProtectedRoute> },
  { path: "/admin/companies/:id", element: <ProtectedRoute><CompanySetup/></ProtectedRoute> },
  { path: "/admin/jobs", element: <ProtectedRoute><AdminJobs/></ProtectedRoute> },
  { path: "/admin/jobs/create", element: <ProtectedRoute><PostJob/></ProtectedRoute> },
  { path: "/admin/jobs/:id/edit", element: <ProtectedRoute><PostJob/></ProtectedRoute> },
  { path: "/admin/jobs/:id/applicants", element: <ProtectedRoute><Applicants/></ProtectedRoute> },
])

function App() {
  return <RouterProvider router={appRouter} />
}

export default App
