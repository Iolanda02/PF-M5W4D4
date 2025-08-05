import { createContext, useContext, useEffect, useState } from "react";
import { useLocation } from "react-router";

const contextLocation = createContext();

export function LocationProvider({children}) {

    const [hideHomeElements, setHideHomeElement] = useState(false);
    const {pathname} = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
        setHideHomeElement(pathname != '/'? true: false)
    }, [pathname]);

    return (
        <contextLocation.Provider value={{hideHomeElements}}>
            {children}
        </contextLocation.Provider>
    );
}

export function useLocationContext() {
    return useContext(contextLocation);
}