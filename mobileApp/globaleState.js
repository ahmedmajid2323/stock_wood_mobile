import { createContext, useState } from "react";

const GlobalStateContext = createContext({
    currentUser: {},
    setCurrentUser : ()=>{},
    setCurrentToken : ()=>{},
    currentToken: '',
});

const ContextProvider = ({ children }) => {

    const [currentUser , setCurrentUser] = useState({})
    const [currentToken , setCurrentToken] = useState('')

    return(

        <GlobalStateContext.Provider value={{
            currentUser,
            setCurrentUser,
            currentToken,
            setCurrentToken
        }}>
            {children}
        </GlobalStateContext.Provider>

    )

}

export { ContextProvider , GlobalStateContext };