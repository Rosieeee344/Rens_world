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
    <div className="flex gap-2 flex-wrap justify-center py-2">
      {TABS.map(({ label, value }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          className={[
            'px-5 py-2 rounded-full text-sm font-medium transition-all border-2',
            active === value
              ? 'bg-brand-600 text-white border-brand-600 shadow-md shadow-brand-200 dark:shadow-brand-900/50'
              : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border-brand-100 dark:border-gray-800 hover:border-brand-400 dark:hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-400 hover:shadow-sm',
          ].join(' ')}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

export type { FilterOption }
