import React from 'react'
import { Button } from './ui/button'
import { Bookmark, MapPin, Briefcase, Clock } from 'lucide-react'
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
  const postedLabel =
    days === 0 ? 'Today' : `${days} day${days > 1 ? 's' : ''} ago`

  const savedIds = (user?.profile?.savedJobs || []).map((item) =>
    typeof item === 'string' ? item : item?._id
  )
  const isSaved = savedIds.includes(job?._id)

  const toggleSave = async () => {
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
    <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_18px_45px_rgba(2,6,23,0.55)] hover:shadow-[0_26px_70px_rgba(37,99,235,0.6)] hover:-translate-y-[2px] transition-all duration-200 overflow-hidden">
      <div className="p-4 sm:p-5">
        {/* header: time + bookmark */}
        <div className="flex items-center justify-between mb-3">
          <div className="inline-flex items-center gap-2 text-[11px] text-white/70">
            <Clock className="w-3.5 h-3.5 text-blue-300" />
            {postedLabel}
          </div>
          <Button
            variant="outline"
            size="icon"
            className="
              rounded-full
              border-white/20
              bg-white/5
              text-slate-100
              hover:bg-white/10
              hover:text-white
            "
            onClick={toggleSave}
            aria-pressed={isSaved}
          >
            <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-blue-400 text-blue-400' : ''}`} />
          </Button>
        </div>

        {/* company */}
        <div className="flex items-center gap-3 mb-3">
          <div
            className="
              rounded-full
              bg-black/70
              border border-white/15
              p-0.5
            "
          >
            <Avatar className="h-11 w-11 bg-black">
              <AvatarImage
                src={job?.company?.logo}
                alt={job?.company?.name || 'company logo'}
                className="object-contain bg-white rounded-full p-1"
              />
              <AvatarFallback className="text-xs font-semibold bg-[#020617] text-slate-100">
                {companyInitial}
              </AvatarFallback>
            </Avatar>
          </div>

          <div className="min-w-0">
            <h2 className="font-medium text-sm sm:text-base text-white truncate">
              {job?.company?.name}
            </h2>
            <p className="text-xs text-slate-400 inline-flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {job?.location || 'Location'}
            </p>
          </div>
        </div>

        {/* title + description */}
        <div className="space-y-1.5">
          <h3 className="font-semibold text-base sm:text-lg text-white">
            {job?.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 line-clamp-3">
            {job?.description}
          </p>
        </div>

        {/* badges */}
        <div className="flex flex-wrap items-center gap-2 mt-3">
          <Badge
            variant="ghost"
            className="text-[11px] font-semibold bg-white/10 text-slate-100 border border-white/15"
          >
            {job?.position} Positions
          </Badge>
          <Badge
            variant="ghost"
            className="text-[11px] font-semibold bg-white/10 text-[#93c5fd] border border-[#1d4ed8]/40"
          >
            {job?.jobType}
          </Badge>
          <Badge
            variant="ghost"
            className="text-[11px] font-semibold bg-white/10 text-white border border-white/15"
          >
            {job?.salary} LPA
          </Badge>
        </div>

        {/* actions */}
        <div className="flex items-center gap-3 mt-4">
          <Button
            variant="outline"
            onClick={() => navigate(`/description/${job?._id}`)}
            className="
              flex-1
              text-xs sm:text-sm
              border-white/20
              text-slate-100
              bg-white/5
              hover:bg-white/10
            "
          >
            <Briefcase className="w-3.5 h-3.5 mr-2" />
            Details
          </Button>
          <Button
            className="
              flex-1
              text-xs sm:text-sm
              bg-[#1d4ed8]
              hover:bg-[#1e40af]
              text-white
              shadow-[0_10px_25px_rgba(37,99,235,0.7)]
            "
            onClick={toggleSave}
          >
            {isSaved ? 'Saved' : 'Save For Later'}
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Job
