import { Link } from "react-router"

function PageNotFound() {
  return (
    <div style={{textAlign:'center', marginTop:'10px'}}>
        
      <h2>Page not found</h2>
      <div>
            <Link to="/">Go to home page</Link>
       </div>
      
      <img style={{width:'60%'}} src="https://colorlib.com/wp/wp-content/uploads/sites/2/404-error-template-15.png" alt="Error Image" />
    </div>
  )
}

export default PageNotFound
