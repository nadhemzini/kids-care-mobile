import { View, Image, Text, SafeAreaView, ScrollView, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'
import COLORS from '../constants/colors'
import { Ionicons } from '@expo/vector-icons'
import AsyncStorage from '@react-native-async-storage/async-storage'
import Header from '../components/Header'
import api from '../constants/ngrok'



const Profile = ({ navigation }) => {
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

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.white }}>
            <View>
                <Header
                    name='Profile'
                    backgroundColor={'#696cff'}
                    iconName={'reorder-three'}
                    handelIcon={() => {
                        navigation.openDrawer();
                    }}
                >
                </Header>
            </View>

            <ScrollView>
                <View style={{ alignSelf: "center" }}>
                    <View style={styles.profileImage}>
                        <Image source={{
                            uri: `${api}/images/${parent?.image}`,
                        }} style={styles.image} resizeMode='center' />
                    </View>
                    <View style={styles.active}></View>
                </View>
                <View style={styles.infoContainer}>
                    <Text style={[styles.text, { fontWeight: "200", fontSize: 36 }]}>{parent?.fullname} </Text>
                    <Text style={[styles.text, { color: "#AEB5BC", fontSize: 14 }]}> parent</Text>
                </View>
                <View style={styles.statsContainer}>
                    <View style={styles.statBox}>
                        <Text style={[styles.text, { fontSize: 24 }]}>{parent?.cin}</Text>
                        <Text style={[styles.text, styles.subText]}>CIN</Text>
                    </View>
                    <View style={[styles.statBox, { borderColor: '#DFD8C8', borderLeftWidth: 1, borderRightWidth: 1 }]}>
                        <Text style={[styles.text, { fontSize: 24 }]}>{parent?.ville}</Text>
                        <Text style={[styles.text, styles.subText]}>ville</Text>
                    </View>
                    <View style={styles.statBox}>
                        <Text style={[styles.text, { fontSize: 24 }]}>{parent?.gender}</Text>
                        <Text style={[styles.text, styles.subText]}>gender</Text>
                    </View>
                </View>
                <View style={styles.statsContainer}>
                    <View style={styles.statBox}>
                        <Text style={[styles.text, { fontSize: 24 }]}>{parent?.telephone}</Text>
                        <Text style={[styles.text, styles.subText]}>Telephone</Text>
                    </View>
                    <View style={[styles.statBox, { borderColor: '#DFD8C8', borderLeftWidth: 1, borderRightWidth: 1 }]}>
                        <Text style={[styles.text, { fontSize: 24 }]}>{parent?.codepostal}</Text>
                        <Text style={[styles.text, styles.subText]}>code postale</Text>
                    </View>

                </View>
                <View style={styles.infoContainer}>
                    <Text style={[styles.text, { fontWeight: "200", fontSize: 36 }]}> email</Text>
                    <Text style={[styles.text, { color: "#AEB5BC", fontSize: 14 }]}> {parent?.email}</Text>
                </View>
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
        width: undefined,
        height: undefined,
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
export default Profile