import React, { useState } from 'react'

function UpdatingObject() {
    const [data,setData]=useState({
        name:'Sheliya',
        address:{
            city:'Surat',
            pincode:395004,
            country:'India'
        }
    })
    const handleName=(val)=>{
        // console.log(val);
        data.name=val;
        // console.log(data);
        setData({...data})
    }

     const handleCity=(city)=>{
        data.address.city=city;
        setData({...data,address:{...data.address,city}})
    }

  return (
    <div>
        <h1>Updating Objects in State </h1>
        <input type="text" placeholder='Update Name' onChange={(event)=>handleName(event.target.value)} />
        <br /><br />
        <input type="text" placeholder='Update city' onChange={(event)=>handleCity(event.target.value)} />
           <h2>Name: {data.name}</h2>
           <h2>City: {data.address.city}</h2>
           <h2>Country: {data.address.country}</h2>
    </div>
  )
}

export default UpdatingObject
