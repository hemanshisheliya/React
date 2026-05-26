import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addItem } from './redux/slice'
import { removeItem } from './redux/slice'
import {fetchProducts} from './redux/productSlice'

function Product() {
  const dispatch=useDispatch()
  useEffect(()=>{
    dispatch(fetchProducts())
  },[])
  const productSelector=useSelector((state)=>state.products.items)
  const cartSelector=useSelector((state)=>state.cart.items)
  // console.log(productSelector);
  

  return (
    <div className="grid">
      {
        productSelector.length && productSelector.map((item)=>(
              <div key={item.id} className='card'>
                  <img src={item.thumbnail} />
                  <div  className='content'>
                    <div className='title'>{item.title}</div>
                    <div className='brand'>{item.brand}</div>
                    <div className='price'>{item.price}</div>
                    <div className='rating'>{item.rating}</div>
                    {
                      cartSelector.find(cartItem=>cartItem.id===item.id)?
                      <button className='remove-button'  onClick={()=>dispatch(removeItem(item))}>Remove from Cart</button>:
                      <button onClick={()=>dispatch(addItem(item))}>Add to Cart</button>
                    } 
                  </div>
              </div>
        ))  
      }

        {/* <div className="product-image">
          <img src="https://th.bing.com/th/id/OIP.pgzU33CxcqL3NvDutVnJTgHaI0?w=149&h=180&c=7&r=0&o=5&dpr=1.5&pid=1.7" alt="Product"/>
        </div>

        <div className="product-details">
          <h1>Wireless Headphones</h1>
          <p className="price">$99.99</p>
          <p className="description">
            High-quality wireless headphones with noise cancellation,
            deep bass, and long battery life for the best music experience.
          </p>

          <div className="quantity">
            <label>Quantity:</label>
            <input type="number" defaultValue="1" min="1"/>
          </div>

          <button onClick={()=>dispatch(addItem(1))}>Add to Cart</button>
          <button className='remove-button' onClick={()=>dispatch(removeItem(1))}>Remove from Cart</button>
        </div>
        */}
        
    </div>
  )
}

export default Product




