import React from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { setSearchedQuery } from '@/redux/jobSlice'
import { ArrowRight, Brain, Code2, Database, Layers, Palette, Shield, TrendingUp, Users } from 'lucide-react'

const categories = [
  { name: 'Frontend Developer', icon: Code2, query: 'frontend|react|ui|javascript' },
  { name: 'Backend Developer', icon: Database, query: 'backend|node|api|server' },
  { name: 'Data Science', icon: Brain, query: 'data science|ml|ai|analytics|python' },
  { name: 'Graphic Designer', icon: Palette, query: 'graphic|design|visual|creative' },
  { name: 'FullStack Developer', icon: Layers, query: 'fullstack|frontend|backend|mern' },
  { name: 'DevOps Engineer', icon: Shield, query: 'devops|cloud|aws|docker|kubernetes' },
  { name: 'Product Manager', icon: TrendingUp, query: 'product manager|product|strategy|roadmap' },
  { name: 'UI/UX Designer', icon: Users, query: 'ui|ux|designer|figma|wireframe' },
]

const CategoryCarousel = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const exploreCategory = (categoryQuery) => {
    dispatch(setSearchedQuery(categoryQuery))
    navigate('/jobs')
  }

  return (
    <section className="bg-black py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Explore by Category</h2>
          <p className="text-gray-300 mt-2">Find opportunities that match your skills and interests</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <button
                key={category.name}
                onClick={() => exploreCategory(category.query)}
                className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#111827] to-[#0b1220] p-5 text-left hover:border-blue-500/40 hover:shadow-[0_20px_50px_rgba(29,78,216,0.25)] transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-600/20 border border-blue-400/30 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-blue-300" />
                </div>
                <h3 className="text-white font-semibold">{category.name}</h3>
                <p className="text-xs text-slate-300 mt-1">Covers intern, freelance, full-time and remote openings</p>
                <div className="inline-flex items-center text-blue-300 text-sm font-medium mt-4">
                  Explore
                  <ArrowRight className="w-4 h-4 ml-1" />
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
