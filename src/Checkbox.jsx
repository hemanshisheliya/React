import React, { useState } from 'react'

function Checkbox() {
    const [skills,setSkills]=useState([])
    const handleSkills=(event)=>{
        console.log(event.target.value);
        if(event.target.checked){
            setSkills([...skills, event.target.value])
        }else{
            setSkills([...skills.filter((item)=>item!=event.target.value)])
        }
    }

    const [gender,setGender]=useState("Female");

    const [skill,setSkill]=useState('css')

  return (
    <div>
       <h3>Select your Skills</h3>

       <input type="checkbox" id="java" value="Java" onChange={handleSkills}/>
       <label htmlFor="java">Java</label>
       <br />
       <input type="checkbox" id="php" value="PHP"onChange={handleSkills} />
       <label htmlFor="php">PHP</label>
       <br/>
       <input type="checkbox" id="c" value="C++" onChange={handleSkills}/>
       <label htmlFor="c">C++</label>
       <br />
       <input type="checkbox" id="html" value="HTML" onChange={handleSkills}/>
       <label htmlFor="html">HTML</label>
       <br />
       <input type="checkbox" id="js" value="JavaScript" onChange={handleSkills}/>
       <label htmlFor="js">JavaScript</label>
       <br />
       <input type="checkbox" id="css" value="CSS" onChange={handleSkills}/>
       <label htmlFor="css">CSS</label>
       <br />
       <h3>{skills.toString()}</h3>
       <hr />

       <h4>Select gender</h4>
       <input type="radio" id="male" name='gender' value={"Male"}onChange={(event)=>setGender(event.target.value)}checked={gender=='Male'} />
       <label htmlFor="male">Male</label>
       <input type="radio" id="female" name='gender' onChange={(event)=>setGender(event.target.value)} value={"Female"} checked={gender=='Female'}/>
       <label htmlFor="female">Female</label>
       <h3>Selected gender: {gender}</h3>
       <hr />

       <h3>Select Skill</h3>
       <select onChange={(event)=>setSkill(event.target.value)} defaultValue={"css"} >
            <option value="java">Java</option>
            <option value="c++">C++</option>
            <option value="html">HTML</option>
            <option value="css">CSS</option>
       </select>
       <h3>Selected skill: {skill}</h3>
    </div>
    
  )
}

export default Checkbox
