import { View, Image, Text, SafeAreaView, ScrollView, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'
import COLORS from '../constants/colors'
import { Ionicons } from '@expo/vector-icons'
import AsyncStorage from '@react-native-async-storage/async-storage'
import Header from '../components/Header'
import axios from 'axios'
import api from '../constants/ngrok'



const Eleve = ({ navigation }) => {
    useEffect(() => {
        const fetchData = async () => {

            AsyncStorage.getItem('parent')
                .then(userDataJson => {
                    const userData = JSON.parse(userDataJson);
                    setParent(userData);
                })
                .catch(error => {
                    console.error('Error retrieving user data:', error);
                });

        }
        fetchData(); // Call the asynchronous function
    }, []);
    const [parent, setParent] = useState();
    const [response, setResponse] = useState([]);
    const [error, setError] = useState();
    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = await AsyncStorage.getItem('token');
                console.log('Token:', token);

                axios.get(`${api}/api/parent/enfants/${parent?.id}`, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Accept': 'application/json'
                    }
                })
                    .then((res) => {
                        setResponse(res.data.data);


                    })
                    .catch((err) => {
                        console.error(`Error: ${err}`);
                        setError(err);

                    });
            } catch (error) {
                console.error('Error retrieving token:', error);
            }
        };

        fetchData(); // Call the asynchronous function
    }, []);
    console.info(response.length);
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
                >
                </Header>

            </View>
            <ScrollView>
                {response.map((eleve, index) =>
                    <View style={{ borderBottomWidth: 1, height: '100%' }}>
                        <View style={{ alignSelf: "center" }}>
                            <View style={styles.profileImage}>
                                <Image source={{
                                    uri: `${api}/images/${eleve?.image}`,
                                }} style={styles.image} resizeMode='center' />
                            </View>
                            <View style={styles.active}></View>
                        </View>
                        <View style={styles.infoContainer}>
                            <Text style={[styles.text, { fontWeight: "200", fontSize: 36 }]}>{eleve?.fullname} </Text>
                            <Text style={[styles.text, { color: "#AEB5BC", fontSize: 14 }]}> Eleve</Text>
                        </View>
                        <View style={styles.statsContainer}>
                            <View style={styles.statBox}>
                                <Text style={[styles.text, { fontSize: 24 }]}>{eleve?.classes?.nom_de_class}</Text>
                                <Text style={[styles.text, styles.subText]}>Nom de Class</Text>
                            </View>
                            <View style={[styles.statBox, { borderColor: '#DFD8C8', borderLeftWidth: 1, borderRightWidth: 1 }]}>
                                <Text style={[styles.text, { fontSize: 24 }]}>{eleve?.gender}</Text>
                                <Text style={[styles.text, styles.subText]}>GENRE</Text>
                            </View>
                        </View>
                        {/* <View style={{ alignSelf: "center" }}>
                            <View style={{
                                alignItems: 'center'
                            }}>
                                <Image source={
                                    { uri: `${api}/images/${eleve?.classes?.emploi_de_temps}` }
                                } style={styles.image} resizeMode='center' />
                            </View>
                        </View> */}

                    </View>
                )}
            </ScrollView>

        </SafeAreaView >
    )
}
const styles = StyleSheet.create({
    profileImage: {
        width: 200,
        height: 200,
        borderRadius: 100,
        overflow: 'hidden'
    },
    text: {
        fontWeight: '700',
        color: '#52575D',
    },
    subText: {
        fontSize: 12,
        color: '#AEB5BC',
        textTransform: "uppercase",
        fontWeight: 500
    },
    image: {
        flex: 1,

    },
    active: {
        backgroundColor: "#34FFB9",
        position: "absolute",
        bottom: 28,
        left: 10,
        padding: 4,
        height: 20,
        width: 20,
        borderRadius: 50
    },
    infoContainer: {
        alignSelf: 'center',
        alignItems: 'center',
        marginTop: 16
    },
    statsContainer: {
        flexDirection: "row",
        alignSelf: 'center',
        marginTop: 32,
        marginBottom: 32,
    },
    statBox: {
        alignItems: 'center',
        flex: 1
    }

})
export default Eleve