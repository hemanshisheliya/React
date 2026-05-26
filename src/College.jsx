
// function College({college}) {
//   return (
//     <div style={{backgroundColor:'#ccc',padding:'10px',borderBottom:'2px solid black',margin:'10px',borderRadius:'6px'}}>
//       <h3>Name: {college.name}</h3>
//       <ul>
//         <li>
//             City: {college.city}
//         </li>
//         <li>
//             Website: {college.website}
//         </li>
//         <li>Students:
//           {
//              college.student.map((student)=>(
//                 <ul>
//                   <li>Name: {student.name}</li>
//                 </ul>
//              ))
//              //2 method - using student component
//           }
//         </li>
//       </ul>
//     </div>
//   )
// }

// export default College


// ------------College data for Context API----------------

import React from 'react'
import ClassAPI from './ClassAPI'

function College() {
  return (
    <div style={{backgroundColor:'pink', padding:"10px"}}>
      <h1>College Component</h1>
       <ClassAPI/>
    </div>
  )
}

export default College
