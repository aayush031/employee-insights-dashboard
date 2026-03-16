import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem("auth");
        if (storedUser) setUser(true);
    }, []);

    const login = () => {
        localStorage.setItem("auth", "true");
        setUser(true);
    };

    const logout = () => {
        localStorage.removeItem("auth");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}