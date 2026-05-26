import React from 'react'
import { useEffect } from 'react';

function ComponentCycle({counter,data}) {

    useEffect(()=>{
      console.log("mounting phase only")
    },[])

     useEffect(()=>{
      console.log("update phase only")
    },[counter])

    useEffect(()=>{
      return()=>{
        console.log("unmount phase only")
      }
    },[])
    
        return (
          <div>
               <h3>Counter value {counter}</h3>
               <h3>Data value {data}</h3>
      
          </div>
        )
      }
      
export default ComponentCycle
