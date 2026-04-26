import React, { useState, useMemo } from 'react'
import { functions, categories, categoryI18n, isUnavailable } from '../data/functions'
import CategoryPills from './CategoryPills'
import FunctionCard from './FunctionCard'

export default function TabExcel({ lang, ui, favorites, onToggleFavorite, favDisabled }) {
  const [category, setCategory] = useState('all')

  // Retorna o nome Excel localizado pelo idioma ativo
  const getExcelName = (fn) => fn[`excel_${lang}`] || fn.excel

  const filtered = useMemo(() => {
    return functions.filter(fn => {
      if (isUnavailable(fn.excel)) return false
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
          const badges = fn.excel_exclusive ? [{ label: ui.excelOnly, bg: '#0a2a3a', color: '#22d3ee' }] : []
          const fav = favorites.some(f => f.id === fn.id && f.platform === 'excel')
          return (
            <FunctionCard
              key={fn.id} fnId={fn.id} platform="excel"
              name={getExcelName(fn)} description={fn.description?.[lang]}
              syntax={fn.syntax?.excel} example={fn.example?.[lang]}
              badges={badges} accentColor="#22d3ee"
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
