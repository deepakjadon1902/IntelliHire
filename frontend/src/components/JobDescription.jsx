import { useEffect, useMemo, useState } from 'react'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from '@/utils/constant'
import { setSingleJob } from '@/redux/jobSlice'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'sonner'
import {
  Building2,
  Calendar,
  CheckCircle,
  Clock,
  DollarSign,
  FileText,
  Layers,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  User,
  Users,
} from 'lucide-react'

const JobDescription = () => {
  const { singleJob } = useSelector(store => store.job)
  const { user } = useSelector(store => store.auth)

  const isInitiallyApplied =
    singleJob?.applications?.some(app => app.applicant === user?._id) || false

  const [isApplied, setIsApplied] = useState(isInitiallyApplied)
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({
    fullName: user?.fullname || '',
    email: user?.email || '',
    phoneNumber: user?.phoneNumber || '',
    coverLetter: '',
    resume: null,
  })

  const params = useParams()
  const jobId = params.id
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const requirements = useMemo(() => {
    if (Array.isArray(singleJob?.requirements)) return singleJob.requirements
    if (typeof singleJob?.requirements === 'string') {
      return singleJob.requirements
        .split(',')
        .map(item => item.trim())
        .filter(Boolean)
    }
    return []
  }, [singleJob?.requirements])

  const onChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const onFileChange = (e) => {
    const file = e.target.files?.[0]
    setForm(prev => ({ ...prev, resume: file || null }))
  }

  const submitApplication = async (e) => {
    e.preventDefault()
    try {
      const fd = new FormData()
      fd.append('fullName', form.fullName)
      fd.append('email', form.email)
      fd.append('phoneNumber', form.phoneNumber)
      fd.append('coverLetter', form.coverLetter)
      if (form.resume) fd.append('resume', form.resume)

      const res = await axios.post(
        `${APPLICATION_API_END_POINT}/apply/${jobId}`,
        fd,
        {
          withCredentials: true,
          headers: { 'Content-Type': 'multipart/form-data' },
        }
      )

      if (res.data.success) {
        setIsApplied(true)
        const existing = singleJob?.applications || []
        const updatedSingleJob = {
          ...singleJob,
          applications: [...existing, { applicant: user?._id }],
        }
        dispatch(setSingleJob(updatedSingleJob))
        toast.success(res.data.message)
        setOpen(false)
      }
    } catch (error) {
      console.log(error)
      toast.error(error?.response?.data?.message || 'Failed to apply')
    }
  }

  useEffect(() => {
    const fetchSingleJob = async () => {
      try {
        const res = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, {
          withCredentials: true,
        })
        if (res.data.success) {
          dispatch(setSingleJob(res.data.job))
          setIsApplied(
            res.data.job.applications.some(
              application => application.applicant === user?._id
            )
          )
        }
      } catch (error) {
        console.log(error)
      }
    }
    fetchSingleJob()
  }, [jobId, dispatch, user?._id])

  return (
    <div className="workspace-page relative overflow-hidden">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
          <Button
            variant="outline"
            onClick={() => navigate('/jobs')}
            className="text-xs sm:text-sm workspace-secondary rounded-full px-4"
          >
            Back to jobs
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate('/')}
            className="text-xs sm:text-sm workspace-secondary rounded-full px-4"
          >
            Home
          </Button>
        </div>

        <section className="workspace-panel p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-black border border-[rgba(91,76,202,0.2)] bg-[rgba(91,76,202,0.1)] rounded-full px-3 py-1">
                Job ID: {jobId}
              </div>
              <h1 className="text-2xl sm:text-3xl font-semibold text-black">
                {singleJob?.title}
              </h1>
              <div className="flex flex-wrap items-center gap-2 text-sm workspace-copy">
                <span className="inline-flex items-center gap-2">
                  <Building2 className="w-4 h-4 workspace-icon" />
                  {singleJob?.company?.name || 'Company'}
                </span>
                <span className="workspace-muted">&middot;</span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-300" />
                  {singleJob?.location}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                <Badge className="text-[11px] font-semibold border border-[var(--color-border)] bg-[rgba(145,134,225,0.12)] text-black">
                  {singleJob?.position} Positions
                </Badge>
                <Badge className="text-[11px] font-semibold border border-[rgba(91,76,202,0.22)] bg-[rgba(91,76,202,0.1)] text-black">
                  {singleJob?.jobType}
                </Badge>
                <Badge className="text-[11px] font-semibold border border-[var(--color-border)] bg-[rgba(145,134,225,0.12)] text-black">
                  {singleJob?.salary} LPA
                </Badge>
              </div>
            </div>

            <div className="rounded-lg border border-[var(--color-border)] bg-white/70 p-4 sm:p-5 w-full lg:w-[280px] space-y-3">
              <div className="flex items-center justify-between text-sm workspace-copy">
                <span className="inline-flex items-center gap-2">
                  <Users className="w-4 h-4 text-emerald-300" />
                  Applicants
                </span>
                <span className="text-black">
                  {singleJob?.applications?.length || 0}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm workspace-copy">
                <span className="inline-flex items-center gap-2">
                  <Calendar className="w-4 h-4 workspace-icon" />
                  Posted
                </span>
                <span className="text-black">
                  {singleJob?.createdAt?.split('T')[0]}
                </span>
              </div>
              <Button
                onClick={isApplied ? undefined : () => setOpen(true)}
                disabled={isApplied}
                className={`w-full rounded-xl text-sm ${
                  isApplied
                    ? 'bg-[rgba(13,11,28,0.34)] text-white cursor-not-allowed'
                    : 'workspace-primary'
                }`}
              >
                {isApplied ? 'Already Applied' : 'Apply Now'}
              </Button>
            </div>
          </div>
        </section>

        <section className="grid gap-3 md:grid-cols-3">
          {[
            'Review responsibilities and required skills before applying.',
            'Use a current resume that highlights relevant work and outcomes.',
            'Keep contact details accurate so recruiters can follow up quickly.',
          ].map((item) => (
            <div key={item} className="rounded-lg border border-[var(--color-border)] bg-white/70 p-4">
              <p className="text-sm leading-6 workspace-copy">{item}</p>
            </div>
          ))}
        </section>

        <section className="grid lg:grid-cols-[1.4fr_0.6fr] gap-6">
          <div className="space-y-6">
            <div className="workspace-panel p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-black mb-3">
                Role Overview
              </h2>
              <p className="text-sm sm:text-base workspace-copy leading-relaxed">
                {singleJob?.description}
              </p>
            </div>

            <div className="workspace-panel p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-black mb-4">
                Key Responsibilities & Requirements
              </h2>
              {requirements.length > 0 ? (
                <div className="grid sm:grid-cols-2 gap-3">
                  {requirements.map((item, idx) => (
                    <div
                      key={`${item}-${idx}`}
                      className="flex items-start gap-2 rounded-lg border border-[var(--color-border)] bg-white/70 px-4 py-3 text-sm workspace-copy"
                    >
                      <CheckCircle className="w-4 h-4 text-emerald-300 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-white">
                  Requirements will be shared by the recruiter.
                </p>
              )}
            </div>
          </div>

          <div className="space-y-6 lg:sticky lg:top-24 h-fit">
            <div className="workspace-panel p-6">
              <h3 className="text-base font-semibold text-black mb-4">
                Job Overview
              </h3>
              <div className="space-y-3 text-sm workspace-copy">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-emerald-300" />
                    Salary
                  </span>
                  <span className="text-black">{singleJob?.salary} LPA</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2">
                    <Clock className="w-4 h-4 workspace-icon" />
                    Experience
                  </span>
                  <span className="text-black">
                    {singleJob?.experience} yrs
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2">
                    <Layers className="w-4 h-4 text-purple-300" />
                    Job Type
                  </span>
                  <span className="text-black">{singleJob?.jobType}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2">
                    <Users className="w-4 h-4 text-amber-300" />
                    Positions
                  </span>
                  <span className="text-black">{singleJob?.position}</span>
                </div>
              </div>
            </div>

            <div className="workspace-panel p-6">
              <h3 className="text-base font-semibold text-black mb-4">
                Hiring Contact
              </h3>
              <div className="space-y-3 text-sm workspace-copy">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 workspace-icon" />
                  <span>{singleJob?.company?.name || 'Company'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-emerald-300" />
                  <span>{singleJob?.created_by?.fullname || 'Hiring Manager'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 workspace-icon" />
                  <span>{singleJob?.created_by?.email || 'recruiter@company.com'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-emerald-300" />
                  <span>
                    {singleJob?.created_by?.phoneNumber
                      ? singleJob.created_by.phoneNumber.toString()
                      : '+1 (555) 000-0000'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Dialog open={open}>
          <DialogContent
            className="sm:max-w-[540px] border border-[var(--color-border)] bg-[var(--color-background)] text-black"
            onInteractOutside={() => setOpen(false)}
          >
            <DialogHeader>
              <DialogTitle className="text-lg text-black">
                Apply for {singleJob?.title}
              </DialogTitle>
              <p className="text-xs workspace-copy mt-1">
                Share your details and upload your latest resume (PDF).
              </p>
            </DialogHeader>

            <form onSubmit={submitApplication}>
              <div className="grid gap-4 py-2">
                <div className="grid grid-cols-4 items-center gap-3">
                  <Label
                    htmlFor="fullName"
                    className="text-right text-xs sm:text-sm workspace-copy flex items-center justify-end gap-2"
                  >
                    <User className="w-3.5 h-3.5 workspace-icon" />
                    Full Name
                  </Label>
                  <div className="col-span-3 relative">
                    <User className="w-4 h-4 workspace-icon absolute left-3 top-1/2 -translate-y-1/2" />
                    <Input
                      id="fullName"
                      name="fullName"
                      value={form.fullName}
                      onChange={onChange}
                      className="col-span-3 workspace-input text-sm focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded-[10px] pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-4 items-center gap-3">
                  <Label
                    htmlFor="email"
                    className="text-right text-xs sm:text-sm workspace-copy flex items-center justify-end gap-2"
                  >
                    <Mail className="w-3.5 h-3.5 workspace-icon" />
                    Email
                  </Label>
                  <div className="col-span-3 relative">
                    <Mail className="w-4 h-4 workspace-icon absolute left-3 top-1/2 -translate-y-1/2" />
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={onChange}
                      className="col-span-3 workspace-input text-sm focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded-[10px] pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-4 items-center gap-3">
                  <Label
                    htmlFor="phoneNumber"
                    className="text-right text-xs sm:text-sm workspace-copy flex items-center justify-end gap-2"
                  >
                    <Phone className="w-3.5 h-3.5 workspace-icon" />
                    Phone
                  </Label>
                  <div className="col-span-3 relative">
                    <Phone className="w-4 h-4 workspace-icon absolute left-3 top-1/2 -translate-y-1/2" />
                    <Input
                      id="phoneNumber"
                      name="phoneNumber"
                      value={form.phoneNumber}
                      onChange={onChange}
                      className="col-span-3 workspace-input text-sm focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded-[10px] pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-4 items-center gap-3">
                  <Label
                    htmlFor="coverLetter"
                    className="text-right text-xs sm:text-sm workspace-copy flex items-center justify-end gap-2"
                  >
                    <MessageSquare className="w-3.5 h-3.5 workspace-icon" />
                    Cover Letter
                  </Label>
                  <div className="col-span-3 relative">
                    <MessageSquare className="w-4 h-4 workspace-icon absolute left-3 top-1/2 -translate-y-1/2" />
                    <Input
                      id="coverLetter"
                      name="coverLetter"
                      value={form.coverLetter}
                      onChange={onChange}
                      placeholder="Why are you a great fit?"
                      className="col-span-3 workspace-input text-sm focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded-[10px] pl-10"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-4 items-center gap-3">
                  <Label
                    htmlFor="resume"
                    className="text-right text-xs sm:text-sm workspace-copy flex items-center justify-end gap-2"
                  >
                    <FileText className="w-3.5 h-3.5 workspace-icon" />
                    Resume (PDF)
                  </Label>
                  <Input
                    id="resume"
                    name="resume"
                    type="file"
                    accept="application/pdf"
                    onChange={onFileChange}
                    className="col-span-3 workspace-input text-sm file:text-xs file:font-medium file:text-black focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded-[10px]"
                  />
                </div>
              </div>

              <DialogFooter className="mt-2">
                <Button
                  type="submit"
                  className="w-full workspace-primary text-sm rounded-xl"
                >
                  Submit Application
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

export default JobDescription
