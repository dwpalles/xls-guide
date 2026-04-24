import React from 'react'

const COLORS = {
  favorites:  { active: 'bg-[#e53e3e] text-white',        hover: 'hover:text-[#e53e3e] hover:border-[#e53e3e]' },
  excel:      { active: 'bg-[#22d3ee] text-[#131613]',    hover: 'hover:text-[#22d3ee] hover:border-[#22d3ee]' },
  openoffice: { active: 'bg-[#facc15] text-[#131613]',    hover: 'hover:text-[#facc15] hover:border-[#facc15]' },
  google:     { active: 'bg-[#ea590c] text-white',         hover: 'hover:text-[#ea590c] hover:border-[#ea590c]' },
  compare:    { active: 'bg-[#27ae60] text-[#131613]',    hover: 'hover:text-[#27ae60] hover:border-[#27ae60]' },
}

export default function NavPills({ nav, navKeys, active, onSelect, favCount }) {
  return (
    <div className="flex flex-wrap gap-2 mb-6 sticky top-0 z-40 bg-[#121212] py-3 -mx-4 px-4">
      {navKeys.map((key, i) => {
        const c = COLORS[key] || COLORS.compare
        const isActive = active === key
        return (
          <button
            key={key}
            onClick={() => onSelect(key)}
            className={`px-4 py-2 rounded-full text-sm font-bold transition-all duration-150 items-center gap-1.5 ${
              key === 'compare' ? 'hidden sm:flex' : 'flex'
            } ${
              isActive
                ? c.active
                : `bg-[#0c0e0c] text-[#d1d5db] border border-[#243424] ${c.hover}`
            }`}
          >
            {key === 'favorites' && (
              <span className={isActive ? '' : 'text-[#e53e3e]'}>♥</span>
            )}
            {nav[i]}
            {key === 'favorites' && favCount > 0 && (
              <span className={`text-xs font-bold px-1.5 py-0.5 rounded-full ${
                isActive ? 'bg-white/30 text-white' : 'bg-[#e53e3e]/20 text-[#e53e3e]'
              }`}>
                {favCount}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
