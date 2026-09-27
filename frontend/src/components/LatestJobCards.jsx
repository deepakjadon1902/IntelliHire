import React from 'react'
import { MapPin, Briefcase, Clock, ArrowRight, IndianRupee } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const LatestJobCards = ({ job }) => {
  const navigate = useNavigate()

  return (
    <button
      type="button"
      onClick={() => navigate(`/description/${job._id}`)}
      className="group h-full rounded-lg border border-[var(--color-border)] bg-white p-5 text-left transition duration-300 hover:-translate-y-1 hover:border-[rgba(91,76,202,0.38)]"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-black">{job?.company?.name || 'Company'}</p>
          <h3 className="mt-2 line-clamp-2 text-lg font-semibold leading-snug text-black">{job?.title}</h3>
        </div>
        <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[rgba(91,76,202,0.16)] bg-[rgba(91,76,202,0.08)] text-black transition group-hover:translate-x-0.5 group-hover:bg-[var(--color-primary)] group-hover:text-white">
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>

      <p className="mt-3 line-clamp-3 text-sm leading-6 text-black">{job?.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(91,76,202,0.16)] bg-[rgba(91,76,202,0.07)] px-3 py-1 text-xs font-semibold text-black">
          <MapPin className="h-3.5 w-3.5 text-black" />
          {job?.location || 'India'}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(91,76,202,0.16)] bg-[rgba(91,76,202,0.07)] px-3 py-1 text-xs font-semibold text-black">
          <Clock className="h-3.5 w-3.5 text-black" />
          {job?.jobType}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(91,76,202,0.16)] bg-[rgba(91,76,202,0.07)] px-3 py-1 text-xs font-semibold text-black">
          <Briefcase className="h-3.5 w-3.5 text-black" />
          {job?.position} roles
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(91,76,202,0.16)] bg-[rgba(91,76,202,0.07)] px-3 py-1 text-xs font-semibold text-black">
          <IndianRupee className="h-3.5 w-3.5 text-black" />
          {job?.salary} LPA
        </span>
      </div>
    </button>
  )
}

export default LatestJobCards
