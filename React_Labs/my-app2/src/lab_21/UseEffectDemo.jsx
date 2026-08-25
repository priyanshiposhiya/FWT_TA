import React, { useEffect, useState } from 'react'

function UseEffectDemo() {
    const [second,setSecond]=useState(0);
    useEffect(()=>{
        setTimeout(()=>{
            setSecond(second+1)
        },100)
    },[second])
  return (
    <>
      <h1>Timer : {second}</h1>
    </>
  )
}


// function UseEffectDemo() {
//     const [second, setSecond]=useState(0);  

//     useEffect(()=>{
//         const interval=setInterval(()=>{setSecond(second+1)},100)

//         return () => clearInterval(interval);
//     },[second])

//     const hours = Math.floor(second / 3600);
//     const minutes = Math.floor((second % 3600) / 60);
//     const secs = second % 60;


//   return (
//     <>
//         <h1>Timer : {hours} : {minutes} : {secs}</h1>
//     </>
    
//   )
// }

export default UseEffectDemo