import React from 'react'
import { BadgeCheck, Star } from 'lucide-react'
import { Marquee } from '@/components/ui/marquee-01-utils/marquee'
import FlipFadeText from '@/components/ui/flip-fade-text'

const reviews = [
  {
    name: 'Aarav Sharma',
    role: 'Frontend candidate',
    body: 'IntelliHire made my profile feel organized. Recruiters could see my React skills, resume, and saved roles without asking for the same details again.',
    initials: 'AS',
    tone: 'from-[#5b4cca] to-[#9186e1]',
  },
  {
    name: 'Nisha Verma',
    role: 'Campus recruiter',
    body: 'The structured job post and applicant view helped us compare candidates faster. The shortlist felt cleaner than reading unorganized resumes one by one.',
    initials: 'NV',
    tone: 'from-[#6c5ddf] to-[#9186e1]',
  },
  {
    name: 'Rohan Mehta',
    role: 'Backend developer',
    body: 'The filters were simple and useful. I could search by role, location, salary range, and job type before spending time on the full application.',
    initials: 'RM',
    tone: 'from-[#9186e1] to-[#5b4cca]',
  },
  {
    name: 'Priya Singh',
    role: 'HR coordinator',
    body: 'Applicants, resumes, and contact information stayed in one place. That reduced follow-up confusion and helped our team move faster.',
    initials: 'PS',
    tone: 'from-[#6c5ddf] to-[#5b4cca]',
  },
  {
    name: 'Kabir Khan',
    role: 'Full stack candidate',
    body: 'The platform focuses on skills and project-ready signals. It feels built for candidates who want to show what they can actually do.',
    initials: 'KK',
    tone: 'from-[#9186e1] to-[#6c5ddf]',
  },
  {
    name: 'Meera Iyer',
    role: 'Talent acquisition',
    body: 'Clear job details, application tracking, and candidate profiles made the hiring flow easier for both recruiters and applicants.',
    initials: 'MI',
    tone: 'from-[#5b4cca] to-[#6c5ddf]',
  },
]

const firstRow = reviews.slice(0, Math.ceil(reviews.length / 2))
const secondRow = reviews.slice(Math.ceil(reviews.length / 2))

const ReviewCard = ({ name, role, body, initials, tone }) => {
  return (
    <article className="h-full w-[19rem] shrink-0 rounded-lg border border-[var(--color-border)] bg-white/84 p-4 text-left transition hover:border-[rgba(91,76,202,0.42)] hover:bg-white">
      <div className="flex items-center gap-3">
        <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${tone} text-sm font-bold text-white`}>
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-black">{name}</p>
          <p className="truncate text-xs text-black">{role}</p>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-1 text-amber-300" aria-label="5 star rating">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} className="h-3.5 w-3.5 fill-current" />
        ))}
      </div>

      <p className="mt-3 line-clamp-4 text-sm leading-6 text-black">{body}</p>

      <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[rgba(91,76,202,0.22)] bg-[rgba(91,76,202,0.1)] px-2.5 py-1 text-[11px] font-semibold text-black">
        <BadgeCheck className="h-3.5 w-3.5" />
        Google sign-in verified
      </div>
    </article>
  )
}

export default function TestimonialMarquee() {
  return (
    <section className="balanced-section overflow-hidden bg-[var(--color-background)]">
      <div className="app-container">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <p className="section-kicker">Testimonials</p>
          <h2 className="mt-2 text-3xl font-bold text-black sm:text-4xl">What candidates and recruiters notice first</h2>
          <FlipFadeText
            words={['TRUST', 'CLARITY', 'SPEED', 'FIT']}
            interval={2200}
            className="mt-2"
            textClassName="text-2xl font-bold text-black sm:text-3xl"
            letterDuration={0.42}
            staggerDelay={0.06}
            exitStaggerDelay={0.03}
          />
          <p className="mt-3 text-sm leading-6 text-black sm:text-base">
            Feedback focused on the IntelliHire workflow: clearer profiles, cleaner
            shortlists, and job details that are easier to compare.
          </p>
        </div>
      </div>

      <div className="relative mx-auto flex w-full max-w-7xl flex-col items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
        <Marquee pauseOnHover className="[--duration:26s]">
          {firstRow.map((review) => (
            <ReviewCard key={`${review.name}-${review.role}`} {...review} />
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover className="[--duration:26s]">
          {secondRow.map((review) => (
            <ReviewCard key={`${review.name}-${review.role}`} {...review} />
          ))}
        </Marquee>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[var(--color-background)] to-transparent sm:w-40" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[var(--color-background)] to-transparent sm:w-40" />
      </div>
    </section>
  )
}
