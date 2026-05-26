import React, { useState } from 'react'

function Input() {
    const [val,setVal]=useState("")
  return (
    <div>
      <h1>Get Input field Value</h1>
      <input type="text" placeholder='Enter User name' value={val} onChange={(event)=>setVal(event.target.value)} />
      <h3>{val}</h3>
      <button onClick={()=>setVal("")}>Clear</button>
    </div>
  )
}

export default Input
