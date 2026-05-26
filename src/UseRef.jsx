import React from 'react'
import { useRef } from 'react'

function UseRef() {
    const inputRef=useRef(null);
    const inputHandler=()=>{
        // console.log(inputRef);
        inputRef.current.focus()
        inputRef.current.style.color='red'
        inputRef.current.placeholder='Enter password'
    }

    const toggleHandler=()=>{
       if(inputRef.current.style.display!='none'){
            inputRef.current.style.display='none'
       }else{
        inputRef.current.style.display='inline'
       }
    }
  return (
    <>
      <h1>UseRef</h1>
      <button onClick={toggleHandler}>Toggle</button>
        <br /><br />
      <input ref={inputRef} type="text" placeholder='Enter User name'/>
      <br /><br />
      <button onClick={inputHandler}>Focus on Input field</button> 
    </>
  )
}

export default UseRef
