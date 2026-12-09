import React, { useState } from 'react'
import { createContext } from 'react'
import { Dashboard, Login } from '../UseContextDemo';


const UserContext=createContext();

function UserProvider() {
    const [user,setUser]=useState();
    
    const handleLogin=(data)=>{
        setUser(data);
    }
    const handleLogout=()=>{
        setUser(null);
    }

  return (
    <>
    <UserContext.Provider value={{user,handleLogin,handleLogout}}>
        {user ? <Dashboard/> : <Login/>}
    </UserContext.Provider>
    </>
    
  )
}

export { UserContext, UserProvider}