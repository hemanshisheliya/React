import React, { useState } from 'react'
import './App.css'

function Login() {
    const [name,setName]=useState('');
    const [nameErr,setNameErr]=useState('');
    const [password,setPassword]=useState('');
    const [passErr,setPassErr]=useState('');

    const handelName=(event)=>{
        // console.log(event.target.value);
        if(event.target.value.length>5){
            setNameErr("Please enter valid username. Only 5 charcters allowed.")
        }else{
            setNameErr('')
        }
    }

    const handlePassword=(event)=>{
        const regex=/^[A-Z0-9]+$/i;
        // console.log(event.target.value);
        if(!regex.test(event.target.value)){
            setPassErr("Please enter valid password. Only numbers and alpabets allowed.")
        }else{
            setPassErr('')
        }
        
    }

    const login=()=>{

    }

  return (
    <div>
       <h1>Simple validation on input fields</h1>
       <input  className={nameErr?'error':''} type="text" onChange={handelName} placeholder='Enter user name' />
       <span style={{color:'red'}}>{nameErr && nameErr}</span>
       <br /><br />
       <input className={passErr?'error':''}  type="password" placeholder='Enter your password' onChange={handlePassword} />
       <span style={{color:'red'}}>{passErr && passErr}</span>
       <br /><br />
       <button disabled={nameErr||passErr} onClick={login}>Login</button>
    </div>
  )
}

export default Login
