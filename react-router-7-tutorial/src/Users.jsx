import React from 'react'
import { Link } from 'react-router'

function Users() {
    const userData=[
        {id:1,name:'Sam'},
        {id:2,name:'Ram'},
        {id:3,name:'Shyam'},
        {id:4,name:'Harry'}
    ]
  return (
    <div style={{marginLeft:'20px'}}>
        <h1>User List Page</h1>
        {
            userData.map((item)=>(
                <div>
                    <h4><Link to={"/users/"+item.id}>{item.name}</Link></h4>
                </div>
            ))
        }

        <h1>User List Page with Name in URL  </h1>
        {
            userData.map((item)=>(
                <div>
                    <h4><Link to={"/users/"+item.id+"/"+item.name}>{item.name}</Link></h4>
                </div>
            ))
        } 
    </div>
  )
}

export default Users
