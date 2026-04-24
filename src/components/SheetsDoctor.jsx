import React, { useState, useMemo } from 'react'
import { searchFunctions, getOOName, getOOSyntax, isUnavailable } from '../data/functions'

export default function SheetsDoctor({ lang, ui, onNavigate }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  const results = useMemo(() => searchFunctions(query), [query])

  return (
    <>
      <button
        onClick={() => setOpen(o => !o)}
        title={ui.doctorTitle}
        className={`fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold shadow-lg transition-all duration-200 ${
          open
            ? 'bg-[#27ae60] text-[#131613] border-2 border-black scale-110'
            : 'bg-[#1c201c] text-[#27ae60] border-2 border-[#27ae60] hover:scale-105'
        }`}
      >
        ƒx
      </button>

      {open && (
        <div className="fixed bottom-20 right-6 z-50 w-96 sm:w-[420px] max-h-[70vh] flex flex-col rounded-2xl border-2 border-black bg-[#131613] shadow-2xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#243424] bg-[#1c201c]">
            <div>
              <span className="font-bold text-[#27ae60] text-sm">{ui.doctorTitle}</span>
              <p className="text-[#8aaa8d] text-xs mt-0.5">{ui.doctorHint}</p>
            </div>
            <button onClick={() => setOpen(false)} className="text-[#8aaa8d] hover:text-[#f1f5f0] text-lg leading-none">×</button>
          </div>

          <div className="px-3 pt-3 pb-2">
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder={ui.doctorPlaceholder}
              autoFocus
              className="w-full bg-[#0c0e0c] border border-[#243424] rounded-lg px-3 py-2 text-sm font-mono text-[#f1f5f0] placeholder-[#8aaa8d] focus:outline-none focus:border-[#27ae60] transition-colors"
            />
          </div>

          <div className="overflow-y-auto flex-1 px-3 pb-3">
            {query && results.length === 0 && (
              <p className="text-[#8aaa8d] text-xs text-center py-4">{ui.noResults}</p>
            )}

            {results.map(fn => {
              const oo = getOOName(fn, lang)
              return (
                <div key={fn.id} className="mb-3 rounded-xl border border-[#243424] bg-[#1c201c] overflow-hidden">
                  <div className="px-3 py-2 border-b border-[#243424]/50">
                    <span className="text-[10px] font-bold text-[#22d3ee] uppercase tracking-wider">Excel</span>
                    {isUnavailable(fn.excel)
                      ? <div className="text-[#8aaa8d] text-xs italic mt-0.5">{ui.notAvailable}</div>
                      : <>
                          <div className="font-mono text-sm font-bold mt-0.5">
                            <button onClick={() => { onNavigate('excel', fn.id); setOpen(false) }}
                              className="text-[#22d3ee] hover:underline text-left">
                              {fn.excel}
                            </button>
                          </div>
                          <div className="font-mono text-xs text-[#4a7a8a] mt-0.5 break-all">{fn.syntax?.excel}</div>
                        </>}
                  </div>
                  <div className="px-3 py-2 border-b border-[#243424]/50">
                    <span className="text-[10px] font-bold text-[#facc15] uppercase tracking-wider">OpenOffice</span>
                    {!oo || isUnavailable(oo)
                      ? <div className="text-[#8aaa8d] text-xs italic mt-0.5">{ui.notAvailable}</div>
                      : <>
                          <div className="font-mono text-sm font-bold mt-0.5">
                            <button onClick={() => { onNavigate('openoffice', fn.id); setOpen(false) }}
                              className="text-[#facc15] hover:underline text-left">
                              {oo}
                            </button>
                          </div>
                          <div className="font-mono text-xs text-[#5a5010] mt-0.5 break-all">{getOOSyntax(fn, lang)}</div>
                        </>}
                  </div>
                  <div className="px-3 py-2 border-b border-[#243424]/50">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-bold text-[#ea590c] uppercase tracking-wider">Google Sheets</span>
                      {fn.google_exclusive && (
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-[#3a1a00] text-[#ea590c]">{ui.googleOnly}</span>
                      )}
                    </div>
                    {isUnavailable(fn.google)
                      ? <div className="text-[#8aaa8d] text-xs italic mt-0.5">{ui.notAvailable}</div>
                      : <>
                          <div className="font-mono text-sm font-bold mt-0.5">
                            <button onClick={() => { onNavigate('google', fn.id); setOpen(false) }}
                              className="text-[#ea590c] hover:underline text-left">
                              {fn.google}
                            </button>
                          </div>
                          <div className="font-mono text-xs text-[#6a2a0a] mt-0.5 break-all">{fn.syntax?.google}</div>
                        </>}
                  </div>
                  <div className="px-3 py-2 border-t border-[#243424]/50">
                    <span className="text-[10px] font-bold text-[#27ae60] uppercase tracking-wider">Excel Original</span>
                    {isUnavailable(fn.excel)
                      ? <div className="text-[#8aaa8d] text-xs italic mt-0.5">{ui.notAvailable}</div>
                      : <div className="font-mono text-sm font-bold text-[#27ae60] mt-0.5">{fn.excel}</div>}
                  </div>
                </div>
              )
            })}

            {!query && (
              <p className="text-[#8aaa8d] text-xs text-center py-4">
                {lang === 'pt' ? 'Ex: PROCV, SOMA, QUERY, SE...' :
                 lang === 'es' ? 'Ej: BUSCARV, SUMA, QUERY, SI...' :
                 lang === 'fr' ? 'Ex: RECHERCHEV, SOMME, QUERY, SI...' :
                 'e.g. VLOOKUP, SUM, QUERY, IF...'}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  )
}
