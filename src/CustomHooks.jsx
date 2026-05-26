import React from 'react'
import useToggle from './useToggle';

function CustomHooks() {

  const [value,toggleValue]=useToggle(true);
  const [data,setData]=useToggle(true);
  return (
    <div>
      <button onClick={toggleValue}>Toggle Heading</button>
      <button onClick={()=>toggleValue(false)} style={{marginLeft:'10px'}}>Hide Heading</button>
      <button onClick={()=>toggleValue(true)} style={{marginLeft:'10px'}}>Show Heading </button>
       {
        value?<h2>Custom Hooks in React Js</h2>:null
       }
       <hr />
     
       <button onClick={setData}>Toggle Heading</button>
      <button onClick={()=>setData(false)} style={{marginLeft:'10px'}}>Hide Heading</button>
      <button onClick={()=>setData(true)} style={{marginLeft:'10px'}}>Show Heading </button>
       {
        data?<h2>Second Heading</h2>:null
       }
       
    </div>
  )
}

export default CustomHooks
