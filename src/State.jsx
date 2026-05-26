import React from 'react'
import { useState } from 'react';
import Counter from "./Counter"
function State() {
    // let fruit="Apple";

    const [fruit,setFruit]=useState("Apple")

    const handleFruit=()=>{
        setFruit("Banana")
        // alert("change the fruit name")
    }
     
  return (
    <div>
      <h1>State in React JS</h1>
    
      <h3>{fruit}</h3>
      <button onClick={handleFruit}>Change fruit name</button> 
    <Counter/>
    </div>
    
  )
}

export default State
