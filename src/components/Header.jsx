import React from 'react'
import { LANGS } from '../hooks/useLang'

export default function Header({ lang, setLang }) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#243424] bg-[#131613]">
      <div className="mx-auto max-w-7xl flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="bg-[#0c0e0c] border border-[#243424] rounded-md px-2 py-1 flex items-center justify-center text-[#8aaa8d] font-bold font-mono" style={{fontSize:'16px',lineHeight:1}}>⊞</span>
          <span className="text-[#8aaa8d] font-bold tracking-tight" style={{fontSize:'13px',lineHeight:1,display:'flex',alignItems:'center'}}>
            SHEETS<span className="text-[#d1d5db]">.ref</span>
          </span>
        </div>
        <div className="flex items-center gap-1 bg-[#0c0e0c] rounded-lg p-1 border border-[#243424]">
          {LANGS.map(l => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`px-3 py-1 rounded-md text-xs font-semibold uppercase transition-all duration-150 ${
                lang === l
                  ? 'bg-[#27ae60] text-[#131613]'
                  : 'text-[#d1d5db] hover:text-[#27ae60]'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}
