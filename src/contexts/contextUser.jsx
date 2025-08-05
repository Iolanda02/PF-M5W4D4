import { createContext, useContext, useState } from "react";

const contextUser = createContext();

export function UserProvider({children}) {

    const [user, setUser] = useState({username: 'anile.jolanda@libero.it'});

    return (
        <>
        <contextUser.Provider value={{user, setUser}}>
            {children}
        </contextUser.Provider>
        </>
    )
}

export function useUserContext() {
    return useContext(contextUser);
}