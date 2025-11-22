# 🎴 Enunciado 5: Lista de Recuento (Colección Pokémon)

## 🎯 Objetivo

Reciclar y añadir la lista de recuento de la práctica anterior como una nueva pantalla de la aplicación, implementando un sistema completo de gestión de colección de cartas Pokémon.

## 📝 Desarrollo

### 1. Definición de Tipos

Se creó el archivo `types.ts` con las interfaces necesarias:

```typescript
export interface PokemonCard {
    id: string;          // Identificador único
    name: string;        // Nombre de la carta
    price: number;       // Precio de la carta
    category: string;    // Categoría/tipo de Pokémon
    marked: boolean;     // Si la carta ha sido obtenida
}

export interface Stats {
    totalCount: number;         // Total de cartas en la lista
    markedCount: number;        // Cartas marcadas como obtenidas
    markedTotalPrice: string;   // Valor total de cartas obtenidas
}
```

### 2. Constantes de Categorías

Se creó `constants/categories.ts` con los tipos de Pokémon:

```typescript
export const CATEGORIES: Record<string, string> = {
    FIRE: 'Fuego',
    WATER: 'Agua',
    GRASS: 'Planta',
    ELECTRIC: 'Eléctrico',
    PSYCHIC: 'Psíquico',
    FAIRY: 'Hada',
    FIGHTING: 'Lucha',
    NORMAL: 'Normal',
    DARKNESS: 'Oscuro',
    DRAGON: 'Dragón',
};
```

### 3. Mapeo de Iconos

Se creó `constants/iconMap.tsx` para asociar cada categoría con su icono:

```tsx
import React from 'react';
import { Ionicons } from '@expo/vector-icons';

export const categoryIcons: Record<string, JSX.Element> = {
    'Fuego': <Ionicons name="flame" size={24} color="#FF4500" />,
    'Agua': <Ionicons name="water" size={24} color="#1E90FF" />,
    'Planta': <Ionicons name="leaf" size={24} color="#32CD32" />,
    'Eléctrico': <Ionicons name="flash" size={24} color="#FFD700" />,
    'Psíquico': <Ionicons name="eye" size={24} color="#9370DB" />,
    'Hada': <Ionicons name="sparkles" size={24} color="#FF69B4" />,
    'Lucha': <Ionicons name="fitness" size={24} color="#8B4513" />,
    'Normal': <Ionicons name="ellipse" size={24} color="#A8A878" />,
    'Oscuro': <Ionicons name="moon" size={24} color="#705848" />,
    'Dragón': <Ionicons name="thunderstorm" size={24} color="#7038F8" />,
};
```

### 4. Componente CardItem

Se creó `components/CardItem.tsx` para renderizar cada carta:

```tsx
import React from 'react';
import { View, Text, Pressable, TouchableOpacity, StyleSheet } from 'react-native';
import { PokemonCard } from '../types';
import { categoryIcons } from '../constants/iconMap';
import { TrashIcon } from './icons';
import { useTheme } from '../constants/theme';

interface CardItemProps {
    item: PokemonCard;
    onToggleMark: (id: string) => void;
    onDelete: (id: string) => void;
}

export const CardItem: React.FC<CardItemProps> = ({ item, onToggleMark, onDelete }) => {
    const { theme } = useTheme();
    return (
        <View style={[styles.cardItemContainer, { backgroundColor: theme.card }]}>
            <Pressable onPress={() => onToggleMark(item.id)} style={styles.cardInfo}>
                {/* Checkbox */}
                <View style={[
                    styles.checkbox, 
                    { borderColor: theme.primary }, 
                    item.marked && { backgroundColor: theme.primary }
                ]}>
                    {item.marked && <Text style={styles.checkboxCheck}>✓</Text>}
                </View>
                
                {/* Icono de categoría */}
                <View style={styles.cardIcon}>
                    {categoryIcons[item.category] || null}
                </View>
                
                {/* Información de la carta */}
                <View style={styles.cardText}>
                    <Text style={[
                        styles.cardName, 
                        { color: theme.text }, 
                        item.marked && styles.cardNameMarked
                    ]} numberOfLines={1}>
                        {item.name}
                    </Text>
                    <Text style={styles.cardPrice}>
                        {item.price.toFixed(2)} €
                    </Text>
                </View>
            </Pressable>
            
            {/* Botón de eliminar */}
            <TouchableOpacity onPress={() => onDelete(item.id)} style={styles.deleteButton}>
                <TrashIcon />
            </TouchableOpacity>
        </View>
    );
};
```


