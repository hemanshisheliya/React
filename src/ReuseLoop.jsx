import React from 'react'

function ReuseLoop({data}) {
  return (
    <div>
      <h3>Name: {data.name}</h3>
      <div>Age:{data.age}</div>
    </div>
  )
}

export default ReuseLoop
