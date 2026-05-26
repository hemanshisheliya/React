import { useReducer } from 'react'

const emptyData={
        name:'',
        password:'',
        email:'',
        city:'',
        address:''
    }

    function reducer(data,action){
        return {...data,[action.type]:action.val}
        
    }


function UseReducerHook() {

    const [state, dispatch]=useReducer(reducer,emptyData)

  return (
    <div>
      <h1>useReducer Hook</h1>
      <input type="text" onChange={(event)=>dispatch({val:event.target.value,type:'name'})} placeholder='Enter name' />
      <br /><br />
      <input onChange={(event)=>dispatch({val:event.target.value,type:'password'})}  type="password" placeholder='Enter password' />
      <br /><br />
      <input onChange={(event)=>dispatch({val:event.target.value,type:'email'})}  type="email" placeholder='Enter email' />
      <br /><br />
      <input onChange={(event)=>dispatch({val:event.target.value,type:'city'})}  type="text" placeholder='Enter city' />
      <br /><br />
      <input onChange={(event)=>dispatch({val:event.target.value,type:'address'})}  type="textarea" placeholder='Enter address' />
      <br /><br />

      <ul>
        <li>Name: {state.name}</li>
        <li>Password: {state.password}</li>
        <li>Email: {state.email}</li>
        <li>City: {state.city}</li>
        <li>Address: {state.address}</li>
      </ul>
      <button onClick={()=>console.log(state)}>Add Details</button>
    </div>
  )
}

export default UseReducerHook
