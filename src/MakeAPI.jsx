import  { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router';

function MakeAPI() {
  const [usersData, setUsersData]=useState([]);
  const [loading, setLoading]=useState(false);
  const url="http://localhost:3000/users";
  const navigate=useNavigate();

    useEffect(()=>{
      setLoading(true)
      getUsersData();
    },[])
  
     async function getUsersData(){
      let response= await fetch(url)
      response= await response.json();
      // console.log(response);
      setUsersData(response);
      setLoading(false);
    }

    const deleteUSer=async(id)=>{
      // console.log(id)
      let response = await fetch(url+"/"+id,{
        method:'delete'
      });
      response= await response.json();
      if(response){
        alert("Record deleted")
      }
      getUsersData();
    }

    const editDetails=(id)=>{
      navigate("/editUser/"+id)
    }
  
  return (
    <div>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/addusers" style={{marginLeft:'20px'}}>Add User</NavLink>
       <h1>Make API Using JSON Server & Integrate JSON Server API and Loader & MAke Routes and Pages for Add User and User List UI </h1>
       {
        !loading?
       <table border={1}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
                 {
                    
                     usersData && usersData.map((user)=>(
                        <tr key={user.email}> 
                          <td>{user.name}</td>
                          <td>{user.age}</td>
                          <td>{user.email}</td>
                          <td><button onClick={()=>deleteUSer(user.id)}>Delete</button>
                          <button onClick={()=>editDetails(user.id)} style={{marginLeft:'5px'}}>Edit</button></td>
                        </tr>
                    ))
                  
                 }
            </tbody>
          </table>
          :<h3>Data Loading........</h3>
      }
    </div>
  )
}

export default MakeAPI