### 5. Pantalla Principal (pokemon.tsx)

Se creó `app/(drawer)/pokemon.tsx` con toda la lógica de gestión:

```tsx
import React, { useState, useMemo } from 'react';
import {
    StyleSheet, Text, View, FlatList, Modal,
    TextInput, TouchableOpacity, Pressable, Platform,
    KeyboardAvoidingView, Keyboard, ScrollView,
} from 'react-native';
import { useTheme } from '../../constants/theme';
import { PokemonCard, Stats } from '../../types';
import { CardItem } from '../../components/CardItem';
import { CATEGORIES } from '../../constants/categories';
import { categoryIcons } from '../../constants/iconMap';
import uuid from 'react-native-uuid';
import ThemeToggleButton from '../../components/ThemeToggleButton';

export default function PokemonCollectionScreen() {
    const { theme } = useTheme();
    
    // Estados
    const [cards, setCards] = useState<PokemonCard[]>([]);
    const [modalVisible, setModalVisible] = useState<boolean>(false);
    const [cardName, setCardName] = useState<string>('');
    const [cardPrice, setCardPrice] = useState<string>('');
    const [cardCategory, setCardCategory] = useState<string | null>(null);
    const [errorMessage, setErrorMessage] = useState<string>('');

    // Cálculo de estadísticas con useMemo
    const stats: Stats = useMemo(() => {
        const totalCount = cards.length;
        const markedCount = cards.filter(card => card.marked).length;
        const markedTotalPrice = cards
            .filter(card => card.marked)
            .reduce((sum, card) => sum + card.price, 0);
        return { 
            totalCount, 
            markedCount, 
            markedTotalPrice: markedTotalPrice.toFixed(2) 
        };
    }, [cards]);

    // Función para añadir carta
    const handleAddCard = () => {
        Keyboard.dismiss();
        
        // Validaciones
        if (!cardName.trim() || !cardPrice.trim() || !cardCategory) {
            setErrorMessage('Por favor, rellena todos los campos.');
            return;
        }
        
        const price = parseFloat(cardPrice);
        if (isNaN(price) || price < 0) {
            setErrorMessage('Por favor, introduce un precio válido.');
            return;
        }
        
        // Crear nueva carta
        const newCard: PokemonCard = {
            id: uuid.v4() as string,
            name: cardName.trim(),
            price: price,
            category: cardCategory,
            marked: false,
        };
        
        setCards([newCard, ...cards]);
        resetFormAndCloseModal();
    };

    // Función para marcar/desmarcar carta
    const handleToggleMark = (id: string) => {
        setCards(currentCards =>
            currentCards.map(card =>
                card.id === id ? { ...card, marked: !card.marked } : card
            )
        );
    };

    // Función para eliminar carta
    const handleDeleteCard = (id: string) => {
        setCards(currentCards =>
            currentCards.filter(card => card.id !== id)
        );
    };

    // Función para borrar todas las cartas
    const handleClearAll = () => setCards([]);

    // Función para resetear formulario
    const resetFormAndCloseModal = () => {
        Keyboard.dismiss();
        setCardName('');
        setCardPrice('');
        setCardCategory(null);
        setErrorMessage('');
        setModalVisible(false);
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <ThemeToggleButton />
            
            {/* Header con estadísticas */}
            <View style={[styles.header, { backgroundColor: theme.card }]}>
                <Text style={[styles.title, { color: theme.text }]}>
                    Mi lista Pokémon
                </Text>
                <View style={styles.statsContainer}>
                    <Text style={[styles.statText, { color: theme.text }]}>
                        Total: {stats.totalCount}
                    </Text>
                    <Text style={[styles.statText, { color: theme.text }]}>
                        Obtenidas: {stats.markedCount}
                    </Text>
                    <Text style={[styles.statText, { color: theme.text }]}>
                        Valor: {stats.markedTotalPrice} €
                    </Text>
                </View>
            </View>

            {/* Botón borrar todo */}
            <TouchableOpacity
                style={[
                    styles.clearAllButton,
                    stats.totalCount === 0 ? styles.clearAllButtonDisabled : {}
                ]}
                onPress={handleClearAll}
                disabled={stats.totalCount === 0}
            >
                <Text style={styles.clearAllButtonText}>Borrar Todo</Text>
            </TouchableOpacity>

            {/* Lista de cartas */}
            <FlatList
                data={cards}
                renderItem={({ item }) => (
                    <CardItem 
                        item={item} 
                        onToggleMark={handleToggleMark} 
                        onDelete={handleDeleteCard} 
                    />
                )}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={
                    <View style={styles.emptyListContainer}>
                        <Text style={[styles.emptyListText, { color: theme.text }]}>
                            No tienes cartas.
                        </Text>
                        <Text style={[styles.emptyListText, { color: theme.text }]}>
                            ¡Pulsa "+" para añadir!
                        </Text>
                    </View>
                }
            />

            {/* FAB (Floating Action Button) */}
            <TouchableOpacity
                style={[styles.fab, { backgroundColor: theme.primary }]}
                onPress={() => setModalVisible(true)}
            >
                <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>

            {/* Modal para añadir carta */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={resetFormAndCloseModal}
            >
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.modalOverlay}
                >
                    <Pressable style={styles.modalBackdrop} onPress={Keyboard.dismiss} />
                    <View style={[styles.modalContent, { backgroundColor: theme.card }]}>
                        <ScrollView contentContainerStyle={styles.modalScrollView}>
                            <Text style={[styles.modalTitle, { color: theme.text }]}>
                                Añadir Nueva Carta
                            </Text>

                            {/* Input nombre */}
                            <TextInput
                                style={[styles.input, { 
                                    color: theme.text, 
                                    backgroundColor: theme.background, 
                                    borderColor: theme.secondary 
                                }]}
                                placeholder="Nombre (Ej: Charizard VMAX)"
                                placeholderTextColor="#999"
                                value={cardName}
                                onChangeText={setCardName}
                            />
                            
                            {/* Input precio */}
                            <TextInput
                                style={[styles.input, { 
                                    color: theme.text, 
                                    backgroundColor: theme.background, 
                                    borderColor: theme.secondary 
                                }]}
                                placeholder="Precio (Ej: 120.50)"
                                placeholderTextColor="#999"
                                value={cardPrice}
                                onChangeText={setCardPrice}
                                keyboardType="numeric"
                            />

                            {/* Selector de categoría */}
                            <Text style={[styles.categoryLabel, { color: theme.text }]}>
                                Categoría:
                            </Text>
                            <View style={styles.categorySelector}>
                                {Object.values(CATEGORIES).map(category => (
                                    <Pressable
                                        key={category}
                                        style={[
                                            styles.categoryChip,
                                            { 
                                                backgroundColor: theme.background, 
                                                borderColor: theme.secondary 
                                            },
                                            cardCategory === category ? { 
                                                backgroundColor: theme.primary 
                                            } : {}
                                        ]}
                                        onPress={() => setCardCategory(category)}
                                    >
                                        {categoryIcons[category]}
                                        <Text style={[
                                            styles.categoryChipText,
                                            { color: theme.text },
                                            cardCategory === category ? { 
                                                color: '#FFF', 
                                                fontWeight: 'bold' 
                                            } : {}
                                        ]}>
                                            {category}
                                        </Text>
                                    </Pressable>
                                ))}
                            </View>

                            {/* Mensaje de error */}
                            {errorMessage ? (
                                <Text style={styles.errorMessage}>{errorMessage}</Text>
                            ) : null}

                            {/* Botones del modal */}
                            <View style={styles.modalButtons}>
                                <TouchableOpacity
                                    style={[styles.modalButton, styles.modalButtonCancel]}
                                    onPress={resetFormAndCloseModal}
                                >
                                    <Text style={styles.modalButtonText}>Cancelar</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.modalButton, { backgroundColor: theme.primary }]}
                                    onPress={handleAddCard}
                                >
                                    <Text style={styles.modalButtonText}>Guardar</Text>
                                </TouchableOpacity>
                            </View>
                        </ScrollView>
                    </View>
                </KeyboardAvoidingView>
            </Modal>
        </View>
    );
}
```

## 🎨 Características Implementadas

### 1. Gestión de Estado

- **useState**: Para manejar la lista de cartas y el estado del formulario
- **useMemo**: Para calcular estadísticas de forma eficiente
- **Inmutabilidad**: Todas las actualizaciones de estado son inmutables

### 2. Estadísticas en Tiempo Real

```tsx
const stats: Stats = useMemo(() => {
    const totalCount = cards.length;
    const markedCount = cards.filter(card => card.marked).length;
    const markedTotalPrice = cards
        .filter(card => card.marked)
        .reduce((sum, card) => sum + card.price, 0);
    return { totalCount, markedCount, markedTotalPrice: markedTotalPrice.toFixed(2) };
}, [cards]);
```

**Estadísticas mostradas:**
- Total de cartas en la lista
- Número de cartas obtenidas (marcadas)
- Valor total de las cartas obtenidas

### 3. Operaciones CRUD

#### Create (Añadir)
```tsx
const handleAddCard = () => {
    const newCard: PokemonCard = {
        id: uuid.v4() as string,
        name: cardName.trim(),
        price: price,
        category: cardCategory,
        marked: false,
    };
    setCards([newCard, ...cards]);
};
```

#### Read (Leer)
```tsx
<FlatList
    data={cards}
    renderItem={({ item }) => <CardItem item={item} ... />}
    keyExtractor={item => item.id}
/>
```

