import React, { useState } from 'react'

function DrivedState() {

    const [users,setUsers]=useState([]);
    const [user,setUser]=useState('');

    const handleAddUsers=()=>{
        setUsers([...users,user])
    }
    // console.log(users); 

    const total=users.length;
    const last=users[users.length-1];
    const unique=[...new Set(users)].length

  return (
    <div>
        <h3>Total User: {total}</h3>
        <h3>Last User: {last} </h3>
        <h3>Total Unique Users: {unique} </h3>
        <input type="text" onChange={(event)=>setUser(event.target.value)} placeholder='Add new user' />
        <br /><br />
        <button onClick={handleAddUsers}>Add User</button>
        {
            users.map((item,index)=>(
                <h3 key={index}>{item}</h3>
            ))
        }
    </div>
  )
}

export default DrivedState
