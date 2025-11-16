import React from 'react'
import Hero from '../components/Hero'
import Card from '../components/Card'

export default function Whitepaper(){
  const cards = [
    ['Downloads','Whitepaper, Litepaper, Pitch Deck (NDA required).'],
    ['Key Sections','Architecture, Tokenomics, Governance, Security.']
  ]
  return (
    <div>
      <Hero title="Whitepaper" subtitle="Full technical & commercial whitepaper with downloadable docs." ctas={[{label:'Download Whitepaper', href:'/whitepaper'}]} />
      <section className="mt-8 grid md:grid-cols-2 gap-6">
        {cards.map(([t,desc])=> <Card key={t} title={t}>{desc}</Card>)}
      </section>
    </div>
  )
}