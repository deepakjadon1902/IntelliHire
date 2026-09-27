import React, { useEffect } from 'react'
import Navbar from './shared/Navbar'
import Job from './Job'
import { useDispatch, useSelector } from 'react-redux'
import { setSearchedQuery } from '@/redux/jobSlice'
import useGetAllJobs from '@/hooks/useGetAllJobs'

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
    <div className="app-shell flex flex-col">
      <Navbar />

      <div className="relative flex-1 overflow-hidden bg-[var(--color-background)]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(145,134,225,0.24),transparent_34rem)]" />

        <div className="app-container relative z-10 py-8 sm:py-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
            <div className="space-y-2">
              <p className="section-kicker">Matched roles</p>
              <h1 className="text-2xl font-bold text-black sm:text-3xl">
                Your best matches
              </h1>
              <p className="text-xs sm:text-sm text-black">
                Showing{' '}
                <span className="text-black font-semibold">
                  {allJobs.length}
                </span>{' '}
                roles aligned with your search.
              </p>
            </div>
            <p className="text-xs text-black">Browse all available roles.</p>
          </div>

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
              <Job key={job._id} job={job} />
            ))}
          </div>

          {allJobs.length === 0 && (
            <p className="mt-10 text-center text-sm text-black">
              No roles matched yet. Try broadening the search or refining skills.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Browse
