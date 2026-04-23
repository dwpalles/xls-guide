import React from 'react'
import { functions, getOOName, getOOSyntax } from '../data/functions'
import FunctionCard from './FunctionCard'

const PLATFORM_META = {
  excel:      { label: 'Excel',      color: '#22d3ee', getDisplay: (fn)       => fn.excel,            getSyntax: (fn)       => fn.syntax?.excel },
  openoffice: { label: 'OpenOffice', color: '#fb923c', getDisplay: (fn, lang) => getOOName(fn, lang),  getSyntax: (fn, lang) => getOOSyntax(fn, lang) },
  google:     { label: 'Google',     color: '#e67e22', getDisplay: (fn)       => fn.google,           getSyntax: (fn)       => fn.syntax?.google },
}

export default function TabFavorites({ lang, ui, favorites, onToggleFavorite }) {
  if (favorites.length === 0) {
    return (
      <div className="text-center py-20 text-[#8aaa8d]">
        <div className="text-5xl mb-4 opacity-20">♡</div>
        <p className="text-sm">{ui.favoritesEmpty}</p>
      </div>
    )
  }

  const favItems = favorites
    .map(({ id, platform }) => {
      const fn = functions.find(f => f.id === id)
      return fn ? { fn, platform } : null
    })
    .filter(Boolean)

  return (
    <div className="flex flex-col gap-4">
      <div className="text-[#8aaa8d] text-xs">{favItems.length} / 20</div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {favItems.map(({ fn, platform }) => {
          const meta   = PLATFORM_META[platform]
          const name   = meta.getDisplay(fn, lang)
          const syntax = meta.getSyntax(fn, lang)
          const badge  = [{ label: meta.label, bg: '#0c0e0c', color: meta.color }]
          return (
            <FunctionCard
              key={`${fn.id}-${platform}`}
              fnId={fn.id} platform={platform}
              name={name} description={fn.description?.[lang]}
              syntax={syntax} example={fn.example?.[lang]}
              badges={badge} accentColor={meta.color}
              syntaxLabel={ui.syntax} exampleLabel={ui.example}
              isFavorited={true} onToggleFavorite={onToggleFavorite}
              favDisabled={false}
            />
          )
        })}
      </div>
    </div>
  )
}
