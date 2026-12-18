import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement } from './reduxtoolkit/counterSlice'
import './App.css'

function App() {
  // const [count, setCount] = useState(0)
  const count = useSelector((state) => state.counter.count)
  const userdaat = useSelector((state) => state.user)
  console.log(userdaat);

  const dispatch = useDispatch()

  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: "center", margin: '20px' }}>

        <button onClick={() => dispatch(increment())}>Increment</button>

        <h1>Redux {count}</h1>

        <button onClick={() => dispatch(decrement())}>Decrement</button>

        my name is {userdaat.name}

      </div>
    </>
  )
}

export default App
