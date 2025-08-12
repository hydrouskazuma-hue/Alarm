import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, ImageBackground, TouchableOpacity } from 'react-native';
import * as Notifications from 'expo-notifications';
import PatternLock from './components/PatternLock';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Notification setup
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function App() {
  const [alarmTime, setAlarmTime] = useState('');
  const [isAlarmSet, setIsAlarmSet] = useState(false);
  const [bgColor, setBgColor] = useState('#f5f5f5');
  const [textColor, setTextColor] = useState('#000000');
  const [bgImage, setBgImage] = useState(require('./assets/background.jpg'));
  const [showPatternLock, setShowPatternLock] = useState(false);
  const [isAlarmRinging, setIsAlarmRinging] = useState(false);

  // Load saved settings
  useEffect(() => {
    (async () => {
      const savedBgColor = await AsyncStorage.getItem('bgColor');
      const savedTextColor = await AsyncStorage.getItem('textColor');
      if (savedBgColor) setBgColor(savedBgColor);
      if (savedTextColor) setTextColor(savedTextColor);
    })();
  }, []);

  // Alarm logic
  const scheduleAlarm = async () => {
    const trigger = new Date(alarmTime);
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'ALARM! ⏰',
        body: 'Draw your pattern to stop',
        sound: 'default',
        data: { requireUnlock: true },
      },
      trigger,
    });
    setIsAlarmSet(true);
  };

  // Handle notification response
  useEffect(() => {
    const subscription = Notifications.addNotificationResponseReceivedListener(response => {
      if (response.notification.request.content.data.requireUnlock) {
        setIsAlarmRinging(true);
        setShowPatternLock(true);
      }
    });
    return () => subscription.remove();
  }, []);

  return (
    <ImageBackground source={bgImage} style={styles.container}>
      {showPatternLock ? (
        <PatternLock 
          onSuccess={() => {
            setShowPatternLock(false);
            setIsAlarmRinging(false);
          }}
        />
      ) : (
        <View style={[styles.content, { backgroundColor: `${bgColor}80` }]}>
          <Text style={[styles.title, { color: textColor }]}>Alarm App</Text>
          <TextInput
            style={[styles.input, { color: textColor }]}
            placeholder="Set alarm time (HH:MM)"
            value={alarmTime}
            onChangeText={setAlarmTime}
          />
          <TouchableOpacity style={styles.button} onPress={scheduleAlarm}>
            <Text style={styles.buttonText}>Set Alarm</Text>
          </TouchableOpacity>
        </View>
      )}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    resizeMode: 'cover',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '80%',
    height: 40,
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#6200ee',
    padding: 15,
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
