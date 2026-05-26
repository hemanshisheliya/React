import React from 'react'

function PassFunction({displayName,name,getUser}) {
  // const name="Sheliya";

  return (
    <div>
        <button onClick={()=>displayName(name)}>Display Name</button>
        <button style={{marginLeft:'10px'}} onClick={getUser}>Get Name</button>
    </div>
  )
}

export default PassFunction
