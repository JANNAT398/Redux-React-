// import { configureStore } from '@reduxjs/toolkit'
// import  counterSlice  from './assets/Components/slices/counterSlice'
// export const store = configureStore({
//      reducer: {
//           counter:counterSlice
//      },
//    })





import { configureStore } from '@reduxjs/toolkit'
import  counterSlice  from './Componenet/slices/counterSlice'
// import {store} from './Store'
export const store = configureStore({
  reducer: {
     counter:counterSlice
  },
})