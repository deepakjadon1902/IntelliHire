import React from 'react'
import { Button } from './ui/button'

const FilterCard = ({ filters, setFilters, options }) => {
  const toggleFilter = (group, value) => {
    setFilters((prev) => {
      const exists = prev[group].includes(value)
      return {
        ...prev,
        [group]: exists
          ? prev[group].filter((v) => v !== value)
          : [...prev[group], value],
      }
    })
  }

  const clearAll = () => {
    setFilters({ locations: [], salaries: [], jobTypes: [], positions: [] })
  }

  const groups = [
    { title: 'Location', key: 'locations', items: options.locations },
    { title: 'Salary', key: 'salaries', items: options.salaries },
    { title: 'Job Type', key: 'jobTypes', items: options.jobTypes },
    { title: 'Positions', key: 'positions', items: options.positions },
  ]

  return (
    <div
      className="
        w-full
        rounded-2xl
        border border-white/10
        bg-white/8
        backdrop-blur-xl
        shadow-[0_18px_40px_rgba(15,23,42,0.9)]
        p-4 sm:p-5
      "
    >
      <div className="mb-3">
        <h1 className="font-semibold text-base sm:text-lg text-white">
          Filter Jobs
        </h1>
        <p className="text-xs text-slate-300 mt-1">
          Refine by location, salary, type, and positions.
        </p>
      </div>

      <div className="space-y-4 mt-2 max-h-[70vh] overflow-y-auto pr-1 custom-scrollbar">
        {groups.map((data) => (
          <div key={data.title} className="space-y-2">
            <h2 className="text-xs sm:text-sm font-medium text-[#93c5fd]">
              {data.title}
            </h2>

            <div className="flex flex-wrap gap-2">
              {data.items.map((item, idx) => {
                const itemId = `${data.key}-${idx}`
                const isSelected = filters[data.key].includes(item)

                return (
                  <button
                    key={itemId}
                    type="button"
                    onClick={() => toggleFilter(data.key, item)}
                    className={`
                      inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs sm:text-sm
                      transition-all
                      ${isSelected
                        ? 'border-blue-400/60 bg-blue-500/20 text-blue-100 shadow-[0_0_18px_rgba(59,130,246,0.35)]'
                        : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10'}
                    `}
                    aria-pressed={isSelected}
                  >
                    <span className="h-2 w-2 rounded-full bg-current opacity-70" />
                    {item}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          onClick={clearAll}
          className="w-full border-white/20 bg-white/5 text-white hover:bg-white/10"
        >
          Clear Filters
        </Button>
      </div>
    </div>
  )
}

export default FilterCard
