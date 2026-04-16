import React, { useEffect, useState } from 'react'
import Navbar from './shared/Navbar'
import FilterCard from './FilterCard'
import Job from './Job'
import { useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import useGetAllJobs from '@/hooks/useGetAllJobs'
import { Input } from './ui/input'
import { Search, Briefcase, Sparkles, SlidersHorizontal } from 'lucide-react'

const INDIA_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat',
  'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh',
  'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh',
  'Uttarakhand', 'West Bengal', 'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Puducherry',
  'Chandigarh', 'Andaman and Nicobar', 'Dadra and Nagar Haveli', 'Daman and Diu', 'Lakshadweep'
]

const OTHER_COUNTRIES = ['United States', 'United Kingdom', 'Canada', 'Germany', 'Singapore', 'UAE', 'Australia']

const STATE_ALIASES = {
  'Uttar Pradesh': ['up', 'uttar pradesh'],
  'Maharashtra': ['mh', 'maharashtra'],
  'Karnataka': ['ka', 'karnataka'],
  'Tamil Nadu': ['tn', 'tamil nadu'],
  'Delhi': ['delhi', 'new delhi', 'ncr'],
}

const CITY_TO_STATE = {
  vrindavan: 'Uttar Pradesh',
  mathura: 'Uttar Pradesh',
  agra: 'Uttar Pradesh',
  noida: 'Uttar Pradesh',
  lucknow: 'Uttar Pradesh',
  kanpur: 'Uttar Pradesh',
  mumbai: 'Maharashtra',
  pune: 'Maharashtra',
  nagpur: 'Maharashtra',
  bengaluru: 'Karnataka',
  bangalore: 'Karnataka',
  mysuru: 'Karnataka',
  chennai: 'Tamil Nadu',
  coimbatore: 'Tamil Nadu',
  hyderabad: 'Telangana',
  kolkata: 'West Bengal',
  delhi: 'Delhi',
}

const Jobs = () => {
  useGetAllJobs()
  const { allJobs, searchedQuery } = useSelector(store => store.job)
  const [filterJobs, setFilterJobs] = useState(allJobs)
  const [searchText, setSearchText] = useState('')
  const [filters, setFilters] = useState({
    locations: [],
    salaries: [],
    jobTypes: [],
    positions: [],
  })

  const salaryBuckets = [
    '0-3 LPA',
    '4-6 LPA',
    '7-10 LPA',
    '11-15 LPA',
    '16+ LPA',
  ]

  const positionBuckets = ['1 Position', '2-3 Positions', '4-6 Positions', '7+ Positions']

  const DEFAULT_JOB_TYPES = [
    'Full Time',
    'Part Time',
    'Internship',
    'Freelance',
    'Remote',
    'Contract',
  ]

  const getSalaryBucket = (salary) => {
    if (salary === null || salary === undefined) return null
    const raw = salary.toString().toLowerCase()
    const match = raw.match(/(\d+(\.\d+)?)/)
    const n = match ? Number(match[1]) : Number(salary)
    if (!Number.isFinite(n)) return null
    if (n <= 3) return '0-3 LPA'
    if (n <= 6) return '4-6 LPA'
    if (n <= 10) return '7-10 LPA'
    if (n <= 15) return '11-15 LPA'
    return '16+ LPA'
  }

  const getPositionBucket = (position) => {
    const n = Number(position)
    if (!Number.isFinite(n)) return null
    if (n <= 1) return '1 Position'
    if (n <= 3) return '2-3 Positions'
    if (n <= 6) return '4-6 Positions'
    return '7+ Positions'
  }

  const normalizeText = (value = '') =>
    value
      .toString()
      .toLowerCase()
      .replace(/[\s_-]+/g, ' ')
      .trim()

  const inferredJobTypes = allJobs
    .map((job) => job?.jobType)
    .filter(Boolean)
    .map((type) => type.toString().trim())

  const options = {
    locations: [...new Set([...INDIA_STATES, ...OTHER_COUNTRIES, ...allJobs.map((job) => job?.location).filter(Boolean)])],
    salaries: salaryBuckets,
    jobTypes: [...new Set([...DEFAULT_JOB_TYPES, ...inferredJobTypes])],
    positions: positionBuckets,
  }

  const normalize = (value = '') => value.toLowerCase().trim()

  const matchesLocationSelection = (jobLocation = '', selectedLocations = []) => {
    if (selectedLocations.length === 0) return true
    const raw = normalize(jobLocation)
    const tokens = raw.split(/[\s,/-]+/).filter(Boolean)

    return selectedLocations.some((selection) => {
      const selected = normalize(selection)
      if (raw.includes(selected)) return true
      if (OTHER_COUNTRIES.map((c) => normalize(c)).includes(selected)) {
        return raw.includes(selected)
      }
      const matchedState = INDIA_STATES.find((state) => normalize(state) === selected)
      if (matchedState) {
        const aliases = STATE_ALIASES[matchedState] || [selected]
        if (aliases.some((alias) => raw.includes(alias))) return true
        return tokens.some((token) => CITY_TO_STATE[token] === matchedState)
      }
      return false
    })
  }

  useEffect(() => {
    const query = (searchText || searchedQuery || '').toLowerCase()
    const queryTokens = query
      ? query.split('|').map((item) => item.trim()).filter(Boolean)
      : []
    const filtered = allJobs.filter((job) => {
      const title = job?.title?.toLowerCase() || ''
      const desc = job?.description?.toLowerCase() || ''
      const loc = job?.location?.toLowerCase() || ''
      const company = job?.company?.name?.toLowerCase() || ''
      const type = job?.jobType?.toLowerCase() || ''
      const searchable = `${title} ${desc} ${loc} ${company} ${type}`
      const salaryBucket = getSalaryBucket(job?.salary)
      const positionBucket = getPositionBucket(job?.position)
      const jobTypeRaw = normalizeText(job?.jobType)
      const matchesType =
        filters.jobTypes.length === 0 ||
        filters.jobTypes.some((type) => jobTypeRaw.includes(normalizeText(type)))

      const matchesText = queryTokens.length === 0 || queryTokens.some((token) => searchable.includes(token))
      const matchesLocation = matchesLocationSelection(job?.location || '', filters.locations)
      const matchesSalary = filters.salaries.length === 0 || filters.salaries.includes(salaryBucket)
      const matchesPosition = filters.positions.length === 0 || filters.positions.includes(positionBucket)

      return matchesText && matchesLocation && matchesSalary && matchesType && matchesPosition
    })

    setFilterJobs(filtered)
  }, [allJobs, searchedQuery, searchText, filters])

  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col">
      <Navbar />

      <div className="relative flex-1 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 -z-20 opacity-75"
          style={{
            backgroundImage: "url('/assets/brand/jobs-tech-4k.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        {/* glass / 3D background with blue, red, green accents */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(29,78,216,0.5)_0,_rgba(2,6,23,0.55)_45%,_rgba(0,0,0,0.75)_100%)] -z-10" />
        <div className="pointer-events-none absolute -top-32 right-[-10%] h-60 w-60 rounded-full bg-[#1d4ed8] blur-3xl opacity-30 -z-10" />
        <div className="pointer-events-none absolute -bottom-32 left-[-10%] h-60 w-60 rounded-full bg-emerald-500 blur-3xl opacity-25 -z-10" />
        <div className="pointer-events-none absolute top-1/2 -translate-y-1/2 right-1/4 h-40 w-40 rounded-full bg-red-500 blur-3xl opacity-20 -z-10" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {/* header */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-white/70 border border-white/10 bg-white/5 rounded-full px-3 py-1">
                <Sparkles className="w-3.5 h-3.5 text-blue-300" />
                curated matches
              </div>
              <h1 className="text-2xl sm:text-3xl font-semibold text-white">
                Find roles aligned to your strengths
              </h1>
              <p className="text-xs sm:text-sm text-slate-300">
                Showing{' '}
                <span className="font-semibold text-[#93c5fd]">
                  {filterJobs.length}
                </span>{' '}
                role{filterJobs.length !== 1 && 's'} based on your filters.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs text-slate-200 bg-white/5 border border-white/10 rounded-full px-3 py-1 backdrop-blur-lg">
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              <span>Verified openings</span>
              <span className="inline-flex h-2 w-2 rounded-full bg-red-500 ml-3" />
              <span>Act fast</span>
            </div>
          </div>
          <div className="mb-6">
            <div className="relative">
              <Search className="w-4 h-4 text-blue-300 absolute left-4 top-1/2 -translate-y-1/2" />
              <Input
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search roles, skills, companies, locations..."
                className="border-white/20 bg-white/5 text-white placeholder:text-slate-400 pl-11 h-11 rounded-full"
              />
              <div className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[11px] text-white/60 border border-white/10 bg-white/5 rounded-full px-2 py-1 inline-flex items-center gap-1">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Filters
              </div>
            </div>
          </div>

          {/* layout: sidebar + job list */}
          <div className="flex flex-col lg:flex-row gap-5">
            {/* filter sidebar */}
            <div className="lg:w-1/4 xl:w-1/5">
              <div
                className="
                  rounded-2xl
                  border border-white/10
                  bg-white/10
                  backdrop-blur-xl
                  shadow-[0_18px_40px_rgba(15,23,42,0.9)]
                  p-4 sm:p-5
                  lg:sticky lg:top-24
                "
              >
                <FilterCard
                  filters={filters}
                  setFilters={setFilters}
                  options={options}
                />
              </div>
            </div>

            {/* jobs list */}
            {filterJobs.length <= 0 ? (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center space-y-2">
                  <Briefcase className="w-8 h-8 text-white/40 mx-auto" />
                  <p className="text-sm sm:text-base text-slate-300">
                    No matches yet. Adjust filters to uncover the best fit.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex-1 h-[80vh] sm:h-[82vh] lg:h-[84vh] overflow-y-auto pb-5 custom-scrollbar">
                <div
                  className="
                    grid
                    grid-cols-1
                    sm:grid-cols-2
                    xl:grid-cols-3
                    gap-4 sm:gap-5
                  "
                >
                  {filterJobs.map(job => (
                    <motion.div
                      key={job?._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.25 }}
                    >
                      <Job job={job} />
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Jobs
