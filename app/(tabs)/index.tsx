import React from 'react';
import { StyleSheet, Text, View, ImageBackground } from 'react-native';

export default function HomeScreen() {
    return (
            <View style={styles.container}>
                <Text style={styles.text}>Home Page</Text>
            </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
    },
    text: {
        color: '#000',
        fontSize: 24,
        fontWeight: 'bold',
    },
});
