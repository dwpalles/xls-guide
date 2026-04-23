import React from 'react'

export default function Footer() {
  return (
    <footer className="border-t border-[#243424] flex justify-center items-center">
      <a
        href="https://why.net.br"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-4 opacity-60 hover:opacity-100 transition-opacity"
      >
        <span className="text-[#8aaa8d] text-xs tracking-widest uppercase">Developed by</span>
        <img
          src="/why_card_dark.png"
          alt="Why Solutions"
          className="h-28 w-auto"
        />
      </a>
    </footer>
  )
}
