import React from 'react'
import College from './College'

function NestedLoop() {
    const collegeData=[
        {
            name:'SSASIT',
            city:'Surat',
            website:'www.ssasit.com',
            student:[
                {
                    name:'Sam',
                    age:21,
                    email:'sam@ac.in'
                },
                {
                    name:'Peter',
                    age:21,
                    email:'peter@ac.in'
                },
                {
                    name:'Harry',
                    age:21,
                    email:'harry@ac.in'
                }
            ]
        },
        {
            name:'GEC',
            city:'Rajkot',
            website:'www.gec.com',
             student:[
                {
                    name:'Sam',
                    age:21,
                    email:'sam@ac.in'
                },
                {
                    name:'Peter',
                    age:21,
                    email:'peter@ac.in'
                },
                {
                    name:'Harry',
                    age:21,
                    email:'harry@ac.in'
                }
            ]    
        },
        {
            name:'SVNIT',
            city:'Surat',
            website:'www.svnit.com',
             student:[
                {
                    name:'Sam',
                    age:21,
                    email:'sam@ac.in'
                },
                {
                    name:'Peter',
                    age:21,
                    email:'peter@ac.in'
                },
                {
                    name:'Harry',
                    age:21,
                    email:'harry@ac.in'
                }
            ]
        }
]
  return (
    <div>
      <h3>Nested Looping with Component</h3>
      {
        collegeData.map((college,index)=>(
            <div key={index}>
                {/* <h2>Name:{college.name}</h2>
                <ul>
                    <li>City:{college.city}</li>
                    <li>Website: {college.website}</li>
                </ul> */}
                <College college={college}/>
            </div>
        ))
      }
    </div>
  )
}

export default NestedLoop
