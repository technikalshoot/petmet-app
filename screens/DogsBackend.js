import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, Image, StyleSheet, ActivityIndicator } from 'react-native';
import { supabase } from '../supabaseClient';

const DEFAULT_PHOTO = require('../assets/breeds/labrador.png');

export default function DogList() {
  const [dogs, setDogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
async function getDogs() {
  setLoading(true);
  let { data, error } = await supabase.from('dogs').select('*');
  console.log('DOGS FROM DB:', data, error);
  if (error) alert('Error: ' + error.message);
  else setDogs(data || []);
  setLoading(false);
}
  getDogs();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>All Dogs</Text>
      {loading && <ActivityIndicator size="large" color="#38B000" />}
      {!loading && dogs.map(dog => (
        <View style={styles.card} key={dog.id}>
          <Image source={dog.photo_url ? { uri: dog.photo_url } : DEFAULT_PHOTO} style={styles.photo} />
          <Text style={styles.name}>{dog.name} ({dog.breed})</Text>
          <Text>Owner: {dog.owner}</Text>
          <Text>Location: {dog.location}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 18, alignItems: 'center', backgroundColor: '#FAF8E3' },
  header: { fontSize: 26, fontWeight: 'bold', margin: 14, color: '#38B000' },
  card: { backgroundColor: '#fff', borderRadius: 18, padding: 18, width: 260, alignItems: 'center', margin: 10, borderColor: '#38B000', borderWidth: 2 },
  photo: { width: 100, height: 100, borderRadius: 60, marginBottom: 10 },
  name: { fontWeight: 'bold', fontSize: 18, color: '#333', marginBottom: 4 },
});
