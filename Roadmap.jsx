import React from 'react'
import Hero from '../components/Hero'
import Card from '../components/Card'

export default function Roadmap(){
  const cards = [
    ['Phase 1','Token launch, OKT→Cash pilot, merchant PoC.'],
    ['Phase 2','AI engine, merchant rollout, private sale.'],
    ['Phase 3','Native chain, validator network, bridges.']
  ]
  return (
    <div>
      <Hero title="Roadmap" subtitle="Phase-wise plan with milestone subsections and investor checkpoints." ctas={[{label:'Investor Materials', href:'/whitepaper'}]} />
      <section className="mt-8 grid md:grid-cols-3 gap-6">
        {cards.map(([t,desc])=> <Card key={t} title={t}>{desc}</Card>)}
      </section>
    </div>
  )
}