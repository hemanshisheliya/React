import React from 'react'
import ReuseLoop from './ReuseLoop';

function Loops() {
    const userName=['harry','mars','ram','sam'];
    const userData=[
        {
            name:"Harry",
            age:19,
            id:1,
            num:25
        },
        {
            name:"Mars",
            age:21,
            id:2,
            num:22
        },
        {
            name:"Ram",
            age:20,
            id:3,
            num:57
        },
        {
            name:"Sam",
            age:24,
            id:4,
            num:29
        }

    ]
  return (
    <div>
      {/* <h3>Loop in JSX with Map function</h3>
      <table border="1">
        <thead>
            <tr>
                <td>Id</td>
                <td>Name</td>
                <td>Age</td>
                <td>Number</td>
            </tr>
        </thead>
        <tbody>
            {
                userData.map((user)=>
                <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.age}</td>
                <td>{user.num}</td>
            </tr>)
            }
        </tbody>
      </table> */}

      <h3>Reuse Component in Loop</h3>
      {
        userData.map((user)=>(
            <div key={user.id}>
                <ReuseLoop data={user}/>
            </div>
        ))
      }
    </div>
  )
}

export default Loops

