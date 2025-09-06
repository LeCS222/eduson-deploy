import React from "react";

export const ThemeContext = React.createContext();

export const Themeprovider = ({ children }) => {
    const [theme, setTheme] = React.useState('dark');
    
    function changeTheme() {
    setTheme((prevTheme) => (prevTheme === "dark" ? "light" : "dark"));
  }

  return (
    <ThemeContext.Provider value={{theme, changeTheme}}>
        {children}
    </ThemeContext.Provider>
  )
}


