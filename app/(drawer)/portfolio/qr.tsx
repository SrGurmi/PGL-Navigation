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
