import React, { useEffect, useState } from 'react'
import Counter from './Counter';
import ComponentCycle from './ComponentCycle';

function UseEffect() {
    const [counter,setCounter]=useState(0);
    const [data,setData]=useState(0);
    const [display,setDisplay]=useState(true);

    // useEffect(()=>{
    //     // callOnce();
    //     counterFunction();
    // },[counter])

    // function callOnce(){
    //     console.log("callonce function called");
    // }
    
    // function counterFunction(){
    //     console.log("counterFunction",counter);
    // } 

  return (
    <div>
       <h1>useEffect Hook & Handle props side effct with useEffect in component</h1>

       <button onClick={()=>setCounter(counter+1)}>Counter {counter}</button>
       <button style={{marginLeft:'10px'}} onClick={()=>setData(data+1)}>Data{data}</button>
       <button style={{marginLeft:'10px'}} onClick={()=>setDisplay(!display)}>Toggle</button>
    {/* <Counter counter={counter} data={data}/>   */}
   
    {
    display?<ComponentCycle counter={counter} data={data}/>:null}
    </div>
  )
  
}

export default UseEffect
