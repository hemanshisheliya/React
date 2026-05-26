import React, { useState, useTransition } from 'react'

function UseTransition() {
    // const [pending,setPending]=useState(false)

    // const handleButton=async()=>{
    //     setPending(true)
    //     await new Promise(res=>setTimeout(res,2000))
    //     setPending(false)
    // }

    const [pending,startTransition]=useTransition();

    const handleButton=async()=>{
        startTransition(async()=>{
            await new Promise(res=>setTimeout(res,5000))
        })
        
    }



  return (
    <div>
        <h1>useTransition Hook in React Js</h1>
        {
            pending?<img src="https://giphy.com/explore/loading" alt="" />:null
        }
        {/* <button disabled={pending} onClick={handleButton}>Click</button> */}
        <button disabled={pending} onClick={handleButton}>Click</button>
    </div>
  )
}

export default UseTransition
