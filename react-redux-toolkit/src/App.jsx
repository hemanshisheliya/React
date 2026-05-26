import { useDispatch } from "react-redux"
import Header from "./Header"
import Product from "./Product"
import { clearallItems } from "./redux/slice";
import { BrowserRouter,Routes,Route } from "react-router-dom";
import CartList from "./CartList";


function App() {

  const dispatch=useDispatch();
  
  return (
    <>
    <BrowserRouter>
    <Header/>
    <Routes>
      <Route path='/' element={<Product/>}></Route>
      <Route path='/cart' element={<CartList/>}></Route>
    </Routes>
   
        {/* <div>
          <h1 style={{margin:'20px'}}>React Redux Toolkit</h1>
          <button className="btn" onClick={()=>dispatch(clearallItems())}>Clear cart</button>
        </div>  */}
    </BrowserRouter>   
    </>
  )
}

export default App
