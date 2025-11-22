import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../constants/theme';

export default function ThemeToggleButton() {
    const { theme, isDarkMode, toggleTheme } = useTheme();

    return (
        <TouchableOpacity
            style={[styles.themeToggle, { backgroundColor: theme.card }]}
            onPress={toggleTheme}
        >
            <Ionicons
                name={isDarkMode ? 'sunny' : 'moon'}
                size={24}
                color={theme.primary}
            />
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    themeToggle: {
        position: 'absolute',
        top: 50,
        right: 20,
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        zIndex: 1000,
    },
});
