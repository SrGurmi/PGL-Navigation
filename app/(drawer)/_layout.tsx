import React from 'react';
import { Drawer } from 'expo-router/drawer';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../constants/theme';

export default function DrawerLayout() {
    const { theme } = useTheme();
    return (
        <Drawer
            screenOptions={{
                headerTintColor: theme.text,
                headerStyle: { backgroundColor: theme.headerBackground },
                drawerStyle: { backgroundColor: theme.background },
                drawerActiveTintColor: theme.primary,
                drawerInactiveTintColor: theme.text,
            }}>
            <Drawer.Screen
                name="index"
                options={{
                    drawerLabel: 'Bienvenida',
                    title: 'Bienvenida',
                    drawerIcon: ({ color, size }: { color: string; size: number }) => (
                        <Ionicons name="home-outline" size={size} color={color} />
                    ),
                }}
            />
            <Drawer.Screen
                name="portfolio"
                options={{
                    drawerLabel: 'Portfolio',
                    title: 'Mi Portfolio',
                    headerShown: false,
                    drawerIcon: ({ color, size }: { color: string; size: number }) => (
                        <Ionicons name="person-outline" size={size} color={color} />
                    ),
                }}
            />
            <Drawer.Screen
                name="pokemon"
                options={{
                    drawerLabel: 'Lista Pokémon',
                    title: 'Colección Pokémon',
                    drawerIcon: ({ color, size }: { color: string; size: number }) => (
                        <Ionicons name="list-outline" size={size} color={color} />
                    ),
                }}
            />
        </Drawer>
    );
}
