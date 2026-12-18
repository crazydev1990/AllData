import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    data:[]
}
const productSlice = createSlice({
    name:"products",
    initialState,
    reducers:{
        setProducts:(state,action)=>{
            state.data = action.payload
        }
    }
})

export const {setProducts} = productSlice.actions
export default productSlice.reducer

export function getProducts(){
    return async function fetchproductThunk(dispatch){
        const res=await fetch("https://fakestoreapi.com/products")
        const data = await res.json()
        dispatch(setProducts(data))
    }
}