import { View, Text, TouchableWithoutFeedback, Keyboard, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Picker } from '@react-native-picker/picker'

import Card from '../components/Card';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { ScrollView } from 'react-native-gesture-handler';
import Header from '../components/Header';
import api from '../constants/ngrok';

const Homeworks = ({ navigation }) => {














    // HANA NJARBOU
    const [loading, setLoading] = useState(true);
    const [response, setResponse] = useState([]);
    const [eleve, setEleve] = useState([]);
    const [error, setError] = useState();
    const [token, setToken] = useState();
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
    useEffect(() => {
        const fetchData = async () => {
            try {
                const userDataJson = await AsyncStorage.getItem('parent');
                const userData = JSON.parse(userDataJson);
                setParent(userData);

                const token = await AsyncStorage.getItem('token');
                setToken(token);

                const res = await axios.get(`${api}/api/parent/enfants/${userData.id}`, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Accept': 'application/json'
                    }
                });

                setEleve(res.data.data);
            } catch (error) {
                console.error('Error:', error);
                setError(error);
            }
        };

        fetchData();
    }, []);
    console.log(eleve[0]?.classes?.id);
    const [selectedValue, setSelectedValue] = useState(eleve[0]?.classes?.id);
    console.log(selectedValue);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = await AsyncStorage.getItem('token');


                axios.get(`${api}/api/parent/homeworkbyclass/${selectedValue}`, {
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
                        console.log(`Error: ${err}`);
                        setError(err);
                        setLoading(false);
                    });
            } catch (error) {
                console.error('Error retrieving token:', error);
            }
        };

        fetchData(); // Call the asynchronous function
    }, [selectedValue]);
    console.info(response)
    return (
        <View style={{ flex: 1, backgroundColor: '#d3d3d3' }}>
            <View>
                <Header
                    name='Homeworks'
                    backgroundColor={'#696cff'}
                    iconName={'reorder-three'}
                    handelIcon={() => {
                        navigation.openDrawer();
                    }}
                >
                </Header>
            </View>

            <View>
                <Text style={{ textAlign: "center", }}>Selecter la class</Text>
                <Picker
                    selectedValue={selectedValue}
                    style={{ height: 50, width: '100%' }}
                    onValueChange={(itemValue, itemIndex) => setSelectedValue(itemValue)}
                >
                    {eleve.map((option, index) => (
                        <Picker.Item key={index} label={option?.classes?.nom_de_class} value={option?.classes?.id} />
                    ))}
                </Picker>

            </View>
            <ScrollView style={{ flex: 1, width: '100%' }}>

                {response.length === 0 ? (
                    <Text style={{
                        fontSize: 18,
                        color: 'red',
                        textAlign: 'center',
                        marginTop: 20,
                    }}>Il n'y a pas de devoirs</Text>
                ) : (
                    response.map((posts, index) => (
                        <Card
                            key={index}
                            Image={posts.image}
                            title={posts.title}
                            description={posts.description}
                        />
                    ))
                )}
            </ScrollView>
        </View>
    )
}

export default Homeworks