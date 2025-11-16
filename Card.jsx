import React from 'react'
export default function Card({title, children}){
  return (
    <div className="card">
      <h3 className="font-sora text-lg text-white">{title}</h3>
      <div className="mt-2 text-ok_muted">{children}</div>
    </div>
  )
}