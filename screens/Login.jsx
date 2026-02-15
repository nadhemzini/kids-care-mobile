import React, { useState, useEffect, Children } from 'react'
import { Image, SafeAreaView, View, Text, Platform, Keyboard, TouchableWithoutFeedback, TextInput, Alert, TouchableOpacity } from 'react-native'
import COLORS from '../constants/colors';
import { Ionicons } from "@expo/vector-icons";
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../constants/ngrok';

const DismissKeyboard = ({ children }) => (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        {children}
    </TouchableWithoutFeedback>
)


function Login({ navigation }) {
    const [email, setEmail] = useState();
    const [password, setPassword] = useState();
    const [isPasswordShown, setIsPasswordShown] = useState(true);
    const [hide, setHide] = useState(false)

    const handleLogin = async () => {
        try {
            const { data } = await axios.post(
                `${api}/api/login-parent`,
                { email, password }
            );
            console.log(data);

            if (data.parent) {
                await AsyncStorage.setItem('parent', JSON.stringify(data.parent));
                await AsyncStorage.setItem('token', data.token);
                navigation.navigate("AppStack");
            }

        } catch (error) {
            console.error('Login failed:', error);
            Alert.alert('Login failed', 'Please check your email and password and try again.');
        }
    }

    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener(
            'keyboardDidShow',
            () => {
                setHide(true);
            }
        );
        const keyboardDidHideListener = Keyboard.addListener(
            'keyboardDidHide',
            () => {
                setHide(false);
            }
        );

        // Cleanup function
        return () => {
            keyboardDidShowListener.remove();
            keyboardDidHideListener.remove();
        };
    }, []);
    return (
        <DismissKeyboard>
            <SafeAreaView>
                <View style={{
                    padding: 20
                }}>
                    {!hide && (
                        <View>
                            <Image
                                source={require("../assets/undraw_Unlock_re_a558-removebg-preview.png")}
                                style={{
                                    width: 350,
                                    height: 300,
                                    resizeMode: 'contain',
                                }} />
                        </View>
                    )}
                    <View
                        style={{
                            alignItems: 'center'
                        }}>

                        <Text style={{
                            fontSize: 30,
                            color: COLORS.primary,
                            fontWeight: 'bold',
                            marginVertical: 30

                        }}>
                            Connectez-vous ici
                        </Text>
                        <Text
                            style={{
                                fontWeight: 'bold',
                                fontSize: 20,
                                maxHeight: "60%",
                                textAlign: 'center'
                            }}
                        >
                            Bon retour à la KidsCare

                        </Text>
                    </View>
                    <View>
                        <TextInput
                            placeholder="Email"
                            onChangeText={(text) => setEmail(text)}
                            style={{
                                fontSize: 14,
                                padding: 20,
                                backgroundColor: COLORS.lightBlue,
                                borderRadius: 10,
                                marginVertical: 10,
                            }}
                            placeholderTextColor={COLORS.black}
                            keyboardType='email-address'
                            autoCapitalization='none'

                        />
                        <TextInput
                            placeholder="password"
                            onChangeText={(text) => setPassword(text)}
                            style={{

                                fontSize: 14,
                                padding: 20,
                                backgroundColor: COLORS.lightBlue,
                                borderRadius: 10,
                                marginVertical: 10,
                            }}
                            placeholderTextColor={COLORS.black}
                            secureTextEntry={isPasswordShown}
                            autoCapitalization='none'
                        />
                        <TouchableOpacity
                            onPress={() => setIsPasswordShown(!isPasswordShown)}
                            style={{
                                position: "absolute",
                                right: 15,
                                bottom: "19%"

                            }}
                        >
                            {
                                isPasswordShown == true ? (
                                    <Ionicons name="eye-off" size={24} color={COLORS.black} />
                                ) : (
                                    <Ionicons name="eye" size={24} color={COLORS.black} />
                                )
                            }

                        </TouchableOpacity>
                    </View>
                    <TouchableOpacity
                        onPress={handleLogin}
                        style={{
                            padding: 20,
                            backgroundColor: COLORS.primary,
                            marginVertical: 30,
                            borderRadius: 10,
                            shadowColor: COLORS.primary,
                            shadowOffset: {
                                width: 0,
                                height: 10,
                            },
                            shadowOpacity: 0.3,
                            shadowRadius: 10
                        }}>
                        <Text
                            style={{
                                fontWeight: 'bold',
                                color: COLORS.white,
                                textAlign: 'center',
                                fontSize: 20
                            }}>
                            Se connecter
                        </Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </DismissKeyboard >
    )
}

export default Login