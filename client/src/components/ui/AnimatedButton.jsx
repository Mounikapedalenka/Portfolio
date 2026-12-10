import React from 'react'

export default function AnimatedButton({children, onClick}){
  return (
    <button onClick={onClick} className="animated-btn">{children}</button>
  )
}
