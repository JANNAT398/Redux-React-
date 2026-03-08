import { createSlice } from '@reduxjs/toolkit'
// import { plus } from '../Plus'
// import { minus } from '../Minus'


const initialState = {
  value: 0,
}

export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    plus: (state) => {
      state.value += 5
    },
    minus: (state) => {
      state.value -= 4
    },
  },
})
export const { plus, minus} = counterSlice.actions

export default counterSlice.reducer