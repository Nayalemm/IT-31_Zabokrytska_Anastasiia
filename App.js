import React from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  Alert,
  StyleSheet,
} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Мій перший мобільний застосунок
      </Text>

      <View style={styles.card}>
        <Image
          source={require('./assets/photo.jpg')}
          style={styles.photo}
          resizeMode="cover"
        />

        <Text style={styles.name}>
          Забокрицька Анастасія
        </Text>

        <Text style={styles.group}>
          Група ІТ-31
        </Text>

        <Text style={styles.description}>
          Це мій перший мобільний застосунок,
          створений за допомогою React Native.
        </Text>

        <Pressable
          style={styles.button}
          onPress={() =>
            Alert.alert('Вітаю!', 'Ви створили свій перший застосунок!')
          }
        >
          <Text style={styles.buttonText}>Привітатися</Text>
        </Pressable>

        <Pressable
          style={styles.button}
          onPress={() =>
            Alert.alert(
              'Про застосунок',
              'Цей застосунок створено за допомогою React Native та Expo.'
            )
          }
        >
          <Text style={styles.buttonText}>Про застосунок</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1E1CC',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#6D100D',
    textAlign: 'center',
    marginBottom: 25,
  },

  card: {
    backgroundColor: '#C8D8E6',
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
    width: '100%',
  },

  photo: {
    width: 180,
    height: 180,
    borderRadius: 12,
    marginBottom: 20,
  },

  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#6D100D',
    marginBottom: 10,
  },

  group: {
    fontSize: 18,
    color: '#6D100D',
    marginBottom: 15,
  },

  description: {
    fontSize: 16,
    color: '#333333',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 20,
  },

  button: {
    backgroundColor: '#6D100D',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});