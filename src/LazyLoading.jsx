import { lazy, Suspense, useState } from 'react'
// import LazyUser from './LazyUser'
const LazyUser=lazy(()=>import('./LazyUser'))

function LazyLoading() {
    const [load,setLoad]=useState(false)
  return (
    <div>
      <h1>Lazy loading in React js</h1>
       <button onClick={()=>setLoad(true)}>Load User</button>
      {
        load? <Suspense fallback={<h3>loading...</h3>
        }><LazyUser/></Suspense> :null
      }

      {/* {
        load?<LazyUser/>:null
      }
      */}
     
    </div>
  )
}

export default LazyLoading
