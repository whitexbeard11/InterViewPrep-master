import { Children, createContext, useState } from "react";

export const UserContext=createContext()

const UserProvider=({children})=>{

    const [user,setUser]=useState(null);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState(null);
    const [isAuthenticated,setIsAuthenticated]=useState(false);
    

    return (
        <UserContext.Provider value={{user,loading,setUser,setLoading,error,setError,isAuthenticated,setIsAuthenticated}} >
            {children}
        </UserContext.Provider>
    )
}

export default UserProvider;