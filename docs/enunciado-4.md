# 📂 Enunciado 4: Implementación del Drawer

## 🎯 Objetivo

Añadir un Drawer (menú lateral) a la aplicación y configurar la pantalla de bienvenida como pantalla inicial por defecto.

## 📝 Desarrollo

### 1. Instalación de Dependencias

Se instalaron las dependencias necesarias para el Drawer:

```bash
npx expo install @react-navigation/drawer react-native-gesture-handler react-native-reanimated
```

**Dependencias instaladas:**
- `@react-navigation/drawer`: Componente Drawer de React Navigation
- `react-native-gesture-handler`: Manejo de gestos (necesario para el Drawer)
- `react-native-reanimated`: Animaciones fluidas


### 2. Estructura de Carpetas

Se creó la estructura de rutas con grupos de rutas:

```
app/
├── _layout.tsx              # Layout raíz
└── (drawer)/                # Grupo de rutas del Drawer
    ├── _layout.tsx          # Layout del Drawer
    ├── index.tsx            # Pantalla de bienvenida (ruta por defecto)
    ├── pokemon.tsx          # Pantalla de colección Pokémon
    └── portfolio/           # Grupo de rutas del Portfolio
        ├── _layout.tsx      # Layout de Tabs
        ├── hobbies.tsx      # Pantalla de hobbies
        └── qr.tsx           # Pantalla de código QR
```

**Nota sobre grupos de rutas**: Los paréntesis `(drawer)` indican que es un grupo de rutas que no afecta a la URL.

### 3. Layout del Drawer

Se creó `app/(drawer)/_layout.tsx`:

```tsx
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
                    drawerIcon: ({ color, size }) => (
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
                    drawerIcon: ({ color, size }) => (
                        <Ionicons name="person-outline" size={size} color={color} />
                    ),
                }}
            />
            <Drawer.Screen
                name="pokemon"
                options={{
                    drawerLabel: 'Lista Pokémon',
                    title: 'Colección Pokémon',
                    drawerIcon: ({ color, size }) => (
                        <Ionicons name="list-outline" size={size} color={color} />
                    ),
                }}
            />
        </Drawer>
    );
}
```

## 🎨 Características del Drawer

### 1. Configuración de Estilos

El Drawer está completamente integrado con el sistema de temas:

```tsx
screenOptions={{
    headerTintColor: theme.text,                    // Color del texto del header
    headerStyle: { backgroundColor: theme.headerBackground },  // Fondo del header
    drawerStyle: { backgroundColor: theme.background },        // Fondo del drawer
    drawerActiveTintColor: theme.primary,           // Color del item activo
    drawerInactiveTintColor: theme.text,            // Color de items inactivos
}}
```

### 2. Pantallas del Drawer

#### Pantalla de Bienvenida (index)
- **Ruta**: `/(drawer)/index`
- **Icono**: 🏠 Home
- **Etiqueta**: "Bienvenida"
- **Función**: Pantalla inicial por defecto

#### Pantalla de Portfolio
- **Ruta**: `/(drawer)/portfolio`
- **Icono**: 👤 Person
- **Etiqueta**: "Portfolio"
- **Header oculto**: `headerShown: false` (usa el header de Tabs)
- **Función**: Acceso al portfolio con navegación por Tabs

#### Pantalla de Colección Pokémon
- **Ruta**: `/(drawer)/pokemon`
- **Icono**: 📋 List
- **Etiqueta**: "Lista Pokémon"
- **Función**: Gestión de colección de cartas

### 3. Iconos Personalizados

Cada pantalla tiene un icono representativo usando `@expo/vector-icons`:

```tsx
drawerIcon: ({ color, size }) => (
    <Ionicons name="home-outline" size={size} color={color} />
)
```

Los iconos cambian de color automáticamente:
- **Activo**: Color primario del tema
- **Inactivo**: Color de texto del tema

### 4. Pantalla por Defecto

La pantalla `index.tsx` se establece automáticamente como pantalla inicial porque:
1. Está en la raíz del grupo `(drawer)`
2. Se llama `index.tsx` (convención de Expo Router)
3. Es la primera pantalla definida en el Drawer



## 🔗 Navegación

[← Enunciado 3](./enunciado-3.md) | [Enunciado 5 →](./enunciado-5.md)
