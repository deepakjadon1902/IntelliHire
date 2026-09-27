import React from 'react'
import { Button } from './ui/button'
import { Bookmark, MapPin, Clock, IndianRupee } from 'lucide-react'
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar'
import { Badge } from './ui/badge'
import { useNavigate } from 'react-router-dom'
import { getInitial } from '@/lib/utils'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { setUser } from '@/redux/authSlice'
import { toast } from 'sonner'

const Job = ({ job }) => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { user } = useSelector(store => store.auth)
  const companyInitial = getInitial(job?.company?.name)

  const daysAgoFunction = (mongodbTime) => {
    const createdAt = new Date(mongodbTime)
    const currentTime = new Date()
    const diff = currentTime - createdAt
    return Math.floor(diff / (1000 * 60 * 60 * 24))
  }

  const days = daysAgoFunction(job?.createdAt)
  const postedLabel = days === 0 ? 'Today' : `${days} day${days > 1 ? 's' : ''} ago`

  const savedIds = (user?.profile?.savedJobs || []).map((item) =>
    typeof item === 'string' ? item : item?._id
  )
  const isSaved = savedIds.includes(job?._id)

  const toggleSave = async (event) => {
    event?.stopPropagation()
    if (!user) {
      toast.error('Please log in to save jobs')
      return
    }
    try {
      const res = await axios.post(
        `${USER_API_END_POINT}/saved-jobs/${job?._id}`,
        {},
        { withCredentials: true }
      )
      if (res.data.success) {
        dispatch(setUser(res.data.user))
        toast.success(res.data.message)
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to update saved jobs')
    }
  }

  return (
    <article className="h-full rounded-lg border border-[var(--color-border)] bg-white/82 p-5 transition hover:border-[rgba(91,76,202,0.42)] hover:bg-white">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 text-xs text-black">
          <Clock className="h-3.5 w-3.5 text-black" />
          {postedLabel}
        </span>
        <Button
          variant="outline"
          size="icon"
          className="h-9 w-9 rounded-lg border-[var(--color-border)] bg-white text-black hover:bg-[rgba(91,76,202,0.1)]"
          onClick={toggleSave}
          aria-label={isSaved ? 'Remove saved job' : 'Save job'}
          aria-pressed={isSaved}
        >
          <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-[var(--color-primary)] text-black' : ''}`} />
        </Button>
      </div>

      <div className="mb-4 flex items-center gap-3">
        <Avatar className="h-11 w-11 border border-white/10 bg-white">
          <AvatarImage src={job?.company?.logo} alt={job?.company?.name || 'company logo'} className="object-contain p-1" />
          <AvatarFallback className="bg-[var(--color-text)] text-xs font-semibold text-white">{companyInitial}</AvatarFallback>
        </Avatar>

        <div className="min-w-0">
          <h2 className="truncate text-sm font-semibold text-black">{job?.company?.name}</h2>
          <p className="inline-flex items-center gap-1 text-xs text-black">
            <MapPin className="h-3 w-3" />
            {job?.location || 'Location not listed'}
          </p>
        </div>
      </div>

      <button type="button" onClick={() => navigate(`/description/${job?._id}`)} className="block w-full text-left">
        <h3 className="line-clamp-2 text-lg font-semibold leading-snug text-black">{job?.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-black">{job?.description}</p>
      </button>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Badge variant="ghost" className="border border-[var(--color-border)] bg-[rgba(145,134,225,0.12)] text-xs font-medium text-black">
          {job?.position} positions
        </Badge>
        <Badge variant="ghost" className="border border-[rgba(91,76,202,0.22)] bg-[rgba(91,76,202,0.1)] text-xs font-medium text-black">
          {job?.jobType}
        </Badge>
        <Badge variant="ghost" className="border border-[var(--color-border)] bg-[rgba(145,134,225,0.12)] text-xs font-medium text-black">
          <IndianRupee className="mr-1 h-3 w-3" />
          {job?.salary} LPA
        </Badge>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2">
        <Button
          variant="outline"
          onClick={() => navigate(`/description/${job?._id}`)}
          className="rounded-lg border-[var(--color-border)] bg-white text-sm text-black hover:bg-[rgba(91,76,202,0.1)]"
        >
          Details
        </Button>
        <Button
          className="rounded-lg bg-[var(--color-primary)] text-sm text-white hover:bg-[#4f41bd]"
          onClick={toggleSave}
        >
          {isSaved ? 'Saved' : 'Save'}
        </Button>
      </div>
    </article>
  )
}

export default Job
