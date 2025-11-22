# 📦 Enunciado 1: Inicialización del Proyecto

## 🎯 Objetivo

Crear una aplicación nueva con Expo utilizando TypeScript y configurar la navegación por ficheros según la documentación oficial.

## 📝 Desarrollo

### 1. Creación del proyecto

Se ejecutó el siguiente comando para crear el proyecto con la plantilla TypeScript (Blank):

```bash
npx create-expo-app PGL-Navigation --template blank-typescript
```

Este comando creó la estructura básica del proyecto con:
- Configuración de TypeScript
- Estructura de carpetas inicial
- Dependencias básicas de Expo

### 2. Instalación de dependencias para navegación

Para implementar la navegación por ficheros, se instalaron las siguientes dependencias:

```bash
npx expo install expo-router react-native-safe-area-context react-native-screens expo-linking expo-constants expo-status-bar
```

**Dependencias instaladas:**
- `expo-router`: Sistema de navegación basado en ficheros
- `react-native-safe-area-context`: Manejo de áreas seguras
- `react-native-screens`: Optimización de pantallas
- `expo-linking`
- `expo-constants`: Constantes del sistema
- `expo-status-bar`: Control de la barra de estado

### 3. Configuración del proyecto

#### 3.1. Modificación de `package.json`

Se actualizó el punto de entrada principal:

```json
{
  "main": "expo-router/entry"
}
```

#### 3.2. Creación de `app/_layout.tsx`

Se creó el layout raíz de la aplicación con los providers necesarios:

```tsx
import React from 'react';
import { Slot } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider } from '../constants/theme';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

export default function AppLayout() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <SafeAreaProvider>
                <ThemeProvider>
                    <Slot />
                    <StatusBar style="auto" />
                </ThemeProvider>
            </SafeAreaProvider>
        </GestureHandlerRootView>
    );
}
```

**Componentes utilizados:**
- `GestureHandlerRootView`: Necesario para gestos de navegación
- `SafeAreaProvider`: Manejo de áreas seguras (notch, barra de estado)
- `ThemeProvider`: Sistema de temas personalizado
- `Slot`: Renderiza las rutas hijas
- `StatusBar`: Control de la barra de estado

#### 3.3. Configuración de Babel

Se actualizó `babel.config.js` para incluir el plugin de Reanimated:

```javascript
module.exports = function (api) {
    api.cache(true);
    return {
        presets: ['babel-preset-expo'],
        plugins: ['react-native-reanimated/plugin'],
    };
};
```

### 4. Estructura de carpetas creada

```
PGL-Navigation/
├── app/
│   └── _layout.tsx          # Layout raíz
├── assets/                  # Recursos (imágenes, fuentes)
├── constants/               # Constantes y configuraciones
├── components/              # Componentes reutilizables
├── package.json
├── tsconfig.json
└── babel.config.js
```

## 🔗 Siguiente paso

[Enunciado 2: Portfolio con navegación por Tabs →](./enunciado-2.md)
