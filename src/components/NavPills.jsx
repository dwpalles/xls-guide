import React from 'react'

const COLORS = {
  favorites:  { active: 'bg-[#e53e3e] text-white',        hover: 'hover:text-[#e53e3e] hover:border-[#e53e3e]' },
  excel:      { active: 'bg-[#22d3ee] text-[#131613]',    hover: 'hover:text-[#22d3ee] hover:border-[#22d3ee]' },
  openoffice: { active: 'bg-[#fb923c] text-[#131613]',    hover: 'hover:text-[#fb923c] hover:border-[#fb923c]' },
  google:     { active: 'bg-[#e67e22] text-[#131613]',    hover: 'hover:text-[#e67e22] hover:border-[#e67e22]' },
  compare:    { active: 'bg-[#27ae60] text-[#131613]',    hover: 'hover:text-[#27ae60] hover:border-[#27ae60]' },
}

export default function NavPills({ nav, navKeys, active, onSelect, favCount }) {
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {navKeys.map((key, i) => {
        const c = COLORS[key] || COLORS.compare
        const isActive = active === key
        return (
          <button
            key={key}
            onClick={() => onSelect(key)}
            className={`px-4 py-2 rounded-full text-sm font-bold transition-all duration-150 flex items-center gap-1.5 ${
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
