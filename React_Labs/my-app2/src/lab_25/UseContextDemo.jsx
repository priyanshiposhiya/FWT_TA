import React, { useContext, useState } from 'react'
import './login.css'
import { UserContext } from './context/useContext'

function Login() {
    const {handleLogin}=useContext(UserContext)
    const [name,setName]=useState('')
    const [password,setPassword]=useState('')
    const handleSubmit = ()=>{
        if(name=="Priyanshi" && password=="5307"){
            handleLogin(name)
        }
        else{
            alert("Please fill all fields correctly.")
        }
    }
  return (
    <form onSubmit={handleSubmit}>
        <div className="login-container">
        <h2>Login Page</h2>
        <label>Username : </label>
            <input type="text" 
                   placeholder='Enter your name'
                   value={name}
                   onChange={(e)=>setName(e.target.value)}
           />
           <label>Password : </label>
            <input type="password" 
                   placeholder='Enter your password'
                   value={password}
                   onChange={(e)=>setPassword(e.target.value)}
             />
     <button type='submit' id="btn">Log in</button>
         
    </div>
    
    </form >
  )
}


function Dashboard(){
    const {handleLogout}=useContext(UserContext)
    return(
        <>
        <div className="logout-container">
        <h1>Welcome to the Dashboard</h1>
        <button onClick={handleLogout}>Log out</button>
        </div>
        </>
        
    )
}

export {Login,Dashboard}