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
    const [cards, setCards] = useState<PokemonCard[]>([]);
    const [modalVisible, setModalVisible] = useState<boolean>(false);
    const [cardName, setCardName] = useState<string>('');
    const [cardPrice, setCardPrice] = useState<string>('');
    const [cardCategory, setCardCategory] = useState<string | null>(null);
    const [errorMessage, setErrorMessage] = useState<string>('');

    const stats: Stats = useMemo(() => {
        const totalCount = cards.length;
        const markedCount = cards.filter(card => card.marked).length;
        const markedTotalPrice = cards
            .filter(card => card.marked)
            .reduce((sum, card) => sum + card.price, 0);
        return { totalCount, markedCount, markedTotalPrice: markedTotalPrice.toFixed(2) };
    }, [cards]);

    const handleAddCard = () => {
        Keyboard.dismiss();
        if (!cardName.trim() || !cardPrice.trim() || !cardCategory) {
            setErrorMessage('Por favor, rellena todos los campos.');
            return;
        }
        const price = parseFloat(cardPrice);
        if (isNaN(price) || price < 0) {
            setErrorMessage('Por favor, introduce un precio válido.');
            return;
        }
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

    const handleToggleMark = (id: string) => {
        setCards(currentCards =>
            currentCards.map(card =>
                card.id === id ? { ...card, marked: !card.marked } : card
            )
        );
    };

    const handleDeleteCard = (id: string) => {
        setCards(currentCards =>
            currentCards.filter(card => card.id !== id)
        );
    };

    const handleClearAll = () => setCards([]);

    const resetFormAndCloseModal = () => {
        Keyboard.dismiss();
        setCardName('');
        setCardPrice('');
        setCardCategory(null);
        setErrorMessage('');
        setModalVisible(false);
    };

    const renderCardItem = ({ item }: { item: PokemonCard }) => (
        <CardItem item={item} onToggleMark={handleToggleMark} onDelete={handleDeleteCard} />
    );

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <ThemeToggleButton />
            <View style={[styles.header, { backgroundColor: theme.card }]}>
                <Text style={[styles.title, { color: theme.text }]}>Mi lista Pokémon</Text>
                <View style={styles.statsContainer}>
                    <Text style={[styles.statText, { color: theme.text }]}>Total: {stats.totalCount}</Text>
                    <Text style={[styles.statText, { color: theme.text }]}>Obtenidas: {stats.markedCount}</Text>
                    <Text style={[styles.statText, { color: theme.text }]}>Valor: {stats.markedTotalPrice} €</Text>
                </View>
            </View>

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

            <FlatList
                data={cards}
                renderItem={renderCardItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={
                    <View style={styles.emptyListContainer}>
                        <Text style={[styles.emptyListText, { color: theme.text }]}>No tienes cartas.</Text>
                        <Text style={[styles.emptyListText, { color: theme.text }]}>¡Pulsa "+" para añadir!</Text>
                    </View>
                }
            />

            <TouchableOpacity
                style={[styles.fab, { backgroundColor: theme.primary }]}
                onPress={() => setModalVisible(true)}
            >
                <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>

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
                            <Text style={[styles.modalTitle, { color: theme.text }]}>Añadir Nueva Carta</Text>

                            <TextInput
                                style={[styles.input, { color: theme.text, backgroundColor: theme.background, borderColor: theme.secondary }]}
                                placeholder="Nombre (Ej: Charizard VMAX)"
                                placeholderTextColor="#999"
                                value={cardName}
                                onChangeText={setCardName}
                            />
                            <TextInput
                                style={[styles.input, { color: theme.text, backgroundColor: theme.background, borderColor: theme.secondary }]}
                                placeholder="Precio (Ej: 120.50)"
                                placeholderTextColor="#999"
                                value={cardPrice}
                                onChangeText={setCardPrice}
                                keyboardType="numeric"
                            />

                            <Text style={[styles.categoryLabel, { color: theme.text }]}>Categoría:</Text>
                            <View style={styles.categorySelector}>
                                {Object.values(CATEGORIES).map(category => (
                                    <Pressable
                                        key={category}
                                        style={[
                                            styles.categoryChip,
                                            { backgroundColor: theme.background, borderColor: theme.secondary },
                                            cardCategory === category ? { backgroundColor: theme.primary } : {}
                                        ]}
                                        onPress={() => setCardCategory(category)}
                                    >
                                        {categoryIcons[category]}
                                        <Text
                                            style={[
                                                styles.categoryChipText,
                                                { color: theme.text },
                                                cardCategory === category ? { color: '#FFF', fontWeight: 'bold' } : {}
                                            ]}
                                        >
                                            {category}
                                        </Text>
                                    </Pressable>
                                ))}
                            </View>

                            {errorMessage ? (
                                <Text style={styles.errorMessage}>{errorMessage}</Text>
                            ) : null}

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

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { padding: 20, alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#333' },
    title: { fontSize: 24, fontWeight: 'bold' },
    statsContainer: { flexDirection: 'row', justifyContent: 'space-around', width: '100%', marginTop: 16 },
    statText: { fontSize: 16 },
    clearAllButton: { backgroundColor: '#FF6347', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8, margin: 16, alignItems: 'center' },
    clearAllButtonDisabled: { backgroundColor: '#d1d1d1', opacity: 0.7 },
    clearAllButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
    listContent: { paddingHorizontal: 16, paddingBottom: 100 },
    emptyListContainer: { marginTop: 60, alignItems: 'center' },
    emptyListText: { fontSize: 18, textAlign: 'center' },
    fab: { position: 'absolute', bottom: 30, right: 30, width: 60, height: 60, borderRadius: 30, alignItems: 'center', justifyContent: 'center', elevation: 8 },
    fabText: { fontSize: 30, color: '#FFFFFF', lineHeight: 30, paddingBottom: 2 },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.5)', justifyContent: 'center', alignItems: 'center' },
    modalBackdrop: { ...StyleSheet.absoluteFillObject },
    modalContent: { width: '90%', maxHeight: '80%', borderRadius: 16, paddingHorizontal: 24, paddingTop: 24, paddingBottom: 16, elevation: 10 },
    modalScrollView: { paddingBottom: 16 },
    modalTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
    input: { borderWidth: 1, borderRadius: 8, paddingVertical: 12, paddingHorizontal: 16, fontSize: 16, marginBottom: 16 },
    categoryLabel: { fontSize: 16, marginBottom: 10 },
    categorySelector: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', marginBottom: 16 },
    categoryChip: { flexDirection: 'row', alignItems: 'center', borderRadius: 20, paddingVertical: 8, paddingHorizontal: 12, margin: 4, borderWidth: 1 },
    categoryChipText: { fontSize: 14, marginLeft: 6 },
    errorMessage: { color: '#FF6347', fontSize: 14, textAlign: 'center', marginBottom: 16 },
    modalButtons: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
    modalButton: { flex: 1, paddingVertical: 14, borderRadius: 8, alignItems: 'center', marginHorizontal: 6 },
    modalButtonCancel: { backgroundColor: '#999' },
    modalButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
