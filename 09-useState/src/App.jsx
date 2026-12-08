import React from 'react'
import { useState } from 'react'

const App = () => {

  const [num,setnum]=useState(10)
  function changenum(){
      setnum(prev=>(prev+1))
      setnum(prev=>(prev+1))
      setnum(prev=>(prev+1))
  }


  return (
    <div>
      <h2>value of num is{num}</h2>
      <button onClick={changenum}>Click</button>
    </div>
  )
}

export default App

