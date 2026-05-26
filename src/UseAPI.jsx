import React, { Suspense, use } from 'react'
const fetchData=()=>fetch("https://dummyjson.com/users").then((response)=>response.json());
// console.log(fetchData());
const userResource=fetchData();


function UseAPI() {
  return (
    <div>
      <h1>use API in React js</h1>
     <Suspense fallback={<p>Loading....</p>}> 
        <Users userResource={userResource}/>
     </Suspense>
    </div>
  )
}

export default UseAPI

const Users=({userResource})=>{
    // console.log(userResource);
    const userData=use(userResource);
    // console.log(userData);
    
    return(
        <div>
            <h1>User list</h1>
            {
                userData?.users?.map((user,index)=>(
                    <h2 key={index}>{user.firstName}</h2>
                ))
            }
        </div>
    )
}