import React from 'react'
import Hero from '../components/Hero'
import Card from '../components/Card'

export default function Home(){
  const cards = [
    ['Instant Liquidity','City-wide OKT→cash & partner rails.'],
    ['Low Fees','Merchant-friendly pricing and instant settlement.'],
    ['AI Safety','Predictive fraud prevention and compliance.']
  ]
  return (
    <div>
      <Hero title="The Financial Operating System for a Trillion-Dollar Economy" subtitle="Instant OKT→Cash conversion. Global merchant payments. AI-driven compliance and hybrid ledger." ctas={[{label:'Get OKT', href:'/token', primary:true},{label:'Explore Ecosystem', href:'/ecosystem'}]} />
      <section className="mt-10 grid md:grid-cols-3 gap-6">
        {cards.map(([t,desc])=> <Card key={t} title={t}>{desc}</Card>)}
      </section>
    </div>
  )
}