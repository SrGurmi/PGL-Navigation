import React, { createContext, useContext, useState } from 'react';
import { useColorScheme } from 'react-native';

// PALETA (MODO CLARO)
export const lightTheme = {
    background: '#F0F2F5',
    card: '#FFFFFF',
    text: '#121212',
    primary: '#007AFF',
    secondary: '#FF9500',
    headerBackground: '#FFFFFF',
    tabIcon: '#8A8A8E',
    tabIconActive: '#007AFF',
};

// PALETA (MODO OSCURO)
export const darkTheme = {
    background: '#000000',
    card: '#1C1C1E',
    text: '#E5E5E7',
    primary: '#0A84FF',
    secondary: '#FF9F0A',
    headerBackground: '#1C1C1E',
    tabIcon: '#8A8A8E',
    tabIconActive: '#0A84FF',
};

// --- Theme Provider ---
type Theme = typeof lightTheme;
type ThemeContextType = {
    theme: Theme;
    isDarkMode: boolean;
    toggleTheme: () => void;
};
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
    const colorScheme = useColorScheme();
    const [isDarkMode, setIsDarkMode] = useState(colorScheme === 'dark');
    const theme = isDarkMode ? darkTheme : lightTheme;
    const toggleTheme = () => setIsDarkMode(!isDarkMode);

    return (
        <ThemeContext.Provider value={{ theme, isDarkMode, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) throw new Error('useTheme must be used within a ThemeProvider');
    return context;
};
