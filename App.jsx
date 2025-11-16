import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Ecosystem from './pages/Ecosystem'
import Technology from './pages/Technology'
import Token from './pages/Token'
import Solutions from './pages/Solutions'
import Developers from './pages/Developers'
import Roadmap from './pages/Roadmap'
import Company from './pages/Company'
import Whitepaper from './pages/Whitepaper'
import Contact from './pages/Contact'

export default function App(){
  return (
    <div className="min-h-screen bg-[color:var(--ok_bg)] text-gray-100" style={{'--ok_bg':'#070707'}}>
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-8">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/ecosystem" element={<Ecosystem/>} />
          <Route path="/technology" element={<Technology/>} />
          <Route path="/token" element={<Token/>} />
          <Route path="/solutions" element={<Solutions/>} />
          <Route path="/developers" element={<Developers/>} />
          <Route path="/roadmap" element={<Roadmap/>} />
          <Route path="/company" element={<Company/>} />
          <Route path="/whitepaper" element={<Whitepaper/>} />
          <Route path="/contact" element={<Contact/>} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}