import React, { useEffect, useState } from 'react'

function Task({color}) {
  const [time,setTime]=useState(0)
  useEffect(()=>{
    setInterval(()=>{
      setTime(new Date().toLocaleTimeString());
    },1000);
  },[])
  return (
    <div>
      <h1 style={{color:color,backgroundColor:'black',width:'170px',padding:'10px',borderRadius:'6px'}}>{time}</h1>
    </div>
  )
}

export default Task
