/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import React from 'react';
import { StyleSheet } from 'react-native';
import { WebView } from "react-native-webview";


export default function Map() {
    const mapEmbedUrl ='https://www.google.com/maps/place/Musée+National+de+la+République+Démocratique+du+Congo/@-4.3352565,15.2984126,17z ';

    return (
        <WebView
            source={{ uri: mapEmbedUrl }}
            style={styles.webview}
            javaScriptEnabled
            domStorageEnabled
        />
    );
}

const styles = StyleSheet.create({
    webview: {
        width: '100%',
        height: 300,
        marginTop: 16,
    },
});