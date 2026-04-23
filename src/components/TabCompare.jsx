import React, { useState, useMemo } from 'react'
import { functions, getOOName, isUnavailable, buildDocUrl } from '../data/functions'

export default function TabCompare({ lang, ui }) {
  const [search, setSearch] = useState('')

  const results = useMemo(() => {
    if (!search.trim()) return []
    const q = search.replace(/^=/, '').toUpperCase().trim()
    return functions.filter(fn =>
      (fn.aliases || []).some(a => a.toUpperCase().includes(q)) ||
      fn.id.toUpperCase().includes(q) ||
      fn.excel?.toUpperCase().includes(q) ||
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
                <th className="text-left px-4 py-3 text-[#22d3ee] font-semibold bg-[#1c201c]">Excel</th>
                <th className="text-left px-4 py-3 text-[#fb923c] font-semibold bg-[#1c201c]">OpenOffice</th>
                <th className="text-left px-4 py-3 text-[#e67e22] font-semibold bg-[#1c201c]">Google Sheets</th>
              </tr>
            </thead>
            <tbody>
              {results.map((fn, i) => {
                const ooName = getOOName(fn, lang)
                return (
                  <tr key={fn.id} className={`border-b border-[#243424] last:border-0 ${i % 2 === 0 ? 'bg-[#131613]' : 'bg-[#1c201c]/60'}`}>
                    <td className="px-4 py-3">
                      {excelUnavail(fn)
                        ? <span className="text-[#8aaa8d] italic text-xs">{ui.notAvailable}</span>
                        : <a href={buildDocUrl('excel', fn.excel)} target="_blank" rel="noopener noreferrer"
                            className="font-mono text-[#22d3ee] hover:underline font-medium">{fn.excel}</a>}
                    </td>
                    <td className="px-4 py-3">
                      {ooUnavail(fn)
                        ? <span className="text-[#8aaa8d] italic text-xs">{ui.notAvailable}</span>
                        : <a href={buildDocUrl('openoffice', ooName)} target="_blank" rel="noopener noreferrer"
                            className="font-mono text-[#fb923c] hover:underline font-medium">{ooName}</a>}
                    </td>
                    <td className="px-4 py-3">
                      {googleUnavail(fn)
                        ? <span className="text-[#8aaa8d] italic text-xs">{ui.notAvailable}</span>
                        : (
                          <div className="flex items-center gap-2">
                            <a href={buildDocUrl('google', fn.google)} target="_blank" rel="noopener noreferrer"
                              className="font-mono text-[#e67e22] hover:underline font-medium">{fn.google}</a>
                            {fn.google_exclusive && (
                              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#3a1a00] text-[#e67e22]">
                                {ui.googleOnly}
                              </span>
                            )}
                          </div>
                        )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {!search && (
        <div className="text-center py-20 text-[#8aaa8d]">
          <div className="text-5xl mb-4 opacity-20">⊞</div>
          <p className="text-sm">{ui.comparePlaceholder}</p>
        </div>
      )}
    </div>
  )
}
