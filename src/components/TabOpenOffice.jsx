import React, { useState, useMemo } from 'react'
import { functions, categories, categoryI18n, getOOName, getOOSyntax, isUnavailable } from '../data/functions'
import CategoryPills from './CategoryPills'
import FunctionCard from './FunctionCard'

export default function TabOpenOffice({ lang, ui, favorites, onToggleFavorite, favDisabled }) {
  const [category, setCategory] = useState('all')

  const filtered = useMemo(() => {
    return functions.filter(fn => {
      if (fn.openoffice_available === false) return false
      const ooName = getOOName(fn, lang)
      if (!ooName || isUnavailable(ooName)) return false
      if (category !== 'all' && fn.category !== category) return false
      return true
    })
  }, [category, lang])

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
          const ooName   = getOOName(fn, lang)
          const ooSyntax = getOOSyntax(fn, lang)
          const fav = favorites.some(f => f.id === fn.id && f.platform === 'openoffice')
          return (
            <FunctionCard
              key={fn.id} fnId={fn.id} platform="openoffice"
              name={ooName} description={fn.description?.[lang]}
              syntax={ooSyntax} example={fn.example?.[lang]}
              badges={[]} accentColor="#facc15"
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
