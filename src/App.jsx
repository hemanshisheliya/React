import Header from "./Header"
import User from "./User";
import Event from "./Event"; 
import State from "./State";
import Counter from "./Counter";
import Toggle from "./Toggle";
import Props from "./Props";
import Input from "./Input";
import Checkbox from "./Checkbox";
import Controlledcomponent from "./Controlledcomponent";
import Loops from "./Loops"
import Task from "./Task";
import { Fragment, useState } from "react";
import NestedLoop from "./NestedLoop";
import UseEffect from "./UseEffect";
import ComponentCycle from "./ComponentCycle";
import Style from "./Style";
import DACstyle from "./DACstyle";
import ExternalCss from "./ExternalCss";
import UserProfile from "./UserProfile";
import StyleCom from "./StyleCom";
import Bootstrap from "./Bootstrap";
import UseRef from "./UseRef";
import UncontrolledComponent from "./UncontrolledComponent";
import PassFunction from "./PassFunction";
import ForeardRef from "./ForeardRef";
import UseFormStatus from "./UseFormStatus";
import UseTransition from "./UseTransition";
import DrivedState from "./DrivedState";
import LiftingState1 from "./LiftingState1";
import LiftingState2 from "./LiftingState2";
import UpdatingObject from "./UpdatingObject";
import UpdatingArray from "./UpdatingArray";
import UseAction from "./UseAction";
import UseIdHooks from "./UseIdHooks";
import Fragments from "./Fragments";
import ContextAPI from "./ContextAPI";
import CustomHooks from "./CustomHooks";
import TailWind from "./TailWind";
import API from "./API";
import MakeAPI from "./MakeAPI";
import { BrowserRouter, Route, Routes } from "react-router";
import AddUsers from "./AddUsers";
import EditUser from "./EditUser";
import Login from "./Login";
import ValidWithUseAction from "./ValidWithUseAction";
import UseReducerHook from "./UseReducerHook";
import LazyLoading from "./LazyLoading";
import UseAPI from "./UseAPI";
import UseOptimstic from "./UseOptimstic";
import ActivityNew from "./ActivityNew";
import HookNew from "./HookNew";
import Redux from "./Redux";


function App(){
  // let userObj={
  //   name:"Hemanshi",
  //   age:22,
  //   email:"sheliya@gmail.com"}

  // const [color,setColor]=useState('green')

  //  const displayName=(name)=>{
  //       alert(name)
  //  }

  //  const getUser=()=>{
  //   alert("get user function called")
  //  }

  // const [user,setUser]=useState('')
  
  return <>
 
  {/* <User/> */}
  {/* <Event/> */}
  {/* <State/> */}
  {/* <Counter/> */}
  {/* <Toggle/> */}
  {/* <Props name1={"Sheliya"} age1={21} user={userObj}/> */}
  {/* <Props user={userObj}/> */}
  {/* <Input/> */}
  {/* <Controlledcomponent/> */}
  {/* <Checkbox/> */}
  {/* <Loops/> */}

  {/* <h1>Digital Clock in React Js</h1>
  <select onChange={(event)=>setColor(event.target.value)}>
    <option value={"green"}>Green</option>
    <option value={"red"}>Red</option>
    <option value={"yellow"}>Yellow</option>
    <option value={"blue"}>Blue</option>
  </select>
  <Task color={color}/> */}

  {/* <NestedLoop/> */}
  {/* <UseEffect/> */}
  {/* <ComponentCycle/> */}
  {/* <Style/> */}
  {/* <DACstyle/> */}
  {/* <ExternalCss/> */}
  {/* <UserProfile/> */}
  {/* <UserProfile/> */}
  {/* <StyleCom/> */}
  {/* <Bootstrap/> */}
  {/* <UseRef/> */}
  {/* <UncontrolledComponent/> */}

  {/* <h1>Call parent component Function from child component</h1>
  <PassFunction displayName={displayName} name="Sam" getUser={getUser}/>
  <br />
  <PassFunction displayName={displayName} name="Ram"  getUser={getUser}/>
  <br />
  <PassFunction displayName={displayName} name="Shaym" getUser={getUser} />
  <br />
  <PassFunction displayName={displayName} name="Peter" getUser={getUser} /> */}

  {/* <ForeardRef/> */}
  {/* <UseFormStatus/> */}
  {/* <UseTransition/> */}
  {/* <DrivedState/> */}

  {/* <LiftingState1 setUser={setUser}/>
  <LiftingState2 user={user}/> */}

  {/* <UpdatingObject/> */}
  {/* <UpdatingArray/> */}
  {/* <UseAction/> */}
  {/* <UseIdHooks/> */}
  {/* <Fragments/> */}
  {/* <ContextAPI/> */}
  {/* <CustomHooks/> */}

  {/* <TailWind/> */}
  {/* <API/> */}
 
  
   {/* <BrowserRouter>
      <Routes>
        <Route path="/" element={ <MakeAPI/>}/>
        <Route path="/addusers" element={<AddUsers/>}/>
        <Route path="/editUser/:id" element={<EditUser/>}/>
      </Routes>
   </BrowserRouter> */}

   {/* <Login/> */}
   {/* <ValidWithUseAction/> */}
   {/* <UseReducerHook/> */}
   {/* <LazyLoading/> */}

   {/* <UseAPI/> */}
   {/* <UseOptimstic/> */}
   {/* <ActivityNew/> */}
   {/* <HookNew/> */}
   <Redux/>
 
  {/* <Header/>
  <Fruits/>
  <h1>Hello</h1>
  <h2>Hello</h2> */}
  </>
}

// function Fruits() {
//   return (
//     <div>
//       <h3>Apple</h3>
//     </div>
//   )
// }

export default App;


