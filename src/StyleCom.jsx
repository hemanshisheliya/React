import React from 'react'
import styled from 'styled-components';

// const Heading=styled.h2` 
// color:red;
// border:1px solid green;
// border-radius:5px;
// padding:5px;
// width:65px;
// `

const Heading=styled.h2({
    color:"red",
    border:"1px solid green",
    borderRadius:"5px",
    padding:"5px",
    width:"65px"
})

function StyleCom() {
  return (
    <div>
        <h1>Styled Component in React Js</h1>
        <Heading>Hello</Heading>
    </div>
  )
}

export default StyleCom
