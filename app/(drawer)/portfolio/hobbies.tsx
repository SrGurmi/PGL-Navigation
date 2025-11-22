import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../../../constants/theme';
import ThemeToggleButton from '../../../components/ThemeToggleButton';

const HobbiesScreen = () => {
    const { theme } = useTheme();
    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <ThemeToggleButton />
            <View style={styles.separator}>
                <Text style={[styles.separatorText, { color: theme.text }]}>
                    Estos son mis hobbies:
                </Text>
            </View>
            <ScrollView contentContainerStyle={styles.scrollView}>
                {[
                    'Salir a pasear', 'Senderismo', 'Ir a charquitos',
                    'FL Studio', 'Jugar a Videojuegos', 'Viajar', 'Desarrollar apps',
                    'Anime', 'Leer', 'Competir en tenis',
                ].map((hobby, index) => (
                    <View key={index} style={[styles.hobbyContainer, { backgroundColor: theme.card }]}>
                        <MaterialIcons name="star" size={20} color={theme.secondary} style={styles.icon} />
                        <Text style={[styles.hobbyText, { color: theme.text }]}>{hobby}</Text>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16 },
    separator: { paddingVertical: 10, marginVertical: 10, justifyContent: 'center', alignItems: 'center' },
    separatorText: { fontSize: 18, fontWeight: 'bold' },
    scrollView: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', paddingHorizontal: 10 },
    hobbyContainer: { flexDirection: 'row', alignItems: 'center', marginVertical: 5, marginHorizontal: 10, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 20, elevation: 1, shadowColor: '#000', shadowOpacity: 0.1, shadowOffset: { width: 0, height: 1 } },
    icon: { marginRight: 6 },
    hobbyText: { fontSize: 16 },
});

export default HobbiesScreen;
