import React, { useState } from 'react'

function UpdatingArray() {
    const [data,setData]=useState(['sam','peter','ram'])

    const handleName=(name)=>{
        // console.log(name);
        data[data.length-1]=name;
        // console.log(data);
        setData([...data])
    }

    const [dataDetails,setDataDetails]=useState([
        { name:'Sam', age:23 },
        { name:'Shayam', age:27 },
        { name:'Ram', age:22 }
])

    const handleAge=(age)=>{
         dataDetails[dataDetails.length-1].age=age;
        setDataDetails([...dataDetails])
    }

  return (
    <div>
        <h1>Updating Array in State</h1>
        <input type="text" placeholder='Update array using last user name' onChange={(e)=>handleName(e.target.value)} />
        {
            data.map((item,index)=>(
                <h3 key={index}>{item}</h3>
            ))
        }  
        <hr />
        <input type="text" placeholder='Update array using last user age' onChange={(e)=>handleAge(e.target.value)} />

        {
            dataDetails.map((item,index)=>(
                <h3 key={index}>{item.name}, {item.age}</h3>
            ))  
        }
         

    </div>
  )
}

export default UpdatingArray
