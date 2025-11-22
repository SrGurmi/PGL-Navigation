import React from 'react';
import { View, Text, Image, StyleSheet, Platform } from 'react-native';
import { useTheme } from '../constants/theme';

const PersonalInfo = () => {
    const { theme } = useTheme();
    return (
        <View style={[styles.container, { backgroundColor: theme.headerBackground }]}>
            <Image
                style={styles.avatar}
                source={require('../assets/94848171.gif')}
            />
            <View style={styles.infoContainer}>
                <Text style={[styles.name, { color: theme.text }]}>
                    Alejandro Guzmán Pérez
                </Text>
                <Text style={[styles.description, { color: theme.text }]}>
                    Soy un estudiante de 2ºDAM del colegio Salesianos La Cuesta, apasionado por aprender nuevas formas de desarrollo de aplicaciones y webs!
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { alignItems: 'center', padding: 16, paddingTop: Platform.OS === 'android' ? 50 : 60, paddingBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 5, zIndex: 100 },
    avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 12 },
    infoContainer: { alignItems: 'center' },
    name: { fontSize: 22, fontWeight: 'bold', marginBottom: 4 },
    description: { textAlign: 'center', fontStyle: 'italic', fontSize: 14, paddingHorizontal: 20 },
});

export default PersonalInfo;
