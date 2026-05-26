import React, { useState } from 'react'

function Controlledcomponent() {
    const [name,setName]=useState("")
    const [password,setPassword]=useState("")
    const [email,setEmail]=useState("")
  return (
    <div>
        <form action="" method='get'>
            <input type="text" placeholder='Enter name' value={name} onChange={(event)=>setName(event.target.value)} />
            <br /> <br />
            <input type="password" placeholder='Enter password' value={password} onChange={(event)=>setPassword(event.target.value)} />
            <br /> <br />
            <input type="text" placeholder='Enter email' value={email} onChange={(event)=>setEmail(event.target.value)}/>
            <br /> <br />
            <button>Submit</button>
            <br /><br />
            <button onClick={()=>{setEmail("");setName("");setPassword("")}}>Clear</button>
            <h3>{name}</h3>
            <h3>{password}</h3>
            <h3>{email}</h3>
        </form>
    </div>
  )
}

export default Controlledcomponent
