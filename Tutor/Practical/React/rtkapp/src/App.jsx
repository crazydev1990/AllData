import './App.css'
import {useSelector,useDispatch} from 'react-redux'
import {increment,decrement} from './reducer/counterSlice'
import { useState,useEffect } from 'react'
function App() {
 const [cnt,setCnt]=useState(0)
 const count=useSelector((state)=>state.counter.count)
 const dispatch=useDispatch()
 
  return (
    <>
    <div>
      <p>With Redux Toolkit</p>
      {console.log(count)}
      <h1>{count}</h1>
      <button onClick={()=>dispatch(increment())}>Increment</button>
      <button onClick={()=>dispatch(decrement())}>Decrement</button>
    </div>    
    <div>
      <p>Without Redux Toolkit</p>
      {console.log(cnt)}
      <h1>{cnt}</h1>
      <button onClick={()=>setCnt(cnt+1)}>Increment</button>
      <button onClick={()=>setCnt(cnt-1)}>Decrement</button>
    </div>
    </>
  )
}

export default App
