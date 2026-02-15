import { View, Text, TouchableWithoutFeedback, Keyboard, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import COLORS from '../constants/colors';
import Card from '../components/Card';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { Ionicons } from '@expo/vector-icons';
import { ScrollView } from 'react-native-gesture-handler';
import Header from '../components/Header';
import api from '../constants/ngrok';

const Home = ({ navigation }) => {
    const [loading, setLoading] = useState(true);
    const [response, setResponse] = useState([]);
    const [error, setError] = useState();
    const [token, setToken] = useState();


    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = await AsyncStorage.getItem('token');
                console.log('Token:', token);
                setToken(token);

                axios.get(`${api}/api/parent/posts`, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Accept': 'application/json'
                    }
                })
                    .then((res) => {
                        setResponse(res.data.data);
                        setLoading(false);
                    })
                    .catch((err) => {
                        console.error(`Error: ${err}`);
                        setError(err);
                        setLoading(false);
                    });
            } catch (error) {
                console.error('Error retrieving token:', error);
            }
        };

        fetchData(); // Call the asynchronous function
    }, []);
    console.log(response);
    const getContent = () => {
        if (loading) {

            return <ActivityIndicator size="large" />;
        }
        if (error) {
            return <Text> {error}</Text>
        }
    }
    console.log(response);

    return (

        <View style={{ flex: 1, backgroundColor: '#d3d3d3' }}>
            <View>
                <Header

                    name='Home'
                    backgroundColor={'#696cff'}
                    iconName={'reorder-three'}
                    handelIcon={() => {
                        navigation.openDrawer();
                    }}
                >
                </Header>
            </View>


            <ScrollView style={{ flex: 1, width: '100%' }}>
                {response.map((posts, index) =>
                    <Card Key={index} Image={posts.image} title={posts.title} description={posts.description} />
                )}
            </ScrollView>

        </View >

    )
}

export default Home