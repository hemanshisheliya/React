import React from 'react'

function UserInput({ref}) {
  return (
    <div>
       <input type="text" ref={ref}/>
    </div>
  )
}

export default UserInput

// import  { forwardRef } from 'react'

// function UserInput(props,ref) {
//   return (
//     <div>
//         <input type="text" ref={ref}/>
//     </div>
//   )
// }

// export default forwardRef(UserInput)



