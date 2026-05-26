import Cart from './Cart'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <div>
        <header className="header">
  <div className="logo">MyShop</div>

  <nav className="nav">
    <Link to="/">Home</Link>
    {/* <Link>Products</Link> */}
  </nav>

 <Cart/>
</header>

    </div>
  )
}

export default Header
