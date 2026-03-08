import React from 'react'
import { useDispatch } from 'react-redux'
import { plus } from './slices/counterSlice'

const Plus = () => {
  const dispatch = useDispatch()

  const handleClick = () => {
    dispatch(plus())
  }

  return <button onClick={handleClick}>Increment</button>
}

export default Plus
