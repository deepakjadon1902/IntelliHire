import { useEffect, useState } from 'react'
import Navbar from './shared/Navbar'
import { Avatar, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import {
  Briefcase,
  Contact,
  FileText,
  Mail,
  MessageSquareHeart,
  Pen,
  Sparkles,
  Star,
  Timer,
  TriangleAlert,
  User,
} from 'lucide-react'
import AppliedJobTable from './AppliedJobTable'
import UpdateProfileDialog from './UpdateProfileDialog'
import { useSelector } from 'react-redux'
import useGetAppliedJobs from '@/hooks/useGetAppliedJobs'
import { USER_API_END_POINT } from '@/utils/constant'
import axios from 'axios'
import Job from './Job'

const Profile = () => {
  useGetAppliedJobs()
  const [open, setOpen] = useState(false)
  const [savedJobs, setSavedJobs] = useState([])
  const [savedLoading, setSavedLoading] = useState(false)
  const { user } = useSelector(store => store.auth)
  const resumeUrl = user?.profile?.resumeFileId
    ? `${USER_API_END_POINT}/resume/me`
    : user?.profile?.resume || ''

  const normalizeLevel = (level) => {
    const value = (level || '').toLowerCase()
    if (value.includes('expert') || value.includes('elite')) return 'Elite'
    if (value.includes('advanced') || value.includes('pro')) return 'Pro'
    if (value.includes('intermediate')) return 'Intermediate'
    if (value.includes('beginner')) return 'Beginner'
    if (value.includes('listed')) return 'Beginner'
    return 'Beginner'
  }

  const levelStyles = {
    Beginner: 'border-emerald-400/30 text-emerald-200 bg-emerald-500/15',
    Intermediate: 'border-sky-400/30 text-sky-200 bg-sky-500/15',
    Pro: 'border-purple-400/30 text-purple-200 bg-purple-500/15',
    Elite: 'border-amber-300/40 text-amber-200 bg-amber-400/15',
  }

  useEffect(() => {
    const fetchSavedJobs = async () => {
      try {
        setSavedLoading(true)
        const res = await axios.get(`${USER_API_END_POINT}/saved-jobs`, {
          withCredentials: true,
        })
        if (res.data.success) {
          setSavedJobs(res.data.jobs || [])
        }
      } catch (error) {
        console.log(error)
      } finally {
        setSavedLoading(false)
      }
    }
    fetchSavedJobs()
  }, [user?.profile?.savedJobs?.length])

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#020617] text-white">
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top,_rgba(29,78,216,0.35),_rgba(2,6,23,0.8)_55%,_rgba(2,6,23,1)_100%)]" />
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(rgba(148,163,184,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.12) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <Navbar />

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16 space-y-10">
        <section className="grid lg:grid-cols-[1.25fr_0.75fr] gap-8 items-start">
          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-8 shadow-[0_24px_60px_rgba(2,6,23,0.55)]">
            <div className="flex flex-col sm:flex-row gap-6 sm:items-center">
              <div className="relative">
                <Avatar className="h-24 w-24 sm:h-28 sm:w-28 border-2 border-white/20 shadow-[0_12px_30px_rgba(2,6,23,0.6)]">
                  <AvatarImage
                    src={
                      user?.profile?.profilePhoto ||
                      'https://www.shutterstock.com/image-vector/circle-line-simple-design-logo-600nw-2174926871.jpg'
                    }
                    alt="profile"
                  />
                </Avatar>
                <div className="absolute -bottom-2 -right-2 h-9 w-9 rounded-full bg-[#1d4ed8] border-2 border-white/30 flex items-center justify-center shadow-lg">
                  <User className="w-4 h-4 text-white" />
                </div>
              </div>

              <div className="min-w-0">
                <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-white/70 border border-white/15 bg-white/5 rounded-full px-3 py-1">
                  Candidate Profile
                </div>
                <h1 className="mt-4 text-2xl sm:text-3xl font-semibold text-white">
                  {user?.fullname || 'Candidate Name'}
                </h1>
                <p className="text-sm sm:text-base text-white/70 mt-2">
                  {user?.profile?.headline ||
                    'Modern, skill-first profile built for high-signal hiring.'}
                </p>
              </div>
            </div>

            <p className="mt-6 text-sm sm:text-base text-white/80 leading-relaxed">
              {user?.profile?.bio ||
                'Passionate developer seeking growth-focused opportunities across modern web and product engineering teams.'}
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:items-center sm:flex-wrap">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80">
                <Mail className="w-4 h-4 text-blue-300" />
                <span className="truncate max-w-[220px]">{user?.email}</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80">
                <Contact className="w-4 h-4 text-emerald-300" />
                <span>{user?.phoneNumber || '+1 (555) 000-0000'}</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                onClick={() => setOpen(true)}
                className="h-11 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-[0_10px_30px_rgba(37,99,235,0.35)]"
              >
                <Pen className="w-4 h-4 mr-2" />
                Update Profile
              </Button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5">
              <div className="flex items-center gap-2 text-sm text-white/70">
                <Timer className="w-4 h-4 text-cyan-300" />
                Experience
              </div>
              <p className="mt-3 text-base font-semibold text-white">
                {user?.profile?.experience || 'Not listed'}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5">
              <div className="flex items-center gap-2 text-sm text-white/70">
                <Sparkles className="w-4 h-4 text-emerald-300" />
                Strengths
              </div>
              <p className="mt-3 text-base font-semibold text-white">
                {user?.profile?.strengths || 'Add key strengths in profile'}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5">
              <div className="flex items-center gap-2 text-sm text-white/70">
                <TriangleAlert className="w-4 h-4 text-amber-300" />
                Growth Areas
              </div>
              <p className="mt-3 text-base font-semibold text-white">
                {user?.profile?.weakness || 'Share improvement areas'}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5">
              <div className="flex items-center gap-2 text-sm text-white/70">
                <MessageSquareHeart className="w-4 h-4 text-blue-300" />
                Feedback
              </div>
              <p className="mt-3 text-base font-semibold text-white">
                {user?.profile?.feedback || 'Add feedback from reviews'}
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-8 shadow-[0_24px_60px_rgba(2,6,23,0.45)]">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-white">
                Skills & Expertise
              </h2>
              <p className="text-sm text-white/70">
                Highlight your strongest tools and the level you operate at.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs text-white/70 border border-white/10 bg-white/5 rounded-full px-3 py-1">
              <Star className="w-3.5 h-3.5 text-amber-300" />
              Verified skill stack
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {(user?.profile?.skillLevels?.length || user?.profile?.skills?.length) ? (
              (user.profile.skillLevels?.length
                ? user.profile.skillLevels
                : user.profile.skills.map((name) => ({ name, level: 'Beginner' }))
              ).map((item, index) => {
                const level = normalizeLevel(item?.level)
                const style = levelStyles[level] || levelStyles.Beginner
                return (
                  <div
                    key={index}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4"
                  >
                    <p className="text-sm font-semibold text-white truncate">
                      {item?.name || item}
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <span
                        className={`px-2.5 py-1 rounded-full border text-[11px] font-semibold ${style}`}
                      >
                        {level}
                      </span>
                      {item?.years ? (
                        <span className="text-[11px] text-white/60">
                          {item.years} yrs
                        </span>
                      ) : null}
                    </div>
                  </div>
                )
              })
            ) : (
              <div className="col-span-full rounded-2xl border border-white/10 bg-white/5 px-6 py-10 text-center">
                <Star className="w-10 h-10 text-white/40 mx-auto mb-3" />
                <p className="text-sm text-white/70">
                  Add skills to improve visibility to recruiters.
                </p>
              </div>
            )}
          </div>
        </section>

        <section className="grid lg:grid-cols-2 gap-8">
          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center">
                <FileText className="w-5 h-5 text-emerald-300" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Resume</h3>
                <p className="text-xs text-white/60">Your latest ATS-ready CV</p>
              </div>
            </div>

            {resumeUrl ? (
              <a
                target="_blank"
                rel="noreferrer"
                href={resumeUrl}
                className="block rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-5 py-4 hover:bg-emerald-500/20 transition"
              >
                <p className="text-sm font-semibold text-white truncate">
                  {user?.profile?.resumeOriginalName || 'Resume.pdf'}
                </p>
                <p className="text-xs text-emerald-200 mt-1">
                  Click to open in a new tab
                </p>
              </a>
            ) : (
              <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-8 text-center">
                <FileText className="w-10 h-10 text-white/40 mx-auto mb-3" />
                <p className="text-sm text-white/70">No resume uploaded yet.</p>
              </div>
            )}
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-blue-300" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Applied Jobs</h3>
                <p className="text-xs text-white/60">Track submissions</p>
              </div>
            </div>
            <AppliedJobTable />
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-white">
                Saved Jobs
              </h2>
              <p className="text-sm text-white/70">
                Roles you bookmarked to revisit later.
              </p>
            </div>
          </div>

          {savedLoading ? (
            <p className="text-sm text-white/70">Loading saved jobs...</p>
          ) : savedJobs.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-10 text-center">
              <p className="text-sm text-white/70">
                No saved jobs yet. Tap “Save For Later” on any job.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {savedJobs.map((job) => (
                <Job key={job?._id} job={job} />
              ))}
            </div>
          )}
        </section>
      </main>

      <UpdateProfileDialog open={open} setOpen={setOpen} />
    </div>
  )
}

export default Profile
