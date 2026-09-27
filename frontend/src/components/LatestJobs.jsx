import React from 'react'
import LatestJobCards from './LatestJobCards'
import { useSelector } from 'react-redux'
import { Briefcase, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import FlipFadeText from './ui/flip-fade-text'

const guidance = [
  'Clear titles and concise role summaries help candidates decide faster.',
  'Skills, location, salary, and job type are visible before opening details.',
  'Applications stay tied to a candidate profile, resume, and recruiter workflow.',
]

const LatestJobs = () => {
  const { allJobs } = useSelector(store => store.job)

  return (
    <section className="balanced-section bg-[var(--color-background)]">
      <div className="app-container">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="section-kicker">Latest openings</p>
            <div className="mt-2">
              <h2 className="text-3xl font-bold text-black sm:text-4xl">Fresh roles from active teams</h2>
              <FlipFadeText
                words={['CLEAR DETAILS', 'REAL FIT', 'FAST APPLY']}
                interval={2400}
                className="mt-1 justify-start"
                textClassName="text-2xl font-bold text-black sm:text-3xl"
                letterDuration={0.42}
                staggerDelay={0.045}
                exitStaggerDelay={0.025}
              />
            </div>
            <p className="mt-3 text-sm text-black sm:text-base">
              Review opportunities with the core details candidates need before applying.
            </p>
          </div>

          {allJobs.length > 0 && (
            <Link
              to="/jobs"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[var(--color-border)] bg-white/80 px-4 text-sm font-semibold text-black transition hover:border-[rgba(91,76,202,0.42)] hover:bg-white"
            >
              View all jobs
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        {allJobs.length <= 0 ? (
          <div className="surface flex flex-col items-center justify-center px-6 py-14 text-center">
            <Briefcase className="mb-4 h-10 w-10 text-[var(--color-secondary)]" />
            <h3 className="text-lg font-semibold text-black">No jobs available</h3>
            <p className="mt-1 text-sm text-black">Check back soon for new opportunities.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {allJobs.slice(0, 6).map((job) => (
              <LatestJobCards key={job._id} job={job} />
            ))}
          </div>
        )}

        <div className="mt-10 grid gap-3 border-t border-[var(--color-border)] pt-8 md:grid-cols-3">
          {guidance.map((item) => (
            <div key={item} className="rounded-lg border border-[var(--color-border)] bg-white/70 p-4">
              <p className="text-sm leading-6 text-black">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LatestJobs
