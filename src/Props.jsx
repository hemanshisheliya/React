import React from 'react'

function Props({name1,age1,user}){
  return (
    <div>
      <h1>User props component</h1>
      <h3>Name: {name1}</h3>
      <h3>Age: {age1}</h3>
      <h3>Name: {user.name}</h3>
      <h3>Age: {user.age}</h3>
      <h3>Email: {user.email}</h3>
    </div>
  )
}

export default Props
