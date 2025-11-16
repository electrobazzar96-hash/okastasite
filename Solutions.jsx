import React from 'react'
import Hero from '../components/Hero'
import Card from '../components/Card'

export default function Solutions(){
  const cards = [
    ['Merchants','Instant settlement, plugins, analytics.'],
    ['Users','Wallet flows, OKT→cash, staking.'],
    ['Institutions','White-label rails & treasury services.']
  ]
  return (
    <div>
      <Hero title="Solutions" subtitle="Tailored flows for Merchants, Users and Institutions." ctas={[{label:'Get Started', href:'/contact'}]} />
      <section className="mt-8 grid md:grid-cols-3 gap-6">
        {cards.map(([t,desc])=> <Card key={t} title={t}>{desc}</Card>)}
      </section>
    </div>
  )
}