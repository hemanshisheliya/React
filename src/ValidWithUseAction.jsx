import React, { useActionState } from 'react'

function ValidWithUseAction() {

  const handleLogin=(prevData,formData)=>{
        // console.log("called");
        let name=formData.get('name');
        let password=formData.get('password');
        const regex=/^[A-Z0-9]+$/i;
        // console.log(name,password);

        if(!name || name.length>5){
          return {error:'Name sholud not empty or more than 5 characters',name,password}
        }else if(!regex.test(password)){
          return {error:'Password can contain only numbers and alphabets',name,password}
        }else{
          return{message:'Login done',name,password}
        }     
  }
 
  const [data,action,pending]=useActionState(handleLogin);
 
  return (
    <div>
      <h1>Validation with useActionState</h1>
      {
        data?.message && <span style={{color:'green'}}>{data?.message}</span>
      }
        {
        data?.error && <span style={{color:'red'}}>{data?.error}</span>
      }
      <br /><br />
      <form action={action}>
      <input defaultValue={data?.name} type="text" name='name' placeholder='Enter user name' />
      <br /><br />
      <input defaultValue={data?.password} type="password" name='password' placeholder='Enter password' />
      <br /><br />
      <button>Login</button>
      </form>
    </div>
  )
}

export default ValidWithUseAction
