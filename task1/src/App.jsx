import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
const addOne = ()=>{
  setCount(count+1)
}
const subOne = ()=>{
 count<=0 || setCount(count-1)
}
const clear = ()=>{
  setCount(0)
}
  return (
    <>
     <h1>Count: {count}</h1>
     <button onClick={addOne} className='card'>+1</button>
     <button onClick={subOne} className='card'>-1</button>
     <button onClick={clear} className='card'>Clear</button>
    </>
  )
}

export default App
