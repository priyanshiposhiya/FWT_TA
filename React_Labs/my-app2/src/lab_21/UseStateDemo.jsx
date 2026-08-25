import React, { useState } from 'react'

function UseStateDemo() {
    const [count,setCount]= useState(0);
    const [isVisible,setIsVisible]=useState(true);
  return (
    <>
        <button onClick={()=>setCount(count+1)} className="btn btn-success me-5 mt-3">Increase</button>
        <button onClick={()=>setCount(count-1)} className="btn btn-danger mt-3">Decrease</button>
        <h1>Count : {count}</h1>
        <br />
        <button onClick={()=>setIsVisible(!isVisible)} className="btn btn-primary">{isVisible? "Hide" : "Show"}</button>
        {isVisible && <h1>I am Visible</h1>}
    </>
    
  )
}

export default UseStateDemo