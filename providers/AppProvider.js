import React, { createContext, useContext, useState } from 'react';
// Create a context for the application
const AppContext = createContext();

// Create a custom hook to access the context
export function useAppContext() {
    return useContext(AppContext);
}

// Create a provider component to wrap your entire application
export function AppProvider({ children }) {
    const [menu, setMenu] = useState(false);
    const [splash, setSplash] = useState(true);
    const [refreshing, setRefreshing] = useState(false);


    // Value to be provided by the context
    const contextValue = {
        menu, setMenu,
        splash, setSplash,
        refreshing, setRefreshing,
    };

    return (
        <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>
    );
}
