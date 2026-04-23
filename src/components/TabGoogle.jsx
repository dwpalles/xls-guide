import React, { useState, useMemo } from 'react'
import { functions, categories, categoryI18n, isUnavailable } from '../data/functions'
import CategoryPills from './CategoryPills'
import FunctionCard from './FunctionCard'

export default function TabGoogle({ lang, ui, favorites, onToggleFavorite, favDisabled }) {
  const [category, setCategory] = useState('all')

  const filtered = useMemo(() => {
    return functions.filter(fn => {
      if (isUnavailable(fn.google)) return false
      if (category !== 'all' && fn.category !== category) return false
      return true
    })
  }, [category])

  return (
    <div className="flex flex-col gap-4">
      <CategoryPills
        categories={categories} categoryI18n={categoryI18n} lang={lang}
        activeCategory={category} onSelectCategory={setCategory} ui={ui}
      />
      <div className="text-[#8aaa8d] text-xs">{filtered.length} {ui.functions}</div>
      {filtered.length === 0 && <p className="text-[#8aaa8d] text-sm py-8 text-center">{ui.noResults}</p>}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map(fn => {
          const badges = fn.google_exclusive ? [{ label: ui.googleOnly, bg: '#3a1a00', color: '#e67e22' }] : []
          const fav = favorites.some(f => f.id === fn.id && f.platform === 'google')
          return (
            <FunctionCard
              key={fn.id} fnId={fn.id} platform="google"
              name={fn.google} description={fn.description?.[lang]}
              syntax={fn.syntax?.google} example={fn.example?.[lang]}
              badges={badges} accentColor="#e67e22"
              syntaxLabel={ui.syntax} exampleLabel={ui.example}
              isFavorited={fav} onToggleFavorite={onToggleFavorite}
              favDisabled={!fav && favDisabled}
            />
          )
        })}
      </div>
    </div>
  )
}
