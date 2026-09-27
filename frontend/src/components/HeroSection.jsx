import React, { useEffect, useRef, useState } from 'react'
import { Search, ArrowRight, Briefcase, ShieldCheck, Users } from 'lucide-react'
import { useDispatch } from 'react-redux'
import { setSearchedQuery } from '@/redux/jobSlice'
import { useNavigate } from 'react-router-dom'
import { Input } from './ui/input'
import { Button } from './ui/button'
import FlipFadeText from './ui/flip-fade-text'

const highlights = [
  {
    icon: Briefcase,
    label: 'Clear job posts',
    value: 'Role, skills, salary, location',
    query: 'full stack developer',
  },
  {
    icon: ShieldCheck,
    label: 'Evidence-led profiles',
    value: 'Resume, skills, projects',
    query: 'resume skills projects',
  },
  {
    icon: Users,
    label: 'Focused shortlists',
    value: 'recruiter hiring shortlist',
    query: 'recruiter hiring',
  },
]

const heroVideos = [
  '/assets/herosection/hiring.mp4',
  '/assets/herosection/job.mp4',
  '/assets/herosection/career.mp4',
  '/assets/herosection/final.mp4',
]

const HeroSection = () => {
  const [query, setQuery] = useState('')
  const [activeVideoIndex, setActiveVideoIndex] = useState(0)
  const videoRef = useRef(null)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const runSearch = (value = query) => {
    const normalizedQuery = value.trim().split(/\s+/).filter(Boolean).join('|')
    dispatch(setSearchedQuery(normalizedQuery))
    navigate('/jobs')
  }

  const searchJobHandler = (e) => {
    e?.preventDefault()
    runSearch()
  }

  const highlightClickHandler = (item) => {
    setQuery(item.query)
    runSearch(item.query)
  }

  const playNextVideo = () => {
    setActiveVideoIndex((current) => (current + 1) % heroVideos.length)
  }

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.load()
    const playPromise = video.play()
    if (playPromise?.catch) {
      playPromise.catch(() => {})
    }
  }, [activeVideoIndex])

  return (
    <section className="relative overflow-hidden bg-white text-black">
      <video
        ref={videoRef}
        key={heroVideos[activeVideoIndex]}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={playNextVideo}
        style={{ filter: 'brightness(1.08) saturate(1.05) contrast(1.04)' }}
      >
        <source src={heroVideos[activeVideoIndex]} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-r from-white/58 via-white/24 to-transparent" />

      <div className="app-container relative grid min-h-screen items-center gap-10 pb-14 pt-24 lg:grid-cols-[1.1fr_0.9fr] lg:pb-20 lg:pt-28">
        <div className="max-w-3xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-black">Skills-first hiring platform</p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight text-black sm:text-5xl lg:text-6xl">
            Match talent and roles with clearer
          </h1>
          <FlipFadeText
            words={['SKILLS', 'SIGNALS', 'SHORTLISTS', 'CAREERS']}
            interval={2200}
            className="mt-2 justify-start"
            textClassName="text-4xl font-extrabold text-black sm:text-5xl lg:text-6xl"
            staggerDelay={0.08}
            exitStaggerDelay={0.035}
          />
          <p className="mt-5 max-w-2xl text-base font-medium text-black sm:text-lg">
            IntelliHire helps candidates present skills, resumes, and career-ready
            strengths while recruiters review structured applications and build
            faster, more relevant shortlists.
          </p>

          <form onSubmit={searchJobHandler} className="mt-8 flex max-w-2xl flex-col gap-3 rounded-lg border border-[var(--color-border)] bg-white/72 p-2 sm:flex-row">
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search jobs, skills, companies..."
              aria-label="Search jobs, skills, and companies"
              className="h-12 border-[var(--color-border)] bg-white text-black placeholder:text-black focus-visible:ring-[var(--color-primary)]"
            />
            <Button type="submit" className="h-12 bg-[var(--color-primary)] px-6 font-semibold text-white hover:bg-[#4f41bd]">
              <Search className="mr-2 h-4 w-4" />
              Search
            </Button>
          </form>
        </div>

        <div className="hidden rounded-lg border border-[var(--color-border)] bg-white/54 p-5 lg:block">
          <div className="rounded-lg bg-white/62 p-5">
            <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-4">
              <div>
                <p className="text-sm text-black">Platform focus</p>
                <h2 className="text-xl font-semibold text-black">From profile to shortlist</h2>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-800">
                Live
              </span>
            </div>

            <div className="mt-5 space-y-3">
              {highlights.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => highlightClickHandler(item)}
                    className="group flex w-full items-center gap-3 rounded-lg border border-[var(--color-border)] bg-white/76 p-4 text-left transition hover:border-black hover:bg-white"
                    aria-label={`Search jobs for ${item.label}`}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-primary)] text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-black">{item.label}</p>
                      <p className="text-xs font-medium text-black">{item.value}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-black transition group-hover:translate-x-1" />
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
