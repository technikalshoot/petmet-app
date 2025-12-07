import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';

const OWNERS = [
  {
    id: '1',
    name: 'Uday',
    avatar: require('../assets/breeds/americanbully.png'), // owner photo or dog photo
    city: 'Pune',
    dogs: ['Max'],
    about: 'Dog lover, breeder, friendly.',
    intent: ['Breeding', 'Socialization'],
  },
  {
    id: '2',
    name: 'Maya',
    avatar: require('../assets/breeds/germanshepherd.png'),
    city: 'Pune',
    dogs: ['Bella'],
    about: 'Beagle owner, follows health tips.',
    intent: ['Playdate', 'Advice'],
  },
  {
    id: '3',
    name: 'Raj',
    avatar: require('../assets/breeds/labrador.png'),
    city: 'Mumbai',
    dogs: ['Bruno'],
    about: 'Experienced breeder and trainer.',
    intent: ['Breeding', 'Training'],
  },
  {
    id: '4',
    name: 'Neha',
    avatar: require('../assets/breeds/pug.png'),
    city: 'Nashik',
    dogs: ['Simba'],
    about: 'Loves small breeds and outdoor activities.',
    intent: ['Socialization', 'Playdate'],
  },
  {
    id: '5',
    name: 'Sahil',
    avatar: require('../assets/breeds/beagle.png'),
    city: 'Pune',
    dogs: ['Milo'],
    about: 'Loves beagles and outdoor activities.',
    intent: ['Socialization', 'Playdate'],
  },
  {
    id: '6',
    name: 'Anita',
    avatar: require('../assets/breeds/shihTzu.png'),
    city: 'Mumbai',
    dogs: ['Coco'],
    about: 'Loves small breeds and indoor activities.',
    intent: ['Socialization', 'Advice'],
  },
  {
    id: '7',
    name: 'Vikram',
    avatar: require('../assets/breeds/americanbully.png'),
    city: 'Pune',
    dogs: ['Rocky'],
    about: 'Loves American Bullies and training.',
    intent: ['Training', 'Socialization'],
  },
  {
    id: '8',
    name: 'Riya',
    avatar: require('../assets/breeds/dachshund.png'),
    city: 'Mumbai',
    dogs: ['Luna'],
    about: 'Enjoys long walks and training sessions.',
    intent: ['Training', 'Socialization'],
  },
  // Add more owners as needed
];

function OwnerCard({ owner }) {
  return (
    <View style={styles.card}>
      <Image source={owner.avatar} style={styles.avatar} />
      <Text style={styles.name}>{owner.name}</Text>
      <Text style={styles.item}>City: {owner.city}</Text>
      <Text style={styles.item}>Dog(s): {owner.dogs.join(', ')}</Text>
      <Text style={styles.item}>About: {owner.about}</Text>
      <View style={styles.intentRow}>
        {owner.intent.map(intent => (
          <Text key={intent} style={styles.intentTag}>{intent}</Text>
        ))}
      </View>
      <TouchableOpacity style={styles.connectButton} onPress={() => alert(`Request to connect with ${owner.name}`)}>
        <Text style={styles.connectText}>Connect</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function Community() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Community Members</Text>
      {OWNERS.map(owner => (
        <OwnerCard owner={owner} key={owner.id} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 18,
    backgroundColor: '#FAF8E3',
    alignItems: 'center',
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    marginVertical: 12,
    color: '#38B000',
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 18,
    alignItems: 'center',
    marginVertical: 12,
    width: 290,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15, shadowRadius: 6,
    borderWidth: 2, borderColor: '#38B000',
  },
  avatar: {
    width: 90, height: 90, borderRadius: 45, marginBottom: 12,
  },
  name: {
    fontSize: 20, fontWeight: 'bold', color: '#19332e', marginBottom: 4,
  },
  item: {
    fontSize: 15, color: '#333', marginBottom: 3,
  },
  intentRow: {
    flexDirection: 'row', flexWrap: 'wrap', marginTop: 6,
  },
  intentTag: {
    backgroundColor: '#e0e0e0', color: '#38B000', borderRadius: 14,
    paddingVertical: 4, paddingHorizontal: 10, margin: 2, fontSize: 13, fontWeight: 'bold',
  },
  connectButton: {
    backgroundColor: '#38B000', borderRadius: 20, marginTop: 14,
    paddingVertical: 10, paddingHorizontal: 32,
  },
  connectText: {
    color: '#fff', fontWeight: 'bold', fontSize: 16,
  },
});
