import React from 'react';
import { Image, StyleSheet } from 'react-native';
import { CATEGORIES } from './categories';


const iconPaths = {
    [CATEGORIES.FIRE]: require('../assets/icons/Fire-attack.png'),
    [CATEGORIES.WATER]: require('../assets/icons/Water-attack.png'),
    [CATEGORIES.GRASS]: require('../assets/icons/Grass-attack.png'),
    [CATEGORIES.ELECTRIC]: require('../assets/icons/Lightning-attack.png'),
    [CATEGORIES.PSYCHIC]: require('../assets/icons/Psychic-attack.png'),
    [CATEGORIES.FAIRY]: require('../assets/icons/Fairy-attack.png'),
    [CATEGORIES.FIGHTING]: require('../assets/icons/Fighting-attack.png'),
    [CATEGORIES.NORMAL]: require('../assets/icons/Colorless-attack.png'),
    [CATEGORIES.DARKNESS]: require('../assets/icons/Darkness-attack.png'),
    [CATEGORIES.DRAGON]: require('../assets/icons/Dragon-attack.png'),
};

const styles = StyleSheet.create({
    icon: { width: 24, height: 24 },
});

export const categoryIcons: Record<string, React.ReactElement> = {
    [CATEGORIES.FIRE]: <Image source={iconPaths[CATEGORIES.FIRE]} style={styles.icon} />,
    [CATEGORIES.WATER]: <Image source={iconPaths[CATEGORIES.WATER]} style={styles.icon} />,
    [CATEGORIES.GRASS]: <Image source={iconPaths[CATEGORIES.GRASS]} style={styles.icon} />,
    [CATEGORIES.ELECTRIC]: <Image source={iconPaths[CATEGORIES.ELECTRIC]} style={styles.icon} />,
    [CATEGORIES.PSYCHIC]: <Image source={iconPaths[CATEGORIES.PSYCHIC]} style={styles.icon} />,
    [CATEGORIES.FAIRY]: <Image source={iconPaths[CATEGORIES.FAIRY]} style={styles.icon} />,
    [CATEGORIES.FIGHTING]: <Image source={iconPaths[CATEGORIES.FIGHTING]} style={styles.icon} />,
    [CATEGORIES.NORMAL]: <Image source={iconPaths[CATEGORIES.NORMAL]} style={styles.icon} />,
    [CATEGORIES.DARKNESS]: <Image source={iconPaths[CATEGORIES.DARKNESS]} style={styles.icon} />,
    [CATEGORIES.DRAGON]: <Image source={iconPaths[CATEGORIES.DRAGON]} style={styles.icon} />,
};