#### Update (Actualizar)
```tsx
const handleToggleMark = (id: string) => {
    setCards(currentCards =>
        currentCards.map(card =>
            card.id === id ? { ...card, marked: !card.marked } : card
        )
    );
};
```

#### Delete (Eliminar)
```tsx
const handleDeleteCard = (id: string) => {
    setCards(currentCards =>
        currentCards.filter(card => card.id !== id)
    );
};
```



### 5. Selector de Categorías

```tsx
<View style={styles.categorySelector}>
    {Object.values(CATEGORIES).map(category => (
        <Pressable
            key={category}
            style={[
                styles.categoryChip,
                cardCategory === category && { backgroundColor: theme.primary }
            ]}
            onPress={() => setCardCategory(category)}
        >
            {categoryIcons[category]}
            <Text>{category}</Text>
        </Pressable>
    ))}
</View>
```


### 7. FAB (Floating Action Button)

```tsx
<TouchableOpacity
    style={[styles.fab, { backgroundColor: theme.primary }]}
    onPress={() => setModalVisible(true)}
>
    <Text style={styles.fabText}>+</Text>
</TouchableOpacity>
```


### 8. Lista Vacía

```tsx
ListEmptyComponent={
    <View style={styles.emptyListContainer}>
        <Text>No tienes cartas.</Text>
        <Text>¡Pulsa "+" para añadir!</Text>
    </View>
}
```

Muestra un mensaje cuando no hay cartas.


## 🔗 Navegación

[← Enunciado 4](./enunciado-4.md) | [Volver al README principal](../README.md)
