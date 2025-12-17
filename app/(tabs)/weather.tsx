import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from 'react-native';
import * as React from 'react';
import { useState } from 'react';



export default function Weather() {
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);
    const [error, setError] = useState(null);
    const [imagePath, setImagePath] = useState("")
    const API_KEY = process.env.EXPO_PUBLIC_WEATHER_API_KEY;

    const fetchWeather = async () => {
        const cityTrimmed = city.trim();


        try {
            setError(null);

            const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityTrimmed},se&units=metric&appid=${API_KEY}`;
            const res = await fetch(url);
            const data = await res.json();
            console.log(data.weather[0].icon);

            if (res.ok) {
                setWeather(data);
                setImagePath(require('@/assets/images/images/10d_t.png'))
            } else {
                setError("Staden finns inte!");
                setWeather(null);
            }
        } catch (err) {
            setError("Error");
        }


    };


    return (
        <View style={styles.container}>
            <Text style={styles.title}>Väder</Text>

            <TextInput
                style={styles.input}
                placeholder="Skriv in en stad"
                placeholderTextColor="#888"
                value={city}
                onChangeText={setCity}
            />

            <TouchableOpacity style={styles.button} onPress={fetchWeather}>
                <Text style={styles.buttonText}>Sök</Text>
            </TouchableOpacity>

            {error && <Text style={styles.error}>{error}</Text>}

            {weather && (
                <View style={styles.result}>

                    <Text style={styles.city}>{weather.name}</Text>
                    <Text style={styles.temp}>{weather.main.temp} °C</Text>
                    <Text style={styles.desc}>{weather.weather[0].description}</Text>
                    <Image source={imagePath}></Image>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#222',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    title: {
        fontSize: 50,
        color: 'white',
        marginBottom: 40,
        textAlign: 'center',
    },
    input: {
        borderRadius: 10,
        height: 50,
        width: '50%',
        paddingHorizontal: 15,
        backgroundColor: 'white',
        marginBottom: 30,
    },
    button: {
        backgroundColor: 'lightblue',
        borderRadius: 10,
        height: 50,
        width: '50%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        fontSize: 18,
        color: 'black',
        fontWeight: 'bold',
    },
    result: {
        marginTop: 50,
        alignItems: 'center',
    },
    city: {
        fontSize: 50,
        color: 'white',
    },
    temp: {
        fontSize: 28,
        color: 'white',
    },
    desc: {
        fontSize: 23,
        color: 'white',

    },

});
