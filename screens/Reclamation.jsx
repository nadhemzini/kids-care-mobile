import { View, Alert, Modal, FlatList, Pressable, Text, TouchableOpacity, TouchableWithoutFeedback, Keyboard, StyleSheet, Image } from 'react-native';
import React, { useEffect, useState } from 'react'
import { IconButton } from "react-native-paper";
import COLORS from '../constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { TextInput } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import Header from '../components/Header';
import ReclamationResponse from './ReclamationResponse';
import api from '../constants/ngrok';

const DismissKeyboard = ({ children }) => (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        {children}
    </TouchableWithoutFeedback>
)

const Reclamation = ({ navigation }) => {
    const [myId, setMyId] = useState();
    const handleDelete = async (id) => {
        try {
            const token = await AsyncStorage.getItem('token');
            const headers = {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json', // Assuming you're sending JSON data
            };
            await axios.delete(`${api}/api/parent/removereclamation/${id}`, {
                headers: headers
            });
            console.log("Delete Success");
            const newUser = response.filter(item => item.id !== id); //lhna lazmek ta3ml filter bech tableau mta3k ytbadel 5ater how ynajem ytfasa5 ama y93ed fi table haka 3leh lazmik ta3ml new array bech tfalter faha l id haka bil item.id!=id
            setResponse(newUser);
        } catch (err) {
            console.log(err);
        }


    };
    const [modalVisible, setModalVisible] = useState(false);

    const [Claim, setClaim] = useState();
    const [visible, setVisible] = useState(false);
    const [refreshing, setRereshing] = useState(false);

    const showModal = () => setVisible(true);
    const hideModal = () => setVisible(false);
    const [response, setResponse] = useState([]);

    const [error, setError] = useState();
    const [parent, setParent] = useState();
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

    const getClaims = async () => {
        try {
            const token = await AsyncStorage.getItem('token');

            axios.get(`${api}/api/parent/reclamations/${parent?.id}`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json'
                }
            })
                .then((res) => {
                    setResponse(res.data.data);
                    setRereshing(false);
                })
                .catch((err) => {
                    console.error(`Error: ${err}`);
                    setError(err);
                    setRereshing(false);
                });
        } catch (error) {
            console.error('Error retrieving token:', error);
        }
    };
    const handleRefresh = () => {
        setRereshing(true);
        getClaims();
    }

    useEffect(() => {
        getClaims();
    }, [response?.length, parent?.id]);

    return (
        <DismissKeyboard>
            <View style={{ flex: 1, backgroundColor: '#d3d3d3' }}>
                <View>
                    <Header
                        name='Réclamations'
                        backgroundColor={'#696cff'}
                        iconName={'reorder-three'}
                        handelIcon={() => {
                            navigation.openDrawer();
                        }}
                    >
                    </Header>
                </View>

                <FlatList
                    data={response}
                    keyExtractor={(item, index) => {
                        return item.id;
                    }}
                    contentContainerStyle={{
                        padding: 10,
                    }}
                    refreshing={refreshing}
                    onRefresh={handleRefresh}
                    renderItem={myClaim => {

                        return (
                            <View>
                                <TouchableOpacity

                                    onLongPress={() => { setMyId(myClaim?.item.id), setModalVisible(true) }}


                                    onPress={() => {
                                        setClaim(myClaim);
                                        showModal();
                                    }}>
                                    <View
                                        style={{
                                            flexDirection: 'row',
                                            padding: 7,
                                            backgroundColor: '#fff',
                                            marginBottom: 10,
                                            borderRadius: 15,
                                            elevation: 3,
                                        }}>
                                        <Image
                                            source={require('../assets/image.png')}
                                            style={styles.iconEvent}
                                        ></Image>
                                        <View >
                                            <Text style={styles.labelEvent}>Titre de Réclamation</Text>
                                            <Text style={styles.nameEvent}>{myClaim?.item?.title}</Text>
                                        </View>
                                    </View>
                                </TouchableOpacity>
                            </View>
                        );
                    }}
                />
                <ReclamationResponse onDismiss={hideModal} visible={visible} myClaim={Claim} />
                <TouchableOpacity
                    onPress={() => {
                        navigation.navigate('Claim');
                    }}
                    style={{
                        borderWidth: 1,
                        borderColor: COLORS.black,
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 70,
                        position: 'absolute',
                        bottom: 10,
                        right: 10,
                        height: 70,
                        backgroundColor: COLORS.black,
                        borderRadius: 100,
                        marginBottom: 30,
                        marginRight: 20,
                    }}>
                    <Ionicons name="add-outline" size={30} color="#fff" />
                </TouchableOpacity>
                <View style={styles.centeredView}>
                    <Modal
                        animationType="slide"
                        transparent={true}
                        visible={modalVisible}
                        onRequestClose={() => {
                            Alert.alert('Modal has been closed.');
                            setModalVisible(!modalVisible);
                        }}>
                        <View style={styles.centeredView}>
                            <View style={styles.modalView}>
                                <Text style={styles.modalText}>Voulez-vous de supprimer cette Reclamation ?</Text>
                                <View style={{ flexDirection: 'row' }}>

                                    <Pressable
                                        style={[styles.button, styles.buttonClose]}
                                        onPress={() => setModalVisible(!modalVisible)}>
                                        <Text style={styles.textStyle}>Quit</Text>
                                    </Pressable>
                                    <Pressable
                                        style={[styles.button, styles.buttonClose, { backgroundColor: 'red' }]}
                                        onPress={() => { setModalVisible(!modalVisible), handleDelete(myId) }}>
                                        <Text style={styles.textStyle}>OUI</Text>
                                    </Pressable>
                                </View>
                            </View>
                        </View>
                    </Modal>

                </View>
            </View>
        </DismissKeyboard>

    )
}
const styles = StyleSheet.create({
    centeredView: {
        height: 200,
        flex: 2,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 22,
    },
    modalView: {
        margin: 20,
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 35,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    button: {
        borderRadius: 20,
        padding: 10,
        elevation: 2,
    },
    buttonOpen: {
        backgroundColor: '#F194FF',
    },
    buttonClose: {
        backgroundColor: '#2196F3',
        borderRadius: 20,
        width: "50%",
        marginLeft: 10
    },
    textStyle: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
    },
    modalText: {
        marginBottom: 15,
        textAlign: 'center',
    },
    flatListItem: {
        // flexDirection: 'row',
        padding: 7,
        backgroundColor: '#fff',
        marginBottom: 10,
        borderRadius: 15,
        elevation: 3,
    },
    iconEvent: {
        width: 60,
        height: 60,
        marginTop: 0,
        marginRight: 5,
        borderRadius: 30,
    },
    labelEvent: {
        fontSize: 25,
        marginLeft: 10,
        color: '#000',
        fontWeight: '200'
    },
    nameEvent: {
        // marginTop:7,
        fontSize: 22,
        marginLeft: 20,
        color: '#000',
        fontWeight: '200'
    },
    addClaimButton: {
        borderWidth: 1,
        borderColor: '#0a5fb6',
        alignItems: 'center',
        justifyContent: 'center',
        width: 70,
        position: 'absolute',
        bottom: 10,
        right: 10,
        height: 70,
        backgroundColor: '#0a5fb6',
        borderRadius: 100,
        marginBottom: 30,
        marginRight: 20,
    },
    button: {
        marginTop: 15,
        height: 50,
        justifyContent: "center",

        backgroundColor: "#fff",
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 2.84,
        elevation: 3,

    },
    textBtnStyle: {
        color: "#000",
        textAlign: "center",
        fontSize: 20,
        //   fontWeight: 'bold',

    }
});
export default Reclamation