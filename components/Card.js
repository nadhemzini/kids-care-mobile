import * as React from 'react';
import { SafeAreaView, ScrollView, Dimensions, Text } from 'react-native';
import { Card } from 'react-native-paper';
import COLORS from '../constants/colors';
import api from '../constants/ngrok';

const App = (props) => {
    const deviceWidth = Math.round(Dimensions.get('window').width)

    return (

        <SafeAreaView style={{ flex: 1 }}>
            <ScrollView>
                <Card style={{ width: deviceWidth - 25, margin: 10 }}>
                    {props.Image &&
                        <Card.Cover
                            source={{
                                uri: `${api}/images/${props.Image}`,
                            }}
                        />
                    }
                    <Card.Title
                        title={props.title}

                    />
                    <Card.Content>
                        <Text>{props.description}</Text>
                        {props.start &&
                            <Text style={{
                                fontWeight: 'bold',
                                fontSize: 20,
                                maxHeight: "60%",
                                textAlign: 'center',
                                color: COLORS.secondary
                            }}> START: {props.start}</Text>
                        }
                        {props.end &&
                            <Text style={{
                                fontWeight: 'bold',
                                fontSize: 20,
                                maxHeight: "60%",
                                textAlign: 'center',
                                color: COLORS.secondary
                            }}> END: {props.end}</Text>
                        }
                    </Card.Content>
                </Card>

            </ScrollView>
        </SafeAreaView>
    );
};

export default App;
