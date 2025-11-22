import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ImageBackground, Dimensions } from 'react-native';
import { useTheme } from '../../constants/theme';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import ThemeToggleButton from '../../components/ThemeToggleButton';

const welcomeImage = require('../../assets/welcome.png');
const { width, height } = Dimensions.get('window');

export default function WelcomeScreen() {
    const { theme, isDarkMode } = useTheme();
    const router = useRouter();

    return (
        <View style={styles.container}>
            <ImageBackground
                source={welcomeImage}
                style={styles.backgroundImage}
                resizeMode="cover"
            >

                <View style={[styles.overlay, { backgroundColor: isDarkMode ? 'rgba(0,0,0,0.65)' : 'rgba(255,255,255,0.45)' }]}>

                    <ThemeToggleButton />


                    <View style={styles.content}>
                        <Text style={[styles.title, { color: theme.text }]}>
                            ¡Bienvenido a mi App!
                        </Text>

                        <Text style={[styles.message, { color: theme.text }]}>
                            ¡Utiliza el menú lateral para conocer las distintas opciones!
                        </Text>

                        <TouchableOpacity
                            style={[styles.button, { backgroundColor: theme.primary }]}
                            onPress={() => router.push('/(drawer)/portfolio/hobbies')}
                        >
                            <Text style={styles.buttonText}>Ir al Portfolio</Text>
                            <Ionicons name="arrow-forward" size={20} color="#FFFFFF" style={styles.buttonIcon} />
                        </TouchableOpacity>
                    </View>
                </View>
            </ImageBackground>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    backgroundImage: {
        flex: 1,
        width: width,
        height: height,
    },
    overlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        alignItems: 'center',
        paddingHorizontal: 30,
    },
    title: {
        fontSize: 36,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    message: {
        fontSize: 18,
        textAlign: 'center',
        marginBottom: 40,
        lineHeight: 26,
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 35,
        borderRadius: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4.65,
        elevation: 8,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
        marginRight: 8,
    },
    buttonIcon: {
        marginLeft: 5,
    },
});
