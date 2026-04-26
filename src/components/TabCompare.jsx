import React, { useState, useMemo } from 'react'
import { functions, getOOName, isUnavailable } from '../data/functions'

export default function TabCompare({ lang, ui, onNavigate }) {
  const [search, setSearch] = useState('')

  // Retorna o nome Excel localizado pelo idioma ativo
  const getExcelName = (fn) => fn[`excel_${lang}`] || fn.excel

  const results = useMemo(() => {
    if (!search.trim()) return []
    const q = search.replace(/^=/, '').toUpperCase().trim()
    return functions.filter(fn =>
      (fn.aliases || []).some(a => a.toUpperCase().includes(q)) ||
      fn.id.toUpperCase().includes(q) ||
      fn.excel?.toUpperCase().includes(q) ||
      fn.excel_pt?.toUpperCase().includes(q) ||
      fn.excel_es?.toUpperCase().includes(q) ||
      fn.excel_fr?.toUpperCase().includes(q) ||
      fn.google?.toUpperCase().includes(q) ||
      fn.openoffice_pt?.toUpperCase().includes(q)
    )
  }, [search])

  const ooUnavail     = fn => fn.openoffice_available === false || isUnavailable(getOOName(fn, lang))
  const excelUnavail  = fn => isUnavailable(fn.excel)
  const googleUnavail = fn => isUnavailable(fn.google)

  return (
    <div className="flex flex-col gap-6">
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8aaa8d]">🔍</span>
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder={ui.comparePlaceholder}
          autoComplete="off"
          className="w-full bg-[#0c0e0c] border border-[#243424] rounded-xl pl-9 pr-4 py-3 text-[#f1f5f0] placeholder-[#8aaa8d] focus:outline-none focus:border-[#27ae60] transition-colors"
          autoFocus
        />
        {search && (
          <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8aaa8d] hover:text-[#f1f5f0] text-lg">×</button>
        )}
      </div>

      {search && results.length === 0 && (
        <p className="text-[#8aaa8d] text-sm text-center py-8">
          {ui.compareNoResults} <span className="text-[#f1f5f0] font-mono">"{search}"</span>
        </p>
      )}

      {results.length > 0 && (
        <div className="overflow-x-auto rounded-xl border border-[#243424]">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#243424]">
                <th className="text-left px-4 py-3 text-[#22d3ee] font-semibold bg-[#1c201c]">{ui.colExcel}</th>
                <th className="text-left px-4 py-3 text-[#facc15] font-semibold bg-[#1c201c]">{ui.colOO}</th>
                <th className="text-left px-4 py-3 text-[#ea590c] font-semibold bg-[#1c201c]">{ui.colGoogle}</th>
                <th className="text-left px-4 py-3 text-[#27ae60] font-semibold bg-[#1c201c]">{ui.colExcelOriginal}</th>
              </tr>
            </thead>
            <tbody>
              {results.map((fn, i) => {
                const ooName = getOOName(fn, lang)
                const excelName = getExcelName(fn)
                return (
                  <tr key={fn.id} className={`border-b border-[#243424] last:border-0 ${i % 2 === 0 ? 'bg-[#131613]' : 'bg-[#1c201c]/60'}`}>
                    <td className="px-4 py-3">
                      {excelUnavail(fn) ? <span className="text-[#8aaa8d] italic text-xs">{ui.notAvailable}</span>
                        : <button onClick={() => onNavigate('excel', fn.id)}
                            className="font-mono text-[#22d3ee] hover:underline font-medium text-left">{excelName}</button>}
                    </td>
                    <td className="px-4 py-3">
                      {ooUnavail(fn) ? <span className="text-[#8aaa8d] italic text-xs">{ui.notAvailable}</span>
                        : <button onClick={() => onNavigate('openoffice', fn.id)}
                            className="font-mono text-[#facc15] hover:underline font-medium text-left">{ooName}</button>}
                    </td>
                    <td className="px-4 py-3">
                      {googleUnavail(fn) ? <span className="text-[#8aaa8d] italic text-xs">{ui.notAvailable}</span>
                        : <div className="flex items-center gap-2">
                            <button onClick={() => onNavigate('google', fn.id)}
                              className="font-mono text-[#ea590c] hover:underline font-medium text-left">{fn.google}</button>
                            {fn.google_exclusive && (
                              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#3a1a00] text-[#ea590c]">
                                {ui.googleOnly}
                              </span>
                            )}
                          </div>}
                    </td>
                    <td className="px-4 py-3">
                      {excelUnavail(fn) ? <span className="text-[#8aaa8d] italic text-xs">{ui.notAvailable}</span>
                        : <span className="font-mono text-[#27ae60] font-medium">{fn.excel}</span>}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}


    </div>
  )
}
