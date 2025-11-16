import React from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../../assets/logo.png'

export default function Header(){
  const links = [
    ['Home','/'],
    ['Ecosystem','/ecosystem'],
    ['Technology','/technology'],
    ['Token','/token'],
    ['Solutions','/solutions'],
    ['Developers','/developers'],
    ['Roadmap','/roadmap'],
    ['Company','/company'],
    ['Whitepaper','/whitepaper']
  ]
  return (
    <header className="sticky top-0 z-40 bg-black/70 backdrop-blur border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-lg overflow-hidden bg-gradient-to-br from-ok_gold to-ok_gold2 shadow-md">
            <img src={logo} alt="OKASTA" className="h-full w-auto block"/>
          </div>
          <div>
            <div className="font-sora font-extrabold text-white">OKASTA</div>
            <div className="text-sm text-ok_muted">Real-world liquidity · Instant payments</div>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          {links.map(([label, to])=>(
            <NavLink key={to} to={to} className={({isActive})=> isActive ? 'text-ok_gold font-semibold' : 'text-ok_muted hover:text-white'}>{label}</NavLink>
          ))}
          <NavLink to="/contact" className="bg-gradient-to-r from-ok_gold to-ok_gold2 text-black px-4 py-2 rounded-md font-bold">Join / Invest</NavLink>
        </nav>
      </div>
    </header>
  )
}