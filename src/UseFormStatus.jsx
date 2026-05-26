import React from 'react'
import { useFormStatus } from 'react-dom';

function UseFormStatus() {
    const handleSubmit= async()=>{
       await new Promise(res=>setTimeout(res,2000));
        console.log('submit')
    }

function CustomerForm(){
    const {pending}=useFormStatus();
    console.log(pending)

    return(
        <>
            <input type="text" placeholder='Enter your name' />
            <br /><br />
            <input type="password" placeholder='Enter password' />
            <br /><br />
            <button disabled={pending}>{pending?'Submitting...':'Submit'}</button>
        </>
    )
}    

  return (
    <div>
        <h1>UseFormStatus Hook in React Js</h1>
        <form action={handleSubmit}>
        <CustomerForm/>
        </form>
    </div>
  )
}

export default UseFormStatus
