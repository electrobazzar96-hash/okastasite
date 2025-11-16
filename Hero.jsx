import React from 'react'
export default function Hero({title, subtitle, ctas}){
  return (
    <section className="grid md:grid-cols-2 gap-8 items-center">
      <div>
        <div className="inline-block px-3 py-1 rounded-full bg-[rgba(249,214,92,0.06)] text-ok_gold font-semibold text-sm">Live Demo Ready</div>
        <h1 className="mt-4 text-4xl font-sora text-ok_gold leading-tight">{title}</h1>
        <p className="mt-3 text-ok_muted max-w-2xl">{subtitle}</p>
        <div className="mt-6 flex gap-3">
          {ctas?.map((c,i)=> <a key={i} href={c.href} className={c.primary ? 'bg-gradient-to-r from-ok_gold to-ok_gold2 text-black px-4 py-2 rounded-md font-bold' : 'border border-white/5 px-4 py-2 rounded-md text-ok_muted'}>{c.label}</a>)}
        </div>
      </div>
      <aside className="bg-[linear-gradient(180deg,rgba(255,255,255,0.02),transparent)] p-6 rounded-xl border border-white/6">
        <div className="text-sm text-ok_muted">Settlement</div>
        <div className="text-xl font-sora">Sub-second</div>
        <div className="mt-4 text-sm text-ok_muted">Total supply: <strong className="text-white">1,000,000,000 OKT</strong></div>
      </aside>
    </section>
  )
}