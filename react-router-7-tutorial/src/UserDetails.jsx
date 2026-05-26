import React from 'react'
import { Link, useParams } from 'react-router'

function UserDetails() {
    const parasData=useParams();
  return (
    <div style={{marginLeft:'5px'}}>
        <h1>User Detail Page</h1>
        <h3>User id is: {parasData.id}</h3>
        <Link to="/users">Back</Link>
    </div>
  )
}

export default UserDetails
