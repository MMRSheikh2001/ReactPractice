import { createContext, useState } from "react";


export const ThemeContext = createContext();


export default function ThemeProvider({ children }) {
    const [theme, setTheme] = useState('LIGHT');

    const toggleTheme = () => {
        setTheme((prev) => {
            return prev === 'LIGHT' ? 'DARK' : 'LIGHT';
        });
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );

}