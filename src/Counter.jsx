import React, { useEffect, useState } from 'react'

// function Counter() {
//   const [count, setCount]=useState(0)
//   return (
//     <div>
//       <h3>Counter:{count}</h3>
//       <button onClick={()=>{setCount(count+1)}}>Update Counter</button>
//       {
//         count==0?<h3>Condition 0</h3>
//         :count==1?<h3>Condition 1</h3>
//         :count==2?<h3>Condition 2</h3>
//         :count==3?<h3>Condition 3</h3>
//         :<h3>Other Condition</h3>

//       }
//     </div>
//   )
// }

// export default Counter

function Counter({counter,data}) {

  const handleCounter=()=>{
    console.log(" handleCounter called");
  }

   const handleData=()=>{
    console.log(" handleData called");
  }

  useEffect(()=>{
     handleCounter();
  },[])

  useEffect(()=>{
     handleData();
  },[data])
  
  
  return (
    <div>
         <h3>Counter value {counter}</h3>
         <h3>Data value {data}</h3>

    </div>
  )
}

export default Counter
