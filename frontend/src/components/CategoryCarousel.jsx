import React from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { setSearchedQuery } from '@/redux/jobSlice'
import { ArrowRight, Brain, Code2, Database, Layers, Palette, Shield, TrendingUp, Users } from 'lucide-react'
import FlipFadeText from './ui/flip-fade-text'

const categories = [
  { name: 'Frontend Developer', icon: Code2, query: 'frontend|react|ui|javascript', desc: 'Interfaces, React apps, accessibility, and product UI.' },
  { name: 'Backend Developer', icon: Database, query: 'backend|node|api|server', desc: 'APIs, databases, authentication, and scalable services.' },
  { name: 'Data Science', icon: Brain, query: 'data science|ml|ai|analytics|python', desc: 'Analytics, ML models, Python, and business insights.' },
  { name: 'Graphic Designer', icon: Palette, query: 'graphic|design|visual|creative', desc: 'Brand assets, visual systems, campaigns, and layouts.' },
  { name: 'Full Stack Developer', icon: Layers, query: 'fullstack|frontend|backend|mern', desc: 'End-to-end web apps from database to interface.' },
  { name: 'DevOps Engineer', icon: Shield, query: 'devops|cloud|aws|docker|kubernetes', desc: 'Cloud, CI/CD, deployment, monitoring, and reliability.' },
  { name: 'Product Manager', icon: TrendingUp, query: 'product manager|product|strategy|roadmap', desc: 'Roadmaps, discovery, execution, and team alignment.' },
  { name: 'UI/UX Designer', icon: Users, query: 'ui|ux|designer|figma|wireframe', desc: 'Research, wireframes, prototypes, and design systems.' },
]

const CategoryCarousel = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const exploreCategory = (categoryQuery) => {
    dispatch(setSearchedQuery(categoryQuery))
    navigate('/jobs')
  }

  return (
    <section className="balanced-section bg-[var(--color-background)]">
      <div className="app-container">
        <div className="mb-8 max-w-2xl">
          <p className="section-kicker">Explore by category</p>
          <div className="mt-2 flex flex-col gap-1">
            <h2 className="text-3xl font-bold text-black sm:text-4xl">Search by the work you are ready to do</h2>
            <FlipFadeText
              words={['FRONTEND', 'BACKEND', 'DESIGN', 'DATA', 'DEVOPS']}
              interval={2100}
              className="justify-start"
              textClassName="text-2xl font-bold text-black sm:text-3xl"
              letterDuration={0.45}
              staggerDelay={0.06}
              exitStaggerDelay={0.03}
            />
          </div>
          <p className="mt-3 text-sm text-black sm:text-base">
            Each category groups roles by practical skills so candidates can search
            faster and recruiters can describe work more clearly.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <button
                key={category.name}
                onClick={() => exploreCategory(category.query)}
                className="group rounded-lg border border-[var(--color-border)] bg-white/80 p-4 text-left transition hover:border-[rgba(91,76,202,0.42)] hover:bg-white"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[rgba(91,76,202,0.12)] text-black">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-black">{category.name}</h3>
                <p className="mt-2 min-h-[3rem] text-sm leading-6 text-black">{category.desc}</p>
                <div className="mt-4 inline-flex items-center text-sm font-semibold text-black">
                  Explore roles
                  <ArrowRight className="ml-1 h-4 w-4 transition group-hover:translate-x-0.5" />
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default CategoryCarousel
