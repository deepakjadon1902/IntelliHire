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
    { title: 'Job type', key: 'jobTypes', items: options.jobTypes },
    { title: 'Positions', key: 'positions', items: options.positions },
  ]

  return (
    <div className="w-full">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-black">Filters</h2>
          <p className="mt-1 text-xs text-black">Refine the job list.</p>
        </div>
        <Button
          type="button"
          variant="ghost"
          onClick={clearAll}
          className="h-8 px-2 text-xs text-black hover:bg-[rgba(91,76,202,0.1)]"
        >
          Clear
        </Button>
      </div>

      <div className="max-h-[70vh] space-y-5 overflow-y-auto pr-1 custom-scrollbar">
        {groups.map((data) => (
          <div key={data.title} className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-black">{data.title}</h3>

            <div className="flex flex-wrap gap-2">
              {data.items.map((item, idx) => {
                const itemId = `${data.key}-${idx}`
                const isSelected = filters[data.key].includes(item)

                return (
                  <button
                    key={itemId}
                    type="button"
                    onClick={() => toggleFilter(data.key, item)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                      isSelected
                        ? 'border-[rgba(91,76,202,0.62)] bg-[rgba(91,76,202,0.16)] text-black'
                        : 'border-[var(--color-border)] bg-white/70 text-black hover:bg-white hover:text-black'
                    }`}
                    aria-pressed={isSelected}
                  >
                    {item}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FilterCard
