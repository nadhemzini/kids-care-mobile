import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Dimensions, ActivityIndicator, Text } from 'react-native';
import { WebView } from 'react-native-webview';
import axios from 'axios';
import api from '../constants/ngrok';
import AsyncStorage from '@react-native-async-storage/async-storage';

const PdfViewerScreen = ({ route }) => {
    const { pdfId } = route.params;
    console.info('PDF ID:', pdfId);
    const [pdfUrl, setPdfUrl] = useState(null);
    console.info('PDF URL:', pdfUrl);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPdfUrl = async () => {
            try {
                const token = await AsyncStorage.getItem('token');
                const response = await axios.get(`${api}/api/parent/classes/${pdfId}`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                setPdfUrl(`${api}/images/${response.data.data.emploi_de_temps}`);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching PDF URL:', error);
                setLoading(false);
            }
        };

        fetchPdfUrl();
    }, [pdfId]);

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#0000ff" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {pdfUrl ? (
                <WebView
                    style={styles.webview}
                    source={{ uri: pdfUrl }}
                />
            ) : (
                <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>Failed to load PDF.</Text>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    webview: {
        width: Dimensions.get('window').width,
        height: Dimensions.get('window').height,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    errorText: {
        color: 'red',
    },
});

export default PdfViewerScreen;
