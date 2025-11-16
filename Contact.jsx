import React from 'react'
import Hero from '../components/Hero'
import Card from '../components/Card'

export default function Contact(){
  const cards = [
    ['Contact','investors@okasta.example (demo)'],
    ['Join','Apply for partnership or merchant onboarding.']
  ]
  return (
    <div>
      <Hero title="Contact & Join" subtitle="Investor inquiries, merchant onboarding and partnerships." ctas={[{label:'Send Inquiry', href:'/contact'}]} />
      <section className="mt-8 grid md:grid-cols-2 gap-6">
        {cards.map(([t,desc])=> <Card key={t} title={t}>{desc}</Card>)}
      </section>
    </div>
  )
}