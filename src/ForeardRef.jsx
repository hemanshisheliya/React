import React, { useRef } from 'react'
import UserInput from './UserInput';

function ForeardRef() {
    const inputRef=useRef(null)

    const updateInput=()=>{
        inputRef.current.value=1000;
        inputRef.current.focus()
    }
  return (
    <>
        <h1>Forward Ref</h1>
        <UserInput ref={inputRef} />
        <br />
        <button onClick={updateInput}>Update Input Field</button>
    </>    
  )
}

export default ForeardRef
