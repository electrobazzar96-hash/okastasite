import React from 'react'
import Hero from '../components/Hero'
import Card from '../components/Card'

export default function Developers(){
  const cards = [
    ['API Playground','Auth, Payment endpoints, Webhooks, Sandbox keys.'],
    ['SDKs & Plugins','Node, Python, Java, Swift, Shopify, WooCommerce.'],
    ['Sandbox & Testnet','Testnet tokens, Postman collections, sample apps.']
  ]
  return (
    <div>
      <Hero title="Developers" subtitle="API Docs, SDKs, Sandbox and integration tools." ctas={[{label:'API Docs', href:'/developers'}]} />
      <section className="mt-8 grid md:grid-cols-3 gap-6">
        {cards.map(([t,desc])=> <Card key={t} title={t}>{desc}</Card>)}
      </section>
    </div>
  )
}