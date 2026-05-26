import { useState } from "react"
import { Link, useNavigate } from "react-router"

function AddUsers() {
    const [name,setName]=useState('');
    const [age,setAge]=useState('');
    const [email,setEmail]=useState('');
    const navigate = useNavigate();

    const addUser=async()=>{
        // console.log(name,age,email)
        const url="http://localhost:3000/users";
        let response=await fetch(url,{
            method:"Post",
            body:JSON.stringify({name,age,email})
        });
        response= await response.json();
        navigate("/")  
    }

  return (
    <div>
        <h1>Add New User</h1>
      
        <input type="text" placeholder='Enter name' onChange={(e)=>setName(e.target.value)} />
        <br /><br />
        <input type="number" placeholder='Enter age' onChange={(e)=>setAge(e.target.value)} />
        <br /><br />
        <input type="email" placeholder='Enter email'onChange={(e)=>setEmail(e.target.value)}  />
        <br /><br />
        <button onClick={addUser}>Add User</button>
        <br /><br />
        <Link to="/">Back to Home </Link>
     
    </div>
  )
}

export default AddUsers
