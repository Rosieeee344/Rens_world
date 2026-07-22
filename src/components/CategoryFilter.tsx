import type { Category } from '../lib/database.types'

type FilterOption = Category | 'all'

interface CategoryFilterProps {
  active: FilterOption
  onChange: (category: FilterOption) => void
}

const TABS: { label: string; value: FilterOption }[] = [
  { label: 'All', value: 'all' },
  { label: 'Bags', value: 'bags' },
  { label: 'Dresses', value: 'dresses' },
  { label: 'Hygiene', value: 'hygiene' },
]

export function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  return (
    <div className="flex gap-2 flex-wrap justify-center py-4">
      {TABS.map(({ label, value }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          className={[
            'px-5 py-2 rounded-full text-sm font-medium transition-colors border',
            active === value
              ? 'bg-rose-600 text-white border-rose-600'
              : 'bg-white text-gray-700 border-gray-200 hover:border-rose-400 hover:text-rose-600',
          ].join(' ')}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

export type { FilterOption }
