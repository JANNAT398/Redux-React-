// import React from 'react'
// import { useSelector } from 'react-redux'

// const Result = () => {
//      const value = useSelector((state)=>state.counter.value)
//   return (
//     <>
//       <div>Result: {value}</div>
//     </>
//   )
// }

// export default Result



import React from 'react'
import { useSelector } from 'react-redux'

const Result = () => {
     const value = useSelector((state)=>state.counter.value)
  return (
    <>
    <div>Result:{value}</div>
    </>
  )
}

export default Result
