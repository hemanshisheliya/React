import { NavLink, Outlet,Link } from "react-router"

function College() {
  return (
    <div className="college">
        <h1>College Details</h1>
        <h3><Link to="/">Go Back to Home</Link></h3>
        <NavLink className="link" to="">Students</NavLink>
        <NavLink className="link" to="department">Department</NavLink>
        <NavLink className="link" to="details">Details</NavLink>

        <Outlet />
    </div>
  )
}

export default College



       
       
       