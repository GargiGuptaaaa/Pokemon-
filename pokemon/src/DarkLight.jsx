import { createContext, useState, useContext } from "react";

// Create context
export const ThemeContext = createContext();

// Provider component
export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState("dark");

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

// DarkLight component
export const DarkLight = () => {
    const { theme, setTheme } = useContext(ThemeContext);

    const toggleTheme = () => {
        setTheme(prev => (prev === "dark" ? "light" : "dark"));
    };

    const styles = {
        backgroundColor: theme === "dark" ? "#222" : "#fff",
        color: theme === "dark" ? "#fff" : "#000",
        minHeight: "100vh",
        padding: "20px",
        transition: "all 0.3s ease"
    };

    return (
        <div style={styles}>
            <h1>Dark Light Mode Website</h1>
            <h2>Hello!! My React v19 Fans</h2>
            <button onClick={toggleTheme}>
                Switch to {theme === "dark" ? "Light" : "Dark"} Mode
            </button>
        </div>
    );
};
