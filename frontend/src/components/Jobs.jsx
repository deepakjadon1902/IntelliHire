import React, { useEffect, useState } from 'react'
import Navbar from './shared/Navbar'
import FilterCard from './FilterCard'
import Job from './Job'
import { useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import useGetAllJobs from '@/hooks/useGetAllJobs'
import { Input } from './ui/input'
import { Search, Briefcase, SlidersHorizontal } from 'lucide-react'
import FlipFadeText from './ui/flip-fade-text'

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
    <div className="app-shell flex flex-col">
      <Navbar />

      <div className="relative flex-1 overflow-hidden bg-[var(--color-background)]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(145,134,225,0.24),transparent_34rem)]" />

        <div className="app-container relative z-10 py-8 sm:py-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-6">
            <div className="space-y-2">
              <p className="section-kicker">Curated matches</p>
              <h1 className="text-2xl font-bold text-black sm:text-3xl">
                Find roles aligned to your strengths
              </h1>
              <FlipFadeText
                words={['ROLE FIT', 'SKILLS', 'LOCATION', 'SALARY']}
                interval={2300}
                className="justify-start"
                textClassName="text-xl font-bold text-black sm:text-2xl"
                letterDuration={0.4}
                staggerDelay={0.045}
                exitStaggerDelay={0.025}
              />
              <p className="max-w-2xl text-sm leading-6 text-black">
                Search by skill, company, role, location, or work type. IntelliHire keeps
                job discovery focused on the details candidates compare most.
              </p>
              <p className="text-xs sm:text-sm text-black">
                Showing{' '}
                <span className="font-semibold text-black">
                  {filterJobs.length}
                </span>{' '}
                role{filterJobs.length !== 1 && 's'} based on your filters.
              </p>
            </div>

            <p className="text-xs text-black">Updated from recruiter-posted openings.</p>
          </div>
          <div className="mb-6">
            <div className="relative">
              <Search className="w-4 h-4 text-black absolute left-4 top-1/2 -translate-y-1/2" />
              <Input
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search roles, skills, companies, locations..."
                className="h-11 rounded-lg border-[var(--color-border)] bg-white/86 pl-11 text-black placeholder:text-black"
              />
              <div className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[11px] text-black border border-[var(--color-border)] bg-white/72 rounded-full px-2 py-1 inline-flex items-center gap-1">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Filters
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-5">
            <div className="lg:w-1/4 xl:w-1/5">
              <div
                className="
                  rounded-lg
                  border border-[var(--color-border)]
                  bg-white/78
                  backdrop-blur-xl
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

            {filterJobs.length <= 0 ? (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center space-y-2">
                  <Briefcase className="w-8 h-8 text-[var(--color-secondary)] mx-auto" />
                  <p className="text-sm sm:text-base text-black">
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
