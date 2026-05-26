import React, { useState, Activity } from 'react'

function ActivityNew() {
 const [showHome,setShowHome]=useState(true)
  return (
    <div>
       <h1>Activity in React 19.2</h1>
       <button onClick={()=>setShowHome(true)}>Home</button>
       <button onClick={()=>setShowHome(false)}>User Form</button>
       <Activity mode={showHome==true?'visible':'hidden'}>
            <Home/>
       </Activity>
        <Activity mode={showHome==false?'visible':'hidden'}>
            <UserForm/>
       </Activity>
       {/* {
         showHome?<Home/>:<UserForm/>
       } */}
    </div>
  )
}

function Home(){
    return(
        <h1>Home page</h1>
    )
}

function UserForm(){
    return(
        <div>
        <h2>User Form</h2>
        <input type="text" placeholder='Enter name' />
        </div>
    )
}

export default ActivityNew




