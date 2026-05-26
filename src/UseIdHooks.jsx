import React from 'react'
import { useId } from 'react'

function UseIdHooks() {
   
  return (
    <div>
        <UserForm/>  
        <hr />
        <br />
        <UserForm/>  
    </div>
  )
}

function UserForm() {
    const name= useId();
    const password= useId();
    const skills= useId();
    const terms= useId();

  return (
    <div>
        <form action="">
            <label htmlFor={name}>Name:</label>
            <input type="text" placeholder='Enter name' id={name}/>
            <br /><br />
            <label htmlFor={password}>Password:</label>
            <input type="password" placeholder='Enter password' id={password}/>
            <br /><br />
            <label htmlFor={skills}>Skills:</label>
            <input type="text" placeholder='Enter skills' id={skills}/>
            <br /><br />
            <input type="checkbox" id={terms}/>
            <label htmlFor={terms}>Terms and Conditions</label>
           

        </form>    
    </div>
  )
}

export default UseIdHooks
