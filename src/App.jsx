import React, { useState } from 'react'

const App = () => {

  const [num,setNum]=useState(0);

  function increasenum(){
    setNum(prev=>prev+1);
  }

  function deacreaseNum(){
    setNum(prev=>prev-1);
  }


  function jumpFive(){
    setNum(prev=>prev+5);
  }

  return (
    <div className='container'>
      <h1>{num}</h1>
      <button className='buttons'>
      <button onClick={increasenum}>Increase</button>
      <button onClick={deacreaseNum}>Decrease</button>
      <button onClick={jumpFive}>Byfive</button>
      </button>
    </div>
  )
}

export default App
