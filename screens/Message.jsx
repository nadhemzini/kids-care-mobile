import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, TextInput, FlatList } from 'react-native';
import Pusher from 'pusher-js/react-native';
import NetInfo from '@react-native-community/netinfo';
import api from '../constants/ngrok';
import Header from '../components/Header';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Enable pusher logging - don't include this in production
Pusher.logToConsole = true;

let pusher = new Pusher('7fac0a92c0df57946b2e', {
    cluster: 'mt1',
});

let channel = pusher.subscribe('chat');

export default function Message({ navigation }) {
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

    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');

    useEffect(() => {
        channel.bind('message', function (data) {
            setMessages(prevMessages => [...prevMessages, data]);
        });
        return () => {
            channel.unbind_all();
            channel.unsubscribe();
        };
    }, []);
    const sendMessage = async () => {
        await fetch(`${api}/api/messages`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                username: parent?.fullname,
                message: input,  // assuming 'input' is your message state variable in React Native
                type: 'sent',
            })
        })

        setInput('');  // assuming 'setInput' is your setter function for the message state variable in React Native
    }

    return (
        <View style={styles.container}>
            <Header
                name={'Messages'}
                backgroundColor={'#a03dcd'}
                iconName={'reorder-three'}
                handelIcon={() => {
                    navigation.openDrawer();
                }}
            />

            <FlatList
                data={messages}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    //  
                    <View style={[styles.item, item.type === 'sent' ? styles.itemOut : styles.itemIn]}>
                        <Text style={styles.messageText}>{item.message}</Text>
                    </View>
                )}
                contentContainerStyle={styles.chatContainer}
            />

            <View style={styles.footer}>
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.inputs}
                        placeholder="Taper votre message..."
                        underlineColorAndroid="transparent"
                        value={input}
                        onChangeText={text => setInput(text)}
                    />
                </View>
                <TouchableOpacity onPress={sendMessage} style={styles.btnSend}>
                    <Image
                        source={{ uri: 'https://img.icons8.com/small/75/ffffff/filled-sent.png' }}
                        style={styles.iconSend}
                    />
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#d3d3d3',
    },
    chatContainer: {
        flexGrow: 1,
        padding: 10,
    },
    footer: {
        flexDirection: 'row',
        height: 60,
        backgroundColor: '#d3d3d3',
        paddingHorizontal: 10,
        padding: 5,
    },
    btnSend: {
        backgroundColor: '#0084ff',
        width: 40,
        height: 40,
        borderRadius: 360,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconSend: {
        width: 25,
        height: 25,
        alignSelf: 'center',
    },
    inputContainer: {
        borderBottomColor: '#F5FCFF',
        backgroundColor: '#fff',
        borderRadius: 30,
        borderBottomWidth: 1,
        height: 40,
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        marginRight: 10,
    },
    inputs: {
        height: 40,
        marginLeft: 16,
        borderBottomColor: '#FFFFFF',
        flex: 1,
    },
    item: {
        marginVertical: 2,
        flexDirection: 'row',
        borderRadius: 15,
        padding: 10,
    },
    itemIn: {
        alignSelf: 'flex-start',
        backgroundColor: '#ee87fA',
    },
    itemOut: {
        alignSelf: 'flex-end',
        backgroundColor: '#0084ff',
    },
    messageText: {
        fontSize: 16,
        color: '#fff', // Text color for sent messages
    },
});