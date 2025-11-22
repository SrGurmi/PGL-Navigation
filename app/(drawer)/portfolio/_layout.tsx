import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../constants/theme';
import PersonalInfo from '../../../components/PersonalInfo';
import { View } from 'react-native';

export default function PortfolioTabsLayout() {
    const { theme } = useTheme();
    return (
        <View style={{ flex: 1, backgroundColor: theme.background }}>
            <PersonalInfo />
            <Tabs
                screenOptions={{
                    tabBarActiveTintColor: theme.tabIconActive,
                    tabBarInactiveTintColor: theme.tabIcon,
                    tabBarStyle: {
                        backgroundColor: theme.headerBackground,
                        borderTopColor: theme.headerBackground,
                    },
                    headerShown: false,
                }}>
                <Tabs.Screen
                    name="hobbies"
                    options={{
                        title: 'Hobbies',
                        tabBarIcon: ({ color, size }) => (
                            <Ionicons name="game-controller-outline" size={size} color={color} />
                        ),
                    }}
                />
                <Tabs.Screen
                    name="qr"
                    options={{
                        title: 'Repositorio',
                        tabBarIcon: ({ color, size }) => (
                            <Ionicons name="qr-code-outline" size={size} color={color} />
                        ),
                    }}
                />
            </Tabs>
        </View>
    );
}
