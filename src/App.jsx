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

  const favDisabled = favorites.length >= MAX_FAVORITES

  const favProps = { favorites, onToggleFavorite: handleToggleFavorite, favDisabled }

  return (
    <div className="min-h-screen flex flex-col bg-[#121212]">
      <Header lang={lang} setLang={setLang} />

      <main className="mx-auto w-full max-w-7xl px-4 py-6 flex-1">
        <NavPills
          nav={ui.nav}
          navKeys={ui.navKeys}
          active={view}
          onSelect={setView}
          favCount={favorites.length}
        />

        <div key={view}>
          {view === 'favorites'  && <TabFavorites  lang={lang} ui={ui} {...favProps} />}
          {view === 'excel'      && <TabExcel      lang={lang} ui={ui} {...favProps} />}
          {view === 'openoffice' && <TabOpenOffice lang={lang} ui={ui} {...favProps} />}
          {view === 'google'     && <TabGoogle     lang={lang} ui={ui} {...favProps} />}
          {view === 'compare'    && <TabCompare    lang={lang} ui={ui} />}
        </div>
      </main>

      <Footer />
      <SheetsDoctor lang={lang} ui={ui} />
    </div>
  )
}
