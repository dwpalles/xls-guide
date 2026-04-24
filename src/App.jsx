import React, { useState, useCallback } from 'react'
import { useLang } from './hooks/useLang'
import Header from './components/Header'
import Footer from './components/Footer'
import NavPills from './components/NavPills'
import TabExcel from './components/TabExcel'
import TabOpenOffice from './components/TabOpenOffice'
import TabGoogle from './components/TabGoogle'
import TabCompare from './components/TabCompare'
import TabFavorites from './components/TabFavorites'
import SheetsDoctor from './components/SheetsDoctor'

const MAX_FAVORITES = 20

function loadFavorites() {
  try {
    const raw = localStorage.getItem('sheets-ref-favorites')
    return raw ? JSON.parse(raw) : []
  } catch { return [] }
}

function saveFavorites(favs) {
  localStorage.setItem('sheets-ref-favorites', JSON.stringify(favs))
}

export default function App() {
  const { lang, setLang, ui } = useLang()
  const [view, setView] = useState('excel')
  const [favorites, setFavorites] = useState(loadFavorites)

  const handleToggleFavorite = useCallback((id, platform) => {
    setFavorites(prev => {
      const idx = prev.findIndex(f => f.id === id && f.platform === platform)
      let next
      if (idx >= 0) {
        next = prev.filter((_, i) => i !== idx)
      } else {
        if (prev.length >= MAX_FAVORITES) return prev
        next = [...prev, { id, platform }]
      }
      saveFavorites(next)
      return next
    })
  }, [])

  const handleNavigate = useCallback((platform, fnId) => {
    const viewMap = { excel: 'excel', openoffice: 'openoffice', google: 'google' }
    setView(viewMap[platform] || platform)
    setTimeout(() => {
      const el = document.getElementById(`${platform}-${fnId}`)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
        el.style.transition = 'border-color 0.3s'
        el.style.borderColor = '#27ae60'
        setTimeout(() => { el.style.borderColor = '' }, 1500)
      }
    }, 120)
  }, [])

  const favDisabled = favorites.length >= MAX_FAVORITES

  const favProps = { favorites, onToggleFavorite: handleToggleFavorite, favDisabled }

  return (
    <div className="min-h-screen flex flex-col bg-[#121212]">
      <Header lang={lang} setLang={setLang} />

      <main className="mx-auto w-full max-w-7xl px-4 py-6 flex-1 relative">
        {/* Watermark */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0"
          style={{ opacity: 0.07 }}
        >
          <img src="/why_card_dark.png" alt="" className="w-72" draggable="false" />
        </div>

        <NavPills
          nav={ui.nav}
          navKeys={ui.navKeys}
          active={view}
          onSelect={setView}
          favCount={favorites.length}
        />

        <div key={view} className="relative z-10">
          {view === 'favorites'  && <TabFavorites  lang={lang} ui={ui} {...favProps} />}
          {view === 'excel'      && <TabExcel      lang={lang} ui={ui} {...favProps} />}
          {view === 'openoffice' && <TabOpenOffice lang={lang} ui={ui} {...favProps} />}
          {view === 'google'     && <TabGoogle     lang={lang} ui={ui} {...favProps} />}
          {view === 'compare'    && <TabCompare    lang={lang} ui={ui} onNavigate={handleNavigate} />}
        </div>
      </main>

      <Footer />
      <SheetsDoctor lang={lang} ui={ui} onNavigate={handleNavigate} />
    </div>
  )
}
