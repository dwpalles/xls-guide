import React, { useState } from 'react'

export default function FunctionCard({
  fnId, platform, name, description, syntax, example,
  badges = [], accentColor = '#27ae60',
  syntaxLabel = 'Sintaxe', exampleLabel = 'Exemplo',
  isFavorited, onToggleFavorite, favDisabled,
}) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div id={`${platform}-${fnId}`} className="card-enter rounded-xl border border-[#243424] bg-[#1c201c] p-4 flex flex-col gap-3 hover:border-[#2e482e] transition-colors">
      <div className="flex items-start justify-between gap-2">
        <span className="font-mono text-base font-bold" style={{ color: accentColor }}>
          {name}
        </span>
        <div className="flex items-center gap-2 shrink-0">
          {badges.map(b => (
            <span key={b.label} className="text-[10px] font-bold px-2 py-0.5 rounded-full"
              style={{ backgroundColor: b.bg, color: b.color }}>
              {b.label}
            </span>
          ))}
          <button
            onClick={() => onToggleFavorite && onToggleFavorite(fnId, platform)}
            title={isFavorited ? 'Remover dos favoritos' : favDisabled ? 'Limite atingido' : 'Adicionar aos favoritos'}
            className={`text-lg leading-none transition-colors ${
              isFavorited
                ? 'text-[#e53e3e]'
                : favDisabled
                  ? 'text-[#2a3a2a] cursor-not-allowed'
                  : 'text-[#2a3a2a] hover:text-[#e53e3e]'
            }`}
          >
            {isFavorited ? '♥' : '♡'}
          </button>
          <button
            onClick={() => setExpanded(e => !e)}
            className="text-[#8aaa8d] hover:text-[#f1f5f0] text-xs select-none"
          >
            {expanded ? '▲' : '▼'}
          </button>
        </div>
      </div>

      <p className="text-[#c8d8c9] text-sm leading-relaxed">{description}</p>

      {expanded && (
        <div className="flex flex-col gap-2 pt-2 border-t border-[#243424]">
          {syntax && (
            <div>
              <span className="text-[#8aaa8d] text-xs uppercase tracking-widest">{syntaxLabel}</span>
              <div className="mt-1 font-mono text-xs bg-[#0c0e0c] rounded-lg px-3 py-2 text-[#86efac] break-all">
                {syntax}
              </div>
            </div>
          )}
          {example && (
            <div>
              <span className="text-[#8aaa8d] text-xs uppercase tracking-widest">{exampleLabel}</span>
              <div className="mt-1 font-mono text-xs bg-[#0c0e0c] rounded-lg px-3 py-2 text-[#fde68a] break-all">
                {example}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
