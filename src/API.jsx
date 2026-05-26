import React, { useEffect, useState } from 'react'

function API() {

  const [usersData, setUsersData]=useState([]);
  useEffect(()=>{
    getUsersData();
  },[])

   async function getUsersData(){
    const url="https://dummyjson.com/users";
    let response= await fetch(url)
    response= await response.json();
    // console.log(response);
    setUsersData(response.users);
  }

  console.log(usersData)

  return (
    <div>
      <h1> Fetch data from API with Get method </h1>
       <table border={1}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Age</th>
                <th>Gender</th>
              </tr>
            </thead>
            <tbody>
                 {
                     usersData && usersData.map((user)=>(
                        <tr> 
                          <td>{user.id}</td>
                          <td>{user.firstName} {user.lastName}</td>
                          <td>{user.age}</td>
                          <td>{user.gender}</td>
                        </tr>
                    ))
                 }
            </tbody>
          </table>
      
    </div>
  )
}

export default API
