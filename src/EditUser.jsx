import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'

function EditUser() {
  const {id}=useParams();
    const navigate=useNavigate();
    const url="http://localhost:3000/users/"+id;
     const [name,setName]=useState('');
     const [age,setAge]=useState('');
     const [email,setEmail]=useState('');

    const getUserData=async()=>{
        // console.log(url);
        let response=await fetch(url);
        response =await response.json();
        setName(response.name);
        setAge(response.age);
        setEmail(response.email);    
    }  

    useEffect(()=>{
     getUserData();
    },[])

    const editUser=async()=>{
      let response=await fetch(url,{
        method:'Put',
        body:JSON.stringify({name,age,email})
      })
      response=await response.json();
      if(response){
        alert("User data updated...")
      }
      navigate("/");
    }

  return (
    <div>
        <h1>Edit User</h1>
      <input type="text" value={name} onChange={(e)=>setName(e.value)} placeholder='Edit name' />
      <br /><br />
      <input type="number" value={age} onChange={(e)=>setAge(e.target.value)} placeholder='Edit age' />
      <br /><br />
      <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)}placeholder='Edit email' />
      <br /><br />
      <button onClick={editUser}>Update User</button>
    </div>
  )
}

export default EditUser
