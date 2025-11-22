# 📱 PGL-Navigation - Aplicación de Navegación con Expo

## 📋 Descripción del Proyecto

Esta es una aplicación móvil desarrollada con **Expo** y **React Native** que implementa diferentes patrones de navegación (Drawer y Tabs). La aplicación incluye:

- 🏠 **Pantalla de Bienvenida**: Pantalla inicial con imagen de fondo, mensaje de bienvenida y navegación al portfolio
- 👤 **Portfolio Personal**: Sección con información personal, hobbies y enlace al repositorio mediante código QR
- 🎴 **Colección Pokémon**: Sistema de gestión de cartas Pokémon con estadísticas y categorías
- 🌓 **Modo Claro/Oscuro**: Sistema de temas dinámico con botón de cambio en todas las pantallas

## 🎯 Características Principales

- ✅ Navegación por ficheros con Expo Router
- ✅ Drawer Navigation para el menú lateral
- ✅ Tab Navigation para el portfolio
- ✅ Sistema de temas (claro/oscuro) con Context API
- ✅ Componentes reutilizables
- ✅ TypeScript para mayor seguridad de tipos
- ✅ Diseño responsive y moderno

## 🛠️ Tecnologías Utilizadas

- **Expo SDK 52**
- **React Native**
- **TypeScript**
- **Expo Router 4.0** (navegación por ficheros)
- **React Navigation** (Drawer y Tabs)
- **@expo/vector-icons** (iconos)

## 📚 Documentación por Enunciados

1. [📦 Enunciado 1: Inicialización del proyecto](./docs/enunciado-1.md)
2. [🎨 Enunciado 2: Portfolio con navegación por Tabs](./docs/enunciado-2.md)
3. [🏠 Enunciado 3: Pantalla de bienvenida](./docs/enunciado-3.md)
4. [📂 Enunciado 4: Implementación del Drawer](./docs/enunciado-4.md)
5. [🎴 Enunciado 5: Lista de recuento (Colección Pokémon)](./docs/enunciado-5.md)



## 🚀 Instalación y Ejecución

### Prerrequisitos

- Node.js (v18 o superior)
- npm o yarn
- Expo Go app en tu dispositivo móvil (opcional)
- Android Studio con emulador (opcional)

### Pasos de instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/srgurmi/PGL-Navigation.git
cd PGL-Navigation
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Iniciar el proyecto**
```bash
npx expo start
```

4. **Ejecutar en dispositivo**
   - Escanea el código QR con Expo Go (Android/iOS)
   - O presiona `a` para Android emulator

## 📁 Estructura del Proyecto

```
PGL-Navigation/
├── app/
│   ├── (drawer)/              # Rutas del Drawer
│   │   ├── _layout.tsx        # Layout del Drawer
│   │   ├── index.tsx          # Pantalla de bienvenida
│   │   ├── pokemon.tsx        # Pantalla de colección Pokémon
│   │   └── portfolio/         # Rutas del Portfolio (Tabs)
│   │       ├── _layout.tsx    # Layout de Tabs
│   │       ├── hobbies.tsx    # Pantalla de hobbies
│   │       └── qr.tsx         # Pantalla de código QR
│   └── _layout.tsx            # Layout raíz
├── components/
│   ├── CardItem.tsx           # Componente de carta Pokémon
│   ├── PersonalInfo.tsx       # Cabecera del portfolio
│   ├── ThemeToggleButton.tsx  # Botón de cambio de tema
│   └── icons.tsx              # Iconos personalizados
├── constants/
│   ├── categories.ts          # Categorías de cartas
│   ├── iconMap.tsx            # Mapeo de iconos
│   └── theme.tsx              # Sistema de temas
├── assets/                    # Imágenes y recursos
├── docs/                      # Documentación
└── types.ts                   # Definiciones de Tipos TypeScript
```

## 🎨 Sistema de Temas

La aplicación incluye un sistema de temas completo con:

- **Modo Claro**: Colores vibrantes y fondo claro
- **Modo Oscuro**: Colores neón y fondo oscuro
- **Botón de cambio**: Disponible en todas las pantallas
- **Persistencia**: El tema se mantiene en toda la aplicación

## 👨‍💻 Autor

**Alejandro Guzmán Pérez**
- Estudiante de 2º DAM
- Colegio Salesianos La Cuesta

## 📄 Licencia

Este proyecto es parte de una práctica educativa del módulo de Programación de Dispositivos Móviles.
