import React, { useEffect } from 'react'
import Navbar from './shared/Navbar'
import Job from './Job'
import { useDispatch, useSelector } from 'react-redux'
import { setSearchedQuery } from '@/redux/jobSlice'
import useGetAllJobs from '@/hooks/useGetAllJobs'
import { Sparkles } from 'lucide-react'

const Browse = () => {
  useGetAllJobs()
  const { allJobs } = useSelector(store => store.job)
  const dispatch = useDispatch()

  useEffect(() => {
    return () => {
      dispatch(setSearchedQuery(''))
    }
  }, [dispatch])

  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col">
      <Navbar />

      <div className="relative flex-1 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 -z-20 opacity-75"
          style={{
            backgroundImage: "url('/assets/brand/browse-tech-4k.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        {/* background blobs matching auth pages, with red/green accents */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(29,78,216,0.5)_0,_rgba(2,6,23,0.55)_45%,_rgba(0,0,0,0.75)_100%)] -z-10" />
        <div className="pointer-events-none absolute -top-32 right-[-10%] h-60 w-60 rounded-full bg-[#1d4ed8] blur-3xl opacity-30 -z-10" />
        <div className="pointer-events-none absolute -bottom-32 left-[-10%] h-60 w-60 rounded-full bg-emerald-500 blur-3xl opacity-25 -z-10" />
        <div className="pointer-events-none absolute top-1/2 -translate-y-1/2 right-1/4 h-40 w-40 rounded-full bg-red-500 blur-3xl opacity-20 -z-10" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          {/* header */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-white/70 border border-white/10 bg-white/5 rounded-full px-3 py-1">
                <Sparkles className="w-3.5 h-3.5 text-blue-300" />
                matched roles
              </div>
              <h1 className="text-2xl sm:text-3xl font-semibold text-white">
                Your best matches
              </h1>
              <p className="text-xs sm:text-sm text-slate-300">
                Showing{' '}
                <span className="text-emerald-400 font-medium">
                  {allJobs.length}
                </span>{' '}
                roles aligned with your search.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs text-slate-300 bg-white/5 border border-white/10 rounded-full px-3 py-1 backdrop-blur-lg">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>Verified openings</span>
              <span className="h-2 w-2 rounded-full bg-red-500 ml-3" />
              <span>Act fast</span>
            </div>
          </div>

          {/* grid of jobs */}
          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-3
              gap-4 sm:gap-5
            "
          >
            {allJobs.map(job => (
              <div
                key={job._id}
                className="
                  rounded-2xl
                  bg-white/5
                  border border-white/10
                  backdrop-blur-xl
                  shadow-[0_20px_45px_rgba(15,23,42,0.9)]
                  hover:shadow-[0_26px_70px_rgba(37,99,235,0.85)]
                  hover:-translate-y-[2px]
                  transition-all
                  duration-200
                  relative
                  overflow-hidden
                "
              >
                {/* small red/green accent bar on top, you can conditionally control via job data */}
                <div
                  className="
                    absolute inset-x-0 top-0 h-1
                    bg-gradient-to-r from-emerald-500 via-[#1d4ed8] to-red-500
                    opacity-70
                  "
                />
                <div className="p-4 sm:p-5">
                  <Job job={job} />
                </div>
              </div>
            ))}
          </div>

          {allJobs.length === 0 && (
            <p className="mt-10 text-center text-sm text-slate-300">
              No roles matched yet. Try broadening the search or refining skills.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Browse
