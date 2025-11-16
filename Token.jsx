import React from 'react'
import Hero from '../components/Hero'
import Card from '../components/Card'

export default function Token(){
  const cards = [
    ['Supply & Allocation','1,000,000,000 OKT — Reserve 20%, Ecosystem 15%, Marketing 5%.'],
    ['Vesting','Strict team & advisor vesting schedules.'],
    ['Staking & Rewards','Revenue-backed rewards and loyalty tiers.']
  ]
  return (
    <div>
      <Hero title="Tokenomics & Utility" subtitle="Complete allocation, vesting, anti-dump and utility breakdown." ctas={[{label:'Download Tokenomics', href:'/whitepaper'}]} />
      <section className="mt-8 grid md:grid-cols-3 gap-6">
        {cards.map(([t,desc])=> <Card key={t} title={t}>{desc}</Card>)}
      </section>
    </div>
  )
}