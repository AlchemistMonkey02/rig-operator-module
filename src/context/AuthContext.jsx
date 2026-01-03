import { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for stored user session on mount
        const storedUser = localStorage.getItem('rig_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (userData) => {
        // In a real app, this would verify credentials with backend
        // For now, we simulate a successful login
        const sessionUser = {
            ...userData,
            isAuthenticated: true,
            loginTime: new Date().toISOString()
        };

        setUser(sessionUser);
        localStorage.setItem('rig_user', JSON.stringify(sessionUser));
        return sessionUser;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('rig_user');
    };

    const hasRole = (allowedRoles) => {
        if (!user) return false;
        if (Array.isArray(allowedRoles)) {
            return allowedRoles.includes(user.role);
        }
        return user.role === allowedRoles;
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout, hasRole }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const ROLES = {
    RIG_OWNER: 'RIG_OWNER',
    DGO: 'DGO',
    RSGWA: 'RSGWA',
    ENFORCEMENT: 'ENFORCEMENT'
};
