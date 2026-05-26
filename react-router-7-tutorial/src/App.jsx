import { Navigate, Route, Routes } from "react-router"
import Home from "./Home"
import About from "./About"
import Login from "./Login"
import NavBar from "./NavBar"
import PageNotFound from "./PageNotFound"
import College from "./College"
import Students from "./Students"
import Department from "./Department"
import Details from "./Details"
import Users from "./Users"
import UserDetails from "./UserDetails"
import List from "./List"



function App() {
  
  return (
    <>
   {/* <NavBar/> */}
    <Routes>
      <Route element={<NavBar/>}>
       <Route path="/" element={<Home/>} />
       {/* <Route path="/users" element={<Users/>}/> */}
       <Route path="/users/list?" element={<Users/>}/>
      
       <Route path="/users/:id/:name?" element={<UserDetails/>}/>
          <Route path="user">
            <Route path="/user/about" element={<About/>} />
            <Route path="/user/login" element={<Login/>}/>
          </Route>
       </Route>

      {/* <Route path="/" element={<Home/>} /> */}
      {/* <Route path="/about" element={<About/>} /> */}
      {/* <Route path="/login" element={<Login/>}/> */}

      <Route path="/college" element={<College/>}>
        <Route index element={<Students/>}/>
        <Route path="department" element={<Department/>}/>
        <Route path="details" element={<Details/>}/>
      </Route>

      <Route path="/*" element={<PageNotFound/>}/>
      {/* <Route path="/*" element={<Navigate to="/"/>}/> */}
    </Routes>
    </>
  )
}

export default App
