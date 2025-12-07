/*import * as React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import RegisterForm from './RegisterForm';

export default function RegisterPetScreen() {
  return (
    <View style={styles.container}>
      <Image source={require('../assets/images/logo.png')} style={styles.logoImage} />
      <Text style={styles.heading}>Register Your Loving Pet</Text>
      <RegisterForm />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40, backgroundColor: '#c8eaccff'
  },
  logoImage: {
    width: 200,
    height: 100,
    marginBottom: 20,
    resizeMode: 'contain',
  },
  heading: {
    fontFamily: 'DynaPuff-Medium',
    fontSize: 20,
    color: '#19332e',
    marginBottom: 16,
    textAlign: 'center',
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#242424',
    textAlign: 'center',
  },
});
*/
import * as React from 'react';
import { View, Text, StyleSheet, Image, ImageBackground } from 'react-native';
import RegisterForm from './RegisterForm';

export default function RegisterPetScreen({ navigation }) {
  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1715943112530-3589867c6062?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTd8fHBldCUyMHBhcmVudCUyMHdpdGglMjBwdXBweXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600' }} // Use your desired image URL or require(...)
      style={styles.background}
      blurRadius={2} // Optional: adds a blur effect
      imageStyle={{ resizeMode: 'cover' }} // Covers the whole screen
    >
      <View style={styles.container}>
        <Image source={require('../assets/images/logo.png')} style={styles.logoImage} />
        <Text style={styles.heading}>Register Your Loving Pet</Text>
      </View>
      <RegisterForm navigation={navigation} />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 0.3,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    //backgroundColor: 'rgba(200,234,204,0.7)', // optional overlay for readability
  },
  logoImage: {
    width: 200,
    height: 100,
    marginBottom: 10,
    resizeMode: 'contain',
  },
  heading: {
    fontFamily: 'DynaPuff-Medium',
    fontSize: 25,
    color: '#bdf3e8ff',
    marginBottom: -40,
    textAlign: 'center',
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#242424',
    textAlign: 'center',
  },
});
