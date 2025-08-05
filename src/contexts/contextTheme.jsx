import { createContext, useContext, useState } from "react";

const contextTheme = createContext();

export function ThemeProvider({children}) {

    const [theme, setTheme] = useState('light');

    function toggleTheme() {
        if(theme === 'dark')
            setTheme('light')
        else
            setTheme('dark')
    }

    return (
        <contextTheme.Provider value={{theme, toggleTheme}}>
            {children}
        </contextTheme.Provider>
    )
}

export function useThemeContext() {
    return useContext(contextTheme);
}