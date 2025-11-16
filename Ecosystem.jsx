import React from 'react'
import Hero from '../components/Hero'
import Card from '../components/Card'

export default function Ecosystem(){
  const cards = [
    ['OKT → Cash Conversion','Bank/NBFC rails, Merchant cash counters, Regulated cash points.'],
    ['Credit Card Bill Payments','Bill routing, Fee optimization, International settlements.'],
    ['Premium Merchant Payments','POS/QR plugins, Loyalty, Cashback engines.']
  ]
  return (
    <div>
      <Hero title="Ecosystem" subtitle="All product lines and subsections — full coverage for partners and investors." ctas={[{label:'Contact Merchants', href:'/contact'}]} />
      <section className="mt-8 grid md:grid-cols-3 gap-6">
        {cards.map(([t,desc])=> <Card key={t} title={t}>{desc}</Card>)}
      </section>
    </div>
  )
}