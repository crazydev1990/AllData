import {createSlice} from "@reduxjs/toolkit"
const intialState={
    count:0,
}
const counterSlice=createSlice({
    name:"counter",
    initialState:intialState,
    reducers:{
        increment:(state)=>{
            state.count++
        },
        decrement:(state)=>{
            state.count--
        },

    }
})
export const {increment,decrement}=counterSlice.actions
export default counterSlice.reducer