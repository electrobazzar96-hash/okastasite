import React from 'react'

export default function Footer(){
  return (
    <footer className="border-t border-white/5 mt-12">
      <div className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-between">
        <div>
          <div className="font-sora font-extrabold">OKASTA</div>
          <div className="text-sm text-ok_muted">© OKASTA — All rights reserved</div>
        </div>
        <div className="text-sm text-ok_muted">Follow: LinkedIn · Twitter · Medium</div>
      </div>
    </footer>
  )
}