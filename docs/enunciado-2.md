# 🎨 Enunciado 2: Portfolio con Navegación por Tabs

## 🎯 Objetivo

Reciclar el portfolio de la actividad anterior e implementarlo con navegación por Tabs, incluyendo:
- Pantalla de hobbies
- Pantalla de código QR
- Componente de cabecera con información personal
- Navegación por Tabs que mantenga visible la cabecera

## 📝 Desarrollo

### 1. Creación de la estructura de carpetas

Se creó la siguiente estructura dentro de `app/`:

```
app/
└── (drawer)/
    └── portfolio/
        ├── _layout.tsx      # Layout de Tabs
        ├── hobbies.tsx      # Pantalla de hobbies
        └── qr.tsx           # Pantalla de código QR
```

### 2. Componente de Cabecera del Portfolio

Se creó el componente `PersonalInfo.tsx` en la carpeta `components/`:

```tsx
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
                    Soy un estudiante de 2ºDAM del colegio Salesianos La Cuesta, 
                    apasionado por aprender nuevas formas de desarrollo de aplicaciones y webs!
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { 
        alignItems: 'center', 
        padding: 16, 
        paddingTop: Platform.OS === 'android' ? 50 : 60, 
        paddingBottom: 20, 
        shadowColor: '#000', 
        shadowOffset: { width: 0, height: 2 }, 
        shadowOpacity: 0.1, 
        shadowRadius: 4, 
        elevation: 5, 
        zIndex: 100 
    },
    avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 12 },
    infoContainer: { alignItems: 'center' },
    name: { fontSize: 22, fontWeight: 'bold', marginBottom: 4 },
    description: { 
        textAlign: 'center', 
        fontStyle: 'italic', 
        fontSize: 14, 
        paddingHorizontal: 20 
    },
});

export default PersonalInfo;
```


### 3. Layout de Tabs del Portfolio

Se creó `app/(drawer)/portfolio/_layout.tsx`:

```tsx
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
```


### 4. Pantalla de Hobbies

Se creó `app/(drawer)/portfolio/hobbies.tsx`:

```tsx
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
    hobbyContainer: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        marginVertical: 5, 
        marginHorizontal: 10, 
        paddingVertical: 8, 
        paddingHorizontal: 12, 
        borderRadius: 20, 
        elevation: 1, 
        shadowColor: '#000', 
        shadowOpacity: 0.1, 
        shadowOffset: { width: 0, height: 1 } 
    },
    icon: { marginRight: 6 },
    hobbyText: { fontSize: 16 },
});

export default HobbiesScreen;
```


### 5. Pantalla de Código QR

Se creó `app/(drawer)/portfolio/qr.tsx`:

```tsx
import React from 'react';
import { View, Image, StyleSheet, Text } from 'react-native';
import { useTheme } from '../../../constants/theme';
import ThemeToggleButton from '../../../components/ThemeToggleButton';

const QRScreen = () => {
    const { theme } = useTheme();
    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <ThemeToggleButton />
            <Text style={[styles.text, { color: theme.text }]}>
                Escanea el QR para ver mi perfil en GitHub
            </Text>
            <Image
                source={require('../../../assets/qr-code.png')}
                style={styles.qrImage}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    qrImage: { width: 250, height: 250, borderRadius: 10 },
    text: { fontSize: 18, fontWeight: '600', marginBottom: 20 }
});

export default QRScreen;
```


## ✅ Resultado

El portfolio quedó implementado con:
- ✅ Navegación por Tabs funcional
- ✅ Cabecera siempre visible en todas las tabs
- ✅ Pantalla de hobbies con diseño moderno
- ✅ Pantalla de código QR para el repositorio
- ✅ Integración completa con el sistema de temas


## 🔗 Navegación

[← Enunciado 1](./enunciado-1.md) | [Enunciado 3 →](./enunciado-3.md)
