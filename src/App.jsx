import React, { useState } from 'react'

function App() {
  const [num , setNum] = useState(0)
  const increaseChange = () => {
    setNum(num+1)
  }
  const decreaseChange = () => {
    setNum(num-1)
  }
  return (
    <div className='counter'>
      <h1>{num}</h1>
      <div className='btn'>
      <button onClick={increaseChange}>increase</button>
      <button onClick={decreaseChange}>decrease</button>
      </div>
    </div>
  )
}

export default App