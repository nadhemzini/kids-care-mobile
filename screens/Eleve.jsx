import React, { useEffect, useState } from 'react';
import { View, Image, Text, SafeAreaView, FlatList, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import COLORS from '../constants/colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Header from '../components/Header';
import axios from 'axios';
import api from '../constants/ngrok';

const Eleve = ({ navigation }) => {
    const [parent, setParent] = useState();
    const [response, setResponse] = useState([]);
    const [error, setError] = useState();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const parentDataJson = await AsyncStorage.getItem('parent');
                const parentData = JSON.parse(parentDataJson);
                setParent(parentData);
            } catch (error) {
                console.error('Error retrieving user data:', error);
            }
        };
        fetchData();
    }, []);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = await AsyncStorage.getItem('token');
                console.log('Token:', token);

                if (parent?.id) {
                    const res = await axios.get(`${api}/api/parent/enfants/${parent.id}`, {
                        headers: {
                            Authorization: `Bearer ${token}`,
                            Accept: 'application/json',
                        },
                    });
                    console.log('API Response:', res.data);
                    setResponse(res.data.data);
                } else {
                    console.log('Parent ID is not defined');
                }
            } catch (err) {
                console.error(`Error: ${err}`);
                setError(err);
            }
        };

        fetchData();
    }, [parent?.id]);

    console.info(response);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.white }}>
            <View>
                <Header
                    name='Eleve'
                    backgroundColor={'#696cff'}
                    iconName={'reorder-three'}
                    handelIcon={() => {
                        navigation.openDrawer();
                    }}
                />
            </View>

            <FlatList
                data={response}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={{ borderBottomWidth: 1 }}>
                        <View style={{ alignSelf: 'center' }}>
                            <View style={styles.profileImage}>
                                <Image
                                    source={{ uri: `${api}/images/${item?.image}` }}
                                    style={styles.image}
                                    resizeMode='center'
                                />
                            </View>
                            <View style={styles.active}></View>
                        </View>
                        <View style={styles.infoContainer}>
                            <Text style={[styles.text, { fontWeight: '200', fontSize: 36 }]}>{item?.fullname}</Text>
                            <Text style={[styles.text, { color: '#AEB5BC', fontSize: 14 }]}> Eleve</Text>
                        </View>
                        <View style={styles.statsContainer}>
                            <View style={styles.statBox}>
                                <Text style={[styles.text, { fontSize: 24 }]}>{item?.classes?.nom_de_class}</Text>
                                <Text style={[styles.text, styles.subText]}>Nom de Class</Text>
                            </View>
                            <View style={[styles.statBox, { borderColor: '#DFD8C8', borderLeftWidth: 1, borderRightWidth: 1 }]}>
                                <Text style={[styles.text, { fontSize: 24 }]}>{item?.gender}</Text>
                                <Text style={[styles.text, styles.subText]}>GENRE</Text>
                            </View>
                        </View>
                        <TouchableOpacity
                            style={styles.pdfcontain}
                            onPress={() => navigation.navigate('PdfViewerScreen', { pdfId: item.classes.id })}
                        >
                            <Text style={styles.pdfText}>Emploi de temps</Text>
                        </TouchableOpacity>
                    </View>
                )}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    profileImage: {
        width: 200,
        height: 200,
        borderRadius: 100,
        overflow: 'hidden',
    },
    text: {
        fontWeight: '700',
        color: '#52575D',
    },
    subText: {
        fontSize: 12,
        color: '#AEB5BC',
        textTransform: 'uppercase',
        fontWeight: '500',
    },
    image: {
        flex: 1,
    },
    active: {
        backgroundColor: '#34FFB9',
        position: 'absolute',
        bottom: 28,
        left: 10,
        padding: 4,
        height: 20,
        width: 20,
        borderRadius: 50,
    },
    infoContainer: {
        alignSelf: 'center',
        alignItems: 'center',
        marginTop: 16,
    },
    statsContainer: {
        flexDirection: 'row',
        alignSelf: 'center',
        marginTop: 32,
        marginBottom: 32,
    },
    statBox: {
        alignItems: 'center',
        flex: 1,
    },
    pdfcontain: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 25,
    },
    pdfText: {
        fontSize: 18,
        color: '#696cff',
        textDecorationLine: 'underline',
    },
});

export default Eleve;
