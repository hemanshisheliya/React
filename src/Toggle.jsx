import React from 'react'
import { useState } from 'react'

function Toggle() {
    const [display, setDisplay]=useState(true)
    
  return (
    <div>
        <h2>Toggle in react JS</h2>
        <button onClick={()=>setDisplay(!display)}>Toggle</button>
        {
            display?<h3>Sheliya</h3>:null
        }
        
    </div>
  )
}

export default Toggle
