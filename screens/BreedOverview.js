import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, FlatList, TextInput, TouchableOpacity, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useFonts } from 'expo-font';

const BREEDS = [
  {
    id: '1',
    name: 'Labrador Retriever',
    image: require('../assets/breeds/labrador.png'), // Use local asset for better avatar
    description: 'Friendly, outgoing, great for kids.',
    tags: ['Energetic', 'Friendly'],
  },
  {
    id: '2',
    name: 'German Shepherd',
    image: require('../assets/breeds/germanshepherd.png'),
    description: 'Confident, smart, courageous.',
    tags: ['Confident', 'Loyal'],
  },
  {
    id: '3',
    name: 'Shih Tzu',
    image: require('../assets/breeds/shihTzu.png'),
    description: 'Small, affectionate, alert lapdog.',
    tags: ['Playful', 'Affectionate'],
  },
  {
    id: '4',
    name: 'American Bully',
    image: require('../assets/breeds/americanbully.png'),
    description: 'Friendly, outgoing, great for kids.',
    tags: ['Playful', 'Affectionate'],
  },
  {
    id: '5',
    name: 'Pug',
    image: require('../assets/breeds/pug.png'),
    description: 'Quiet, friendly, great companion.',
    tags: ['Quiet', 'Friendly'],
  },
  {
    id: '6',
    name: 'Beagle',
    image: require('../assets/breeds/beagle.png'),
    description: 'Curious, merry, energetic.',
    tags: ['Energetic', 'Curious'],
  },
  {
    id: '7',
    name: 'Shih Tzu',
    image: require('../assets/breeds/shihTzu.png'),
    description: 'Small, affectionate, alert lapdog.',
    tags: ['Playful', 'Affectionate'],
  },
  {
    id: '8',
    name: 'American Bully',
    image: require('../assets/breeds/americanbully.png'),
    description: 'Friendly, outgoing, great for kids.',
    tags: ['Playful', 'Affectionate'],
  },
  {
    id: '9',
    name: 'Dachshund ',
    image: require('../assets/breeds/dachshund.png'),
    description: 'Lively, courageous, clever.',
    tags: ['Lively', 'Clever'],
  }
];

export default function BreedOverview({ navigation }) {
  const [fontsLoaded] = useFonts({
  'DynaPuff-Regular': require('../assets/fonts/DynaPuff-Regular.ttf'),
  });
  const [search, setSearch] = useState('');
  const [favorites, setFavorites] = useState([]);

  if (!fontsLoaded) {
    return null;
  }

  // Filter breeds
  const displayedBreeds = BREEDS.filter(
    breed =>
      breed.name.toLowerCase().includes(search.toLowerCase()) ||
      breed.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()))
  );

  function toggleFavorite(id) {
    setFavorites(favorites.includes(id) ? favorites.filter(fid => fid !== id) : [...favorites, id]);
  }

  return (
    <View style={styles.gradientBg}>
      {/* Top logo/mascot */}
    <LinearGradient
      colors={['#ffffffff', '#319c00ff']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradientBg}
    >
      <View style={styles.header}>
        <Image source={require('../assets/petmet_mascot.png')} style={styles.logo} />
        <Text style={[styles.title, { fontFamily: 'DynaPuff-Regular' }]}>Browse Breeds</Text>
      </View>

      {/* Search */}
      <TextInput
        style={styles.searchInput}
        placeholder="Find a breed or temperament"
        value={search}
        onChangeText={setSearch}
      />

      {/* Breed Cards */}
      <FlatList
        data={displayedBreeds}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('BreedDetail', { breed: item })}>
            <View style={styles.imgRow}>
              <Image source={item.image} style={styles.avatarImg} />
              <TouchableOpacity onPress={() => toggleFavorite(item.id)}>
                <Text style={styles.favorite}>{favorites.includes(item.id) ? '💚' : '🤍'}</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.breedName}>{item.name}</Text>
            <Text style={styles.breedDesc}>{item.description}</Text>
            <View style={styles.tagRow}>
              {item.tags.map(tag => (
                <View key={tag} style={styles.tagPill}>
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>
          </TouchableOpacity>
        )}
      />
    </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  gradientBg: {
    flex: 1,
    backgroundColor: '#5b8e24ff',
    // Use react-native-linear-gradient or SVG for fancy backgrounds if you want
  },
  header: {
    alignItems: 'center',
    backgroundColor: '#3db96c26', // simulates wave background
    paddingVertical: 32,
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 60,
  },
  logo: {
    width: 70,
    height: 70,
    marginBottom: 12,
    resizeMode: 'contain',
    borderRadius: 20,
    backgroundColor: '#fff',
    elevation: 6,
  },
  title: {
  fontSize: 30,
  fontWeight: 'bold',
  color: '#38B000',
  letterSpacing: 1.1,
  marginBottom: 10,
  // Remove any old fontFamily from here!
  },
  searchInput: {
    backgroundColor: '#fff',
    marginHorizontal: 30,
    marginVertical: 16,
    borderRadius: 24,
    fontSize: 17,
    padding: 13,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
  },
  card: {
    backgroundColor: '#fff',
    padding: 22,
    borderRadius: 30,
    marginHorizontal: 14,
    marginBottom: 18,
    shadowColor: '#3db96c26',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 10,
    alignItems: 'center',
  },
  imgRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' },
  avatarImg: {
    width: 74,
    height: 74,
    borderRadius: 37,
    marginBottom: 5,
    marginRight: 18,
    backgroundColor: '#FAF8E3',
    borderWidth: 2,
    borderColor: '#38B000',
  },
  favorite: { fontSize: 32, marginLeft: 'auto', marginRight: 15, marginTop: 2 },
  breedName: { fontSize: 22, color: '#adb000ff', fontWeight: 'bold', fontFamily: 'FredokaOne-Regular', marginTop: 9 },
  breedDesc: { fontSize: 15, color: '#333', textAlign: 'center', marginTop: 5 },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 10 },
  tagPill: {
    backgroundColor: '#E0FFED',
    borderRadius: 20,
    marginRight: 8,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginBottom: 7,
  },
  tagText: { color: '#38B000', fontWeight: 'bold', fontSize: 13 },
});
