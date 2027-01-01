import { useContext } from "react";
import { ThemeContext } from "./themeContext";


export default function Navbar() {

    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <nav style={{
            background: theme === 'LIGHT' ? '#eee' : '#333',
            color: theme === 'LIGHT' ? '#000' : '#fff',
            padding: '1rem'
        }}>
            <p>Current theme: {theme}</p>
            <button onClick={toggleTheme}>Toggle Theme</button>
        </nav>
    );
}