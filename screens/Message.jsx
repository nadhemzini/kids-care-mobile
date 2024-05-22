import React, { useEffect, useState } from 'react';
import { View, Text, Image, TextInput, StyleSheet, FlatList } from 'react-native';
import Header from '../components/Header';
import { TouchableOpacity } from 'react-native-gesture-handler';
import {
    Pusher,
    PusherMember,
    PusherChannel,
    PusherEvent,
} from '@pusher/pusher-websocket-react-native';

const messages = [
    { id: '1', text: 'Hello there!', type: 'received' },
    { id: '2', text: 'Hi! How are you?', type: 'sent' },
    // Add more messages here...
];

export default function Message({ navigation }) {




    const [messages, setMessages] = useState([]);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const pusher = Pusher.getInstance();

        pusher.init({
            apiKey: "7fac0a92c0df57946b2e",
            cluster: "mt1",
        }).then(() => {
            return pusher.connect();
        }).then(() => {
            return pusher.subscribe({
                channelName: "chat",
                onEvent: (event) => {
                    console.log(`Event received: ${event}`);
                    setMessages(prevMessages => [...prevMessages, event.data]);
                }
            });
        });

        return () => {
            pusher.unsubscribe({ channelName: "chat" });
            pusher.disconnect();
        };
    }, []);

    const sendMessage = async () => {
        if (message.trim() === '') return;

        try {
            const response = await fetch('http://127.0.0.1:8000/api/messages', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ message }),
            });

            if (response.ok) {
                setMessage('');
            } else {
                console.error('Failed to send message');
            }
        } catch (error) {
            console.error('Error sending message:', error);
        }
    };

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
                    <View style={[styles.item, item.type === 'sent' ? styles.itemOut : styles.itemIn]}>
                        <Text style={styles.messageText}>{item.text}</Text>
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
                    />
                    <FlatList
                        data={messages}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={({ item }) => (
                            <Text style={{ padding: 8, borderBottomWidth: 1, borderBottomColor: '#ccc' }}>
                                {item}
                            </Text>
                        )}
                    />
                </View>
                <TouchableOpacity style={styles.btnSend}>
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
        backgroundColor: '#e12f84',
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
