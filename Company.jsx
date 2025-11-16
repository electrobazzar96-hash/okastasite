import React from 'react'
import Hero from '../components/Hero'
import Card from '../components/Card'

export default function Company(){
  const cards = [
    ['About','Mission, Vision and Market thesis.'],
    ['Team','Founders, advisors, engineering leads.'],
    ['Careers','Hiring: Engineering, BizDev, Compliance.']
  ]
  return (
    <div>
      <Hero title="Company" subtitle="About, Team, Careers, Legal & Compliance sections." ctas={[{label:'Careers', href:'/company'}]} />
      <section className="mt-8 grid md:grid-cols-3 gap-6">
        {cards.map(([t,desc])=> <Card key={t} title={t}>{desc}</Card>)}
      </section>
    </div>
  )
}