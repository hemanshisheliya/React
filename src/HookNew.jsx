import React, { useEffect, useEffectEvent, useState } from 'react'

function HookNew() {
  const [count, setCount]=useState(0)

  const countControl=useEffectEvent(()=>{
      // setCount(count+1)
  })

  useEffect(()=>{
    const internal=setInterval(()=>{
      countControl()
    },1000)
    // console.log(internal);
  },[count])
  
  

  return (
    <div>
      <h1>useEffectEvent in React 19.2</h1>
      <h1>{count}</h1>
    </div>
  )
}

export default HookNew
