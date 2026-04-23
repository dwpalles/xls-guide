import React from 'react'

export default function CategoryPills({ categories, categoryI18n, lang, activeCategory, onSelectCategory, ui }) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelectCategory('all')}
        className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-150 border ${
          activeCategory === 'all'
            ? 'bg-[#27ae60] text-[#131613] border-[#27ae60] font-bold'
            : 'bg-[#0c0e0c] text-[#8aaa8d] border-[#243424] hover:border-[#27ae60] hover:text-[#27ae60]'
        }`}
      >
        {ui.allCategories}
      </button>
      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => onSelectCategory(cat)}
          className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-150 border ${
            activeCategory === cat
              ? 'bg-[#1c201c] text-[#27ae60] border-[#27ae60] font-bold'
              : 'bg-[#0c0e0c] text-[#8aaa8d] border-[#243424] hover:border-[#27ae60] hover:text-[#27ae60]'
          }`}
        >
          {categoryI18n[cat]?.[lang] || cat}
        </button>
      ))}
    </div>
  )
}
