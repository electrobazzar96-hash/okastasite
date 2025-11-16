import React from 'react'
import Hero from '../components/Hero'
import Card from '../components/Card'

export default function Technology(){
  const cards = [
    ['Hybrid Ledger','On-chain anchors + off-chain fast lanes.'],
    ['AI Transaction Guardian','Behavioral models & anomaly detection.'],
    ['Hidden-KYC','Zero-knowledge proofs & selective disclosure.']
  ]
  return (
    <div>
      <Hero title="Technology" subtitle="Deep dive into architecture, AI, security and compliance layers." ctas={[{label:'Developers', href:'/developers'}]} />
      <section className="mt-8 grid md:grid-cols-3 gap-6">
        {cards.map(([t,desc])=> <Card key={t} title={t}>{desc}</Card>)}
      </section>
    </div>
  )
}