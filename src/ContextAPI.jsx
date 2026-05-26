import { useState } from "react"
import College from "./College"
import { SubjectContext } from "./ContextData"

function ContextAPI() {
  const [subject,setSubject]=useState("English")
  return (
    <div style={{backgroundColor:'yellow', padding:"10px"}}>
        <SubjectContext.Provider value={subject}>
          <select value={subject} onChange={(e)=>setSubject(e.target.value)}>
            <option value="">Select Subject</option>
            <option value="Maths">Maths</option>
            <option value="English">English</option>
            <option value="Gujarati">Gujarati</option>
            <option value="Hindi">Hindi</option>
          </select>
           <h1>Context API</h1>
           <button onClick={()=>setSubject('')}>Clear Subject</button>
           <College/>
        </SubjectContext.Provider>
    </div>
  )
}

export default ContextAPI
