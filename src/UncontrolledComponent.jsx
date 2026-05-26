import { useRef } from 'react'

function UncontrolledComponent() {

    const userRef=useRef();
    const passRef=useRef();


    const handleForm=(event)=>{
        // console.log(event);
        event.preventDefault();
        const user=document.querySelector("#user").value;
        
         const password=document.querySelector("#password").value;
         console.log(user,password)
    }

    const handleFormRef=(event)=>{
        event.preventDefault();
        const user=userRef.current.value
        const password= passRef.current.value
        console.log(user, password)
    }
  return (
    <>
       <h1>Uncontrolled Component</h1>
       <form action="" method='post' onSubmit={handleForm}>
        <input type="text" id='user' placeholder='Enter user name' />
        <br /><br />
        <input type="password" id='password' placeholder='Enter user password' />
        <br /><br />
        <button>Submit</button>
       </form>
       <hr />

       <h1>Uncontrolled Component with useRef</h1>
       <form action="" method='post' onSubmit={handleFormRef}>
        <input type="text" ref={userRef} id='userRef' placeholder='Enter user name' />
        <br /><br />
        <input type="password" ref={passRef}id='passwordRef' placeholder='Enter user password' />
        <br /><br />
        <button>Submit with Ref</button>
       </form>

    </>
  )
}

export default UncontrolledComponent
