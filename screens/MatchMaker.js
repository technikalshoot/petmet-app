/*import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Image, TouchableOpacity, TextInput, Modal } from 'react-native';
import { supabase } from '../supabaseClient';
import { useEffect, useState } from 'react';

// Dummy dog profiles (put local image files in your assets folder and import here)
const INITIAL_DOGS = [
  {
    id: '1',
    photo: require('../assets/breeds/labrador.png'),
    name: 'Bruno',
    breed: 'Labrador',
    temperament: ['Playful', 'Friendly'],
    location: 'Pune',
    owner: 'Aman',
    intent: 'Breeding',
  },
  {
    id: '2',
    photo: require('../assets/breeds/germanshepherd.png'),
    name: 'Bella',
    breed: 'German Shepherd',
    temperament: ['Calm', 'Social'],
    location: 'Mumbai',
    owner: 'Maya',
    intent: 'Playdate',
  },
  {
    id: '3',
    photo: require('../assets/breeds/americanbully.png'),
    name: 'Max',
    breed: 'American Bully',
    temperament: ['Energetic', 'Social'],
    location: 'Pune',
    owner: 'Raj',
    intent: 'Breeding',
  },
    {
    id: '4',
    photo: require('../assets/breeds/pug.png'),
    name: 'Simba',
    breed: 'Pug',
    temperament: ['Quiet', 'Friendly'],
    location: 'Nashik',
    owner: 'Neha',
    intent: 'Socialization',
  },
  {
    id: '5',
    photo: require('../assets/breeds/beagle.png'),
    name: 'Milo',
    breed: 'Beagle',
    temperament: ['Playful', 'Calm'],
    location: 'Pune',
    owner: 'Sahil',
    intent: 'Breeding',
  },
  {
    id: '6',
    photo: require('../assets/breeds/shihTzu.png'),
    name: 'Sasha',
    breed: 'Shih Tzu',
    temperament: ['Shy', 'Quiet'],
    location: 'Mumbai',
    owner: 'Riya',
    intent: 'Friendship',
  },
  {
    id: '7',
    photo: require('../assets/breeds/goldenretriever.png'),
    name: 'Oscar',
    breed: 'Golden Retriever',
    temperament: ['Playful', 'Energetic'],
    location: 'Satara',
    owner: 'Manav',
    intent: 'Breeding',
  },
  {
    id: '8',
    photo: require('../assets/breeds/pom.png'),
    name: 'Nina',
    breed: 'Pomeranian',
    temperament: ['Calm', 'Social'],
    location: 'Pune',
    owner: 'Juhi',
    intent: 'Adoption',
  },
  {
    id: '9',
    photo: require('../assets/breeds/dachshund.png'),
    name: 'Rocky',
    breed: 'Dachshund',
    temperament: ['Lively', 'Clever'],
    location: 'Pune',
    owner: 'Riya',
    intent: 'Training',
  }
  // ...add more as needed!
];

const BREEDS = ['Labrador', 'German Shepherd', 'American Bully', 'Pug', 'Beagle', 'Shih Tzu', 'Golden Retriever', 'Pomeranian', 'Dachshund'];
const TEMPERAMENTS = ['Playful', 'Friendly', 'Calm', 'Social', 'Energetic', 'Quiet', 'Shy'];
const LOCATIONS = ['Pune', 'Mumbai'];

function Chip({ label, selected, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.chip, selected && styles.chipSelected]}
      onPress={onPress}
    >
      <Text style={{ color: selected ? '#fff' : '#38B000', fontWeight: 'bold' }}>{label}</Text>
    </TouchableOpacity>
  );
}

function DogCard({ dog, onDelete }) {
  return (
    <View style={styles.card}>
      <Image source={dog.photo} style={styles.photo} />
      <TouchableOpacity style={styles.deleteBtn} onPress={onDelete}>
        <Text style={styles.delText}>✕</Text>
      </TouchableOpacity>
      <Text style={styles.name}>{dog.name} ({dog.breed})</Text>
      <Text style={styles.item}>Location: {dog.location}</Text>
      <Text style={styles.item}>Owner: {dog.owner}</Text>
      <Text style={styles.item}>For: {dog.intent}</Text>
      <View style={styles.temperamentRow}>
        {dog.temperament.map(tag => (
          <Text key={tag} style={styles.temperamentTag}>{tag}</Text>
        ))}
      </View>
      <TouchableOpacity style={styles.connectButton} onPress={() => alert(`Connecting with ${dog.owner}`)}>
        <Text style={styles.connectText}>Connect</Text>
      </TouchableOpacity>
    </View>
  );
}

function shuffleArray(arr) {
  // Fisher-Yates
  let array = [...arr];
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

export default function Matchmaking() {
  // States for search and filters
  const [dogs, setDogs] = useState(INITIAL_DOGS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBreeds, setSelectedBreeds] = useState([]);
  const [selectedTemps, setSelectedTemps] = useState([]);
  const [selectedLocs, setSelectedLocs] = useState([]);

  // States for ordering/randomization
  const [orderMode, setOrderMode] = useState('default'); // default, name, breed, random

  // States for Add Dog Modal
  const [showAdd, setShowAdd] = useState(false);
  const [newDog, setNewDog] = useState({
    name: '', breed: '', temperament: [], location: '', owner: '', intent: '', photo: require('../assets/breeds/labrador.png')
  });

  // Toggle chips (for multi-select)
  function toggleChip(value, selectedList, setSelected) {
    setSelected(selectedList.includes(value)
      ? selectedList.filter(v => v !== value)
      : [...selectedList, value]);
  }

  // Add a new dog handler
  function addDog() {
    if (!newDog.name || !newDog.breed) {
      alert('Fill Dog name and breed');
      return;
    }
    setDogs([...dogs, {
      ...newDog,
      id: String(Math.random().toString(36).substr(2, 7)),
      temperament: newDog.temperament.length ? newDog.temperament : ['Friendly'],
      photo: newDog.photo || require('../assets/breeds/labrador.png')
    }]);
    setShowAdd(false);
    setNewDog({
      name: '', breed: '', temperament: [], location: '', owner: '', intent: '', photo: require('../assets/breeds/labrador.png')
    });
  }

  // Delete handler
  function deleteDog(id) {
    setDogs(dogs.filter(dog => dog.id !== id));
  }

  // Create filtered list
  let filteredDogs = dogs
    .filter(dog =>
      (dog.name.toLowerCase().includes(searchQuery.toLowerCase())
        || dog.owner.toLowerCase().includes(searchQuery.toLowerCase()))
      &&
      (selectedBreeds.length === 0 || selectedBreeds.includes(dog.breed))
      &&
      (selectedLocs.length === 0 || selectedLocs.includes(dog.location))
      &&
      (selectedTemps.length === 0 || selectedTemps.every(temp => dog.temperament.includes(temp)))
    );

  // Ordering logic
  if (orderMode === 'name') {
    filteredDogs = filteredDogs.slice().sort((a, b) => a.name.localeCompare(b.name));
  }
  if (orderMode === 'breed') {
    filteredDogs = filteredDogs.slice().sort((a, b) => a.breed.localeCompare(b.breed));
  }
  if (orderMode === 'random') {
    filteredDogs = shuffleArray(filteredDogs);
  }

  // Chip toggles for temperament in Add modal
  function toggleNewTemp(temp) {
    setNewDog({
      ...newDog,
      temperament: newDog.temperament.includes(temp)
        ? newDog.temperament.filter(t => t !== temp)
        : [...newDog.temperament, temp]
    });
  }
  // Filtering logic is already defined above using the current `dogs` state.

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Find Your Dog Match</Text>

      {/* SEARCH INPUT */
/*      <TextInput
        style={styles.input}
        placeholder="Search dog by name or owner..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      {/* BREED FILTER CHIPS */
/*      <Text style={styles.filterLabel}>Breed:</Text>
      <View style={styles.chipRow}>
        {BREEDS.map(breed => (
          <Chip
            key={breed}
            label={breed}
            selected={selectedBreeds.includes(breed)}
            onPress={() => toggleChip(breed, selectedBreeds, setSelectedBreeds)}
          />
        ))}
      </View>

      {/* TEMPERAMENT FILTER CHIPS */
/*      <Text style={styles.filterLabel}>Temperament:</Text>
      <View style={styles.chipRow}>
        {TEMPERAMENTS.map(temp => (
          <Chip
            key={temp}
            label={temp}
            selected={selectedTemps.includes(temp)}
            onPress={() => toggleChip(temp, selectedTemps, setSelectedTemps)}
          />
        ))}
      </View>

      {/* LOCATION FILTER CHIPS */
/*      <Text style={styles.filterLabel}>Location:</Text>
      <View style={styles.chipRow}>
        {LOCATIONS.map(loc => (
          <Chip
            key={loc}
            label={loc}
            selected={selectedLocs.includes(loc)}
            onPress={() => toggleChip(loc, selectedLocs, setSelectedLocs)}
          />
        ))}
      </View>

      {/* FILTERED DOGS */
/*      {filteredDogs.length === 0 && (
        <Text style={{ color: '#EF0808', marginTop: 20, fontSize: 18 }}>No matches found!</Text>
      )}
      {filteredDogs.map(dog => (
        <DogCard dog={dog} key={dog.id} onDelete={() => deleteDog(dog.id)} />
      ))}

            {/* Add Dog Modal */
/*      <Modal visible={showAdd} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalHeader}>Add Dog Profile</Text>
            <TextInput style={styles.input} placeholder="Name" value={newDog.name} onChangeText={val => setNewDog({...newDog,name:val})} />
            <TextInput style={styles.input} placeholder="Breed" value={newDog.breed} onChangeText={val => setNewDog({...newDog,breed:val})} />
            <TextInput style={styles.input} placeholder="Location" value={newDog.location} onChangeText={val => setNewDog({...newDog,location:val})} />
            <TextInput style={styles.input} placeholder="Owner" value={newDog.owner} onChangeText={val => setNewDog({...newDog,owner:val})} />
            <TextInput style={styles.input} placeholder="Intent" value={newDog.intent} onChangeText={val => setNewDog({...newDog,intent:val})} />
            <Text style={styles.filterLabel}>Temperaments:</Text>
            <View style={styles.chipRow}>
              {TEMPERAMENTS.map(temp => (
                <Chip
                  key={temp}
                  label={temp}
                  selected={newDog.temperament.includes(temp)}
                  onPress={() => toggleNewTemp(temp)}
                />
              ))}
            </View>
            <View style={{flexDirection:'row',justifyContent:'space-between',marginTop:10}}>
              <TouchableOpacity style={[styles.bookButton, {backgroundColor:'#e44444'}]} onPress={() => setShowAdd(false)}>
                <Text style={styles.bookText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.bookButton, {backgroundColor:'#38B000'}]} onPress={addDog}>
                <Text style={styles.bookText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  input: {
    backgroundColor: '#fff',
    borderRadius: 14,
    borderColor: '#38B000',
    borderWidth: 2,
    padding: 10,
    marginBottom: 10,
    fontSize: 16,
    width: 280,
  },
  filterLabel: {
    fontSize: 17,
    color: '#19332e',
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 6,
    alignSelf: 'flex-start'
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 6,
    marginTop: 2,
  },
  chip: {
    backgroundColor: '#F3F7ED',
    borderWidth: 2,
    borderColor: '#38B000',
    borderRadius: 18,
    paddingVertical: 6,
    paddingHorizontal: 16,
    margin: 4,
  },
  chipSelected: {
    backgroundColor: '#38B000',
    borderColor: '#38B000',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 18,
    alignItems: 'center',
    marginVertical: 12,
    width: 300,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15, shadowRadius: 6,
    borderWidth: 2, borderColor: '#38B000',
  },
  photo: {
    width: 120, height: 120, borderRadius: 60, marginBottom: 12,
  },
  deleteBtn: { 
    position:'absolute',top:8,right:14,backgroundColor:'#e44444',borderRadius:12,width:26,height:26,alignItems:'center',justifyContent:'center',zIndex:10 
  },
  delText: { 
    color:'#fff',fontWeight:'bold',fontSize:18 
  },
  name: {
    fontSize: 20, fontWeight: 'bold', color: '#19332e', marginBottom: 4,
  },
  item: {
    fontSize: 15, color: '#333', marginBottom: 2,
  },
  temperamentRow: {
    flexDirection: 'row', flexWrap: 'wrap', marginTop: 6,
  },
  temperamentTag: {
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
  orderRow: { 
    flexDirection:'row',justifyContent:'center',alignItems:'center',marginBottom:6,marginTop:12 
  },
  orderBtn: { 
    backgroundColor:'#F3F7ED', borderWidth:1, borderColor:'#38B000', borderRadius:16, paddingVertical:5, paddingHorizontal:14, margin:2 
  },
  // Modal for Add Dog
  modalOverlay: { 
    flex: 1, backgroundColor:'rgba(0,0,0,0.25)', alignItems:'center', justifyContent:'center' 
  },
  modalBox: { 
    backgroundColor:'#fff', borderRadius:18, padding:22, width:310, 
  },
  modalHeader: { 
    fontSize:21, fontWeight:'bold', color:'#38B000', marginBottom:8, textAlign:'center'
  },
  bookButton: { 
    backgroundColor: '#38B000', borderRadius: 18, paddingVertical: 10, paddingHorizontal: 32, 
  },
  bookText: { 
    color: '#fff', fontWeight: 'bold', fontSize: 16, 
  },
});
*/

{/*}
import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Image, TouchableOpacity, TextInput, Modal, ActivityIndicator } from 'react-native';
import { supabase } from '../supabaseClient';

// For file upload or advanced photo handling, ask for further help
const DEFAULT_PHOTO = require('../assets/breeds/labrador.png');

const BREEDS = ['Labrador', 'German Shepherd', 'American Bully', 'Pug', 'Beagle', 'Shih Tzu', 'Golden Retriever', 'Pomeranian', 'Dachshund'];
const TEMPERAMENTS = ['Playful', 'Friendly', 'Calm', 'Social', 'Energetic', 'Quiet', 'Shy'];
const LOCATIONS = ['Pune', 'Mumbai', 'Nashik', 'Satara'];

function Chip({ label, selected, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.chip, selected && styles.chipSelected]}
      onPress={onPress}
    >
      <Text style={{ color: selected ? '#fff' : '#38B000', fontWeight: 'bold' }}>{label}</Text>
    </TouchableOpacity>
  );
}

function DogCard({ dog, onDelete }) {
  return (
    <View style={styles.card}>
      <Image
        source={dog.photo_url ? { uri: dog.photo_url } : DEFAULT_PHOTO}
        style={styles.photo}
      />
      <TouchableOpacity style={styles.deleteBtn} onPress={onDelete}>
        <Text style={styles.delText}>✕</Text>
      </TouchableOpacity>
      <Text style={styles.name}>{dog.name} ({dog.breed})</Text>
      <Text style={styles.item}>Location: {dog.location}</Text>
      <Text style={styles.item}>Owner: {dog.owner}</Text>
      <Text style={styles.item}>For: {dog.intent}</Text>
      <View style={styles.temperamentRow}>
        {Array.isArray(dog.temperament)
          ? dog.temperament.map(tag => (
              <Text key={tag} style={styles.temperamentTag}>{tag}</Text>
            ))
          : null
        }
      </View>
      <TouchableOpacity style={styles.connectButton} onPress={() => alert(`Connecting with ${dog.owner}`)}>
        <Text style={styles.connectText}>Connect</Text>
      </TouchableOpacity>
    </View>
  );
}

function shuffleArray(arr) {
  let array = [...arr];
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

export default function Matchmaking() {
  // Dogs from database
  const [dogs, setDogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters and ordering
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBreeds, setSelectedBreeds] = useState([]);
  const [selectedTemps, setSelectedTemps] = useState([]);
  const [selectedLocs, setSelectedLocs] = useState([]);
  const [orderMode, setOrderMode] = useState('default');

  // Add dog modal
  const [showAdd, setShowAdd] = useState(false);
  const [newDog, setNewDog] = useState({
    name: '', breed: '', temperament: [], location: '', owner: '', intent: '', photo_url: ''
  });

  // Fetch all dogs from Supabase on load
  useEffect(() => {
    getDogs();
  }, []);

  async function getDogs() {
    setLoading(true);
    let { data, error } = await supabase.from('dogs').select('*');
    if (error) alert('Error: ' + error.message);
    else setDogs(data || []);
    setLoading(false);
  }

  // Add new dog to Supabase
  async function addDog() {
    if (!newDog.name || !newDog.breed) {
      alert('Fill dog name and breed');
      return;
    }
    let insertDog = {
      ...newDog,
      temperament: newDog.temperament.length ? newDog.temperament : ['Friendly']
    };
    let { error } = await supabase.from('dogs').insert([insertDog]);
    if (error) alert('Add failed: ' + error.message);
    else await getDogs();
    setShowAdd(false);
    setNewDog({
      name: '', breed: '', temperament: [], location: '', owner: '', intent: '', photo_url: ''
    });
  }

  // Delete a dog from Supabase
  async function deleteDog(id) {
    let { error } = await supabase.from('dogs').delete().eq('id', id);
    if (error) alert('Delete failed: ' + error.message);
    else await getDogs();
  }

  function toggleChip(value, selectedList, setSelected) {
    setSelected(selectedList.includes(value)
      ? selectedList.filter(v => v !== value)
      : [...selectedList, value]);
  }

  // Add modal temperament chips
  function toggleNewTemp(temp) {
    setNewDog({
      ...newDog,
      temperament: newDog.temperament.includes(temp)
        ? newDog.temperament.filter(t => t !== temp)
        : [...newDog.temperament, temp]
    });
  }

  // Create list, filter/sort as usual
  let filteredDogs = dogs
    .filter(dog =>
      (dog.name?.toLowerCase().includes(searchQuery.toLowerCase())
        || dog.owner?.toLowerCase().includes(searchQuery.toLowerCase()))
      &&
      (selectedBreeds.length === 0 || selectedBreeds.includes(dog.breed))
      &&
      (selectedLocs.length === 0 || selectedLocs.includes(dog.location))
      &&
      (selectedTemps.length === 0 || selectedTemps.every(temp => Array.isArray(dog.temperament) && dog.temperament.includes(temp)))
    );

  if (orderMode === 'name') {
    filteredDogs = filteredDogs.slice().sort((a, b) => a.name.localeCompare(b.name));
  }
  if (orderMode === 'breed') {
    filteredDogs = filteredDogs.slice().sort((a, b) => a.breed.localeCompare(b.breed));
  }
  if (orderMode === 'random') {
    filteredDogs = shuffleArray(filteredDogs);
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Find Your Dog Match</Text>

      {/* SEARCH INPUT */}
/*      <TextInput
        style={styles.input}
        placeholder="Search dog by name or owner..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      {/* Filter Selectors */
/*      <Text style={styles.filterLabel}>Breed:</Text>
      <View style={styles.chipRow}>
        {BREEDS.map(breed => (
          <Chip
            key={breed}
            label={breed}
            selected={selectedBreeds.includes(breed)}
            onPress={() => toggleChip(breed, selectedBreeds, setSelectedBreeds)}
          />
        ))}
      </View>
      <Text style={styles.filterLabel}>Temperament:</Text>
      <View style={styles.chipRow}>
        {TEMPERAMENTS.map(temp => (
          <Chip
            key={temp}
            label={temp}
            selected={selectedTemps.includes(temp)}
            onPress={() => toggleChip(temp, selectedTemps, setSelectedTemps)}
          />
        ))}
      </View>
      <Text style={styles.filterLabel}>Location:</Text>
      <View style={styles.chipRow}>
        {LOCATIONS.map(loc => (
          <Chip
            key={loc}
            label={loc}
            selected={selectedLocs.includes(loc)}
            onPress={() => toggleChip(loc, selectedLocs, setSelectedLocs)}
          />
        ))}
      </View>
      {/* Order/Shuffle Buttons */
/*      <View style={styles.orderRow}>
        <TouchableOpacity style={styles.orderBtn} onPress={() => setOrderMode('default')}><Text>Default</Text></TouchableOpacity>
        <TouchableOpacity style={styles.orderBtn} onPress={() => setOrderMode('name')}><Text>Name ⇅</Text></TouchableOpacity>
        <TouchableOpacity style={styles.orderBtn} onPress={() => setOrderMode('breed')}><Text>Breed ⇅</Text></TouchableOpacity>
        <TouchableOpacity style={styles.orderBtn} onPress={() => setOrderMode('random')}><Text>Shuffle</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.orderBtn, { backgroundColor: '#38B000' }]} onPress={() => setShowAdd(true)}>
          <Text style={{ color: '#fff' }}>＋</Text>
        </TouchableOpacity>
      </View>
      {/* Spinner */
//      {loading && <ActivityIndicator size="large" color="#38B000" style={{ marginVertical: 30 }} />}
      {/* FILTERED DOGS */}
/*      {!loading && filteredDogs.length === 0 && (
        <Text style={{ color: '#EF0808', marginTop: 20, fontSize: 18 }}>No matches found!</Text>
      )}
      {!loading && filteredDogs.map(dog => (
        <DogCard dog={dog} key={dog.id} onDelete={() => deleteDog(dog.id)} />
      ))}
      {/* Add Dog Modal */
/*      <Modal visible={showAdd} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalHeader}>Add Dog Profile</Text>
            <TextInput style={styles.input} placeholder="Name" value={newDog.name} onChangeText={val => setNewDog({ ...newDog, name: val })} />
            <TextInput style={styles.input} placeholder="Breed" value={newDog.breed} onChangeText={val => setNewDog({ ...newDog, breed: val })} />
            <TextInput style={styles.input} placeholder="Location" value={newDog.location} onChangeText={val => setNewDog({ ...newDog, location: val })} />
            <TextInput style={styles.input} placeholder="Owner" value={newDog.owner} onChangeText={val => setNewDog({ ...newDog, owner: val })} />
            <TextInput style={styles.input} placeholder="Intent" value={newDog.intent} onChangeText={val => setNewDog({ ...newDog, intent: val })} />
            <TextInput style={styles.input} placeholder="Photo URL (or leave blank)" value={newDog.photo_url} onChangeText={val => setNewDog({ ...newDog, photo_url: val })} />
            <Text style={styles.filterLabel}>Temperaments:</Text>
            <View style={styles.chipRow}>
              {TEMPERAMENTS.map(temp => (
                <Chip
                  key={temp}
                  label={temp}
                  selected={newDog.temperament.includes(temp)}
                  onPress={() => toggleNewTemp(temp)}
                />
              ))}
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
              <TouchableOpacity style={[styles.bookButton, { backgroundColor: '#e44444' }]} onPress={() => setShowAdd(false)}>
                <Text style={styles.bookText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.bookButton, { backgroundColor: '#38B000' }]} onPress={addDog}>
                <Text style={styles.bookText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 18, backgroundColor: '#FAF8E3', alignItems: 'center', },
  header: { fontSize: 26, fontWeight: 'bold', marginVertical: 12, color: '#38B000', textAlign: 'center', },
  input: { backgroundColor: '#fff', borderRadius: 14, borderColor: '#38B000', borderWidth: 2, padding: 10, marginBottom: 10, fontSize: 16, width: 280, },
  filterLabel: { fontSize: 17, color: '#19332e', fontWeight: 'bold', marginTop: 12, marginBottom: 6, alignSelf: 'flex-start' },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 6, marginTop: 2, },
  chip: { backgroundColor: '#F3F7ED', borderWidth: 2, borderColor: '#38B000', borderRadius: 18, paddingVertical: 6, paddingHorizontal: 16, margin: 4, },
  chipSelected: { backgroundColor: '#38B000', borderColor: '#38B000', },
  card: { backgroundColor: '#fff', borderRadius: 24, padding: 18, alignItems: 'center', marginVertical: 12, width: 300, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.15, shadowRadius: 6, borderWidth: 2, borderColor: '#38B000', position: 'relative' },
  photo: { width: 120, height: 120, borderRadius: 60, marginBottom: 12, },
  deleteBtn: { position: 'absolute', top: 8, right: 14, backgroundColor: '#e44444', borderRadius: 12, width: 26, height: 26, alignItems: 'center', justifyContent: 'center', zIndex: 10 },
  delText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
  name: { fontSize: 20, fontWeight: 'bold', color: '#19332e', marginBottom: 4, },
  item: { fontSize: 15, color: '#333', marginBottom: 2, },
  temperamentRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 6, },
  temperamentTag: { backgroundColor: '#e0e0e0', color: '#38B000', borderRadius: 14, paddingVertical: 4, paddingHorizontal: 10, margin: 2, fontSize: 13, fontWeight: 'bold', },
  connectButton: { backgroundColor: '#38B000', borderRadius: 20, marginTop: 14, paddingVertical: 10, paddingHorizontal: 32, },
  connectText: { color: '#fff', fontWeight: 'bold', fontSize: 16, },
  orderRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 6, marginTop: 12 },
  orderBtn: { backgroundColor: '#F3F7ED', borderWidth: 1, borderColor: '#38B000', borderRadius: 16, paddingVertical: 5, paddingHorizontal: 14, margin: 2 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.25)', alignItems: 'center', justifyContent: 'center' },
  modalBox: { backgroundColor: '#fff', borderRadius: 18, padding: 22, width: 310, },
  modalHeader: { fontSize: 21, fontWeight: 'bold', color: '#38B000', marginBottom: 8, textAlign: 'center' },
  bookButton: { backgroundColor: '#38B000', borderRadius: 18, paddingVertical: 10, paddingHorizontal: 32, },
  bookText: { color: '#fff', fontWeight: 'bold', fontSize: 16, },
});
*/

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
  Modal,
  ActivityIndicator,
} from 'react-native';
import { supabase } from '../supabaseClient';

const DEFAULT_PHOTO = require('../assets/breeds/labrador.png');

const BREEDS = ['Labrador', 'German Shepherd', 'American Bully', 'Pug', 'Beagle', 'Shih Tzu', 'Golden Retriever', 'Pomeranian', 'Dachshund'];
const TEMPERAMENTS = ['Playful', 'Friendly', 'Calm', 'Social', 'Energetic', 'Quiet', 'Shy'];
const LOCATIONS = ['Pune', 'Mumbai', 'Nashik', 'Satara'];

function Chip({ label, selected, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.chip, selected && styles.chipSelected]}
      onPress={onPress}
    >
      <Text style={{ color: selected ? '#fff' : '#38B000', fontWeight: 'bold' }}>{label}</Text>
    </TouchableOpacity>
  );
}

function DogCard({ dog, onDelete }) {
  const [liked, setLiked] = useState(false);

  return (
    <View style={styles.cardGrid}>
      <Image
        source={dog.photo_url ? { uri: dog.photo_url } : DEFAULT_PHOTO}
        style={styles.cardImage}
      />

      <TouchableOpacity
        style={styles.heartBadge}
        onPress={() => setLiked(!liked)}
      >
        <Text style={{ color: liked ? '#e91e63' : '#fff', fontSize: 16 }}>♥</Text>
      </TouchableOpacity>

      <View style={styles.cardInfo}>
        <Text style={styles.cardName}>{dog.name}</Text>
        <Text style={styles.cardBreed}>{dog.breed}</Text>
        <Text style={styles.cardAge}>
          {dog.age_years ? `${dog.age_years} Years` : 'Age unknown'}
        </Text>
      </View>

      <TouchableOpacity style={styles.deleteBadge} onPress={onDelete}>
        <Text style={styles.deleteBadgeText}>✕</Text>
      </TouchableOpacity>
    </View>
  );
}

function shuffleArray(arr) {
  let array = [...arr];
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

export default function Matchmaking() {
  const [dogs, setDogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBreeds, setSelectedBreeds] = useState([]);
  const [selectedTemps, setSelectedTemps] = useState([]);
  const [selectedLocs, setSelectedLocs] = useState([]);
  const [orderMode, setOrderMode] = useState('default');

  const [showAdd, setShowAdd] = useState(false);
  const [newDog, setNewDog] = useState({
    name: '',
    breed: '',
    temperament: [],
    location: '',
    owner: '',
    intent: '',
    photo_url: '',
    age_years: '',
  });

  useEffect(() => {
    getDogs();
  }, []);

  async function getDogs() {
    setLoading(true);
    let { data, error } = await supabase.from('dogs').select('*');
    if (error) alert('Error: ' + error.message);
    else setDogs(data || []);
    setLoading(false);
  }

  async function addDog() {
    if (!newDog.name || !newDog.breed) {
      alert('Fill dog name and breed');
      return;
    }
    let insertDog = {
      ...newDog,
      temperament: newDog.temperament.length ? newDog.temperament : ['Friendly'],
    };
    let { error } = await supabase.from('dogs').insert([insertDog]);
    if (error) alert('Add failed: ' + error.message);
    else await getDogs();
    setShowAdd(false);
    setNewDog({
      name: '',
      breed: '',
      temperament: [],
      location: '',
      owner: '',
      intent: '',
      photo_url: '',
      age_years: '',
    });
  }

  async function deleteDog(id) {
    let { error } = await supabase.from('dogs').delete().eq('id', id);
    if (error) alert('Delete failed: ' + error.message);
    else await getDogs();
  }

  function toggleChip(value, selectedList, setSelected) {
    setSelected(
      selectedList.includes(value)
        ? selectedList.filter(v => v !== value)
        : [...selectedList, value],
    );
  }

  function toggleNewTemp(temp) {
    setNewDog({
      ...newDog,
      temperament: newDog.temperament.includes(temp)
        ? newDog.temperament.filter(t => t !== temp)
        : [...newDog.temperament, temp],
    });
  }

let filteredDogs = dogs.filter(dog => {
  // 1) If searchQuery is not empty, apply search filter
  if (searchQuery.trim().length > 0) {
    const q = searchQuery.toLowerCase();
    const name = dog.name?.toLowerCase() || '';
    const owner = dog.owner?.toLowerCase() || '';
    if (!name.includes(q) && !owner.includes(q)) {
      return false;
    }
  }

  // 2) Breed filter
  if (selectedBreeds.length > 0 && !selectedBreeds.includes(dog.breed)) {
    return false;
  }

  // 3) Location filter
  if (selectedLocs.length > 0 && !selectedLocs.includes(dog.location)) {
    return false;
  }

  // 4) Temperament filter
  if (selectedTemps.length > 0) {
    const temps = Array.isArray(dog.temperament) ? dog.temperament : [];
    const allMatch = selectedTemps.every(t => temps.includes(t));
    if (!allMatch) return false;
  }

  // If none of the filters rejected this dog, include it
  return true;
});

  if (orderMode === 'name') {
    filteredDogs = filteredDogs.slice().sort((a, b) => a.name.localeCompare(b.name));
  }
  if (orderMode === 'breed') {
    filteredDogs = filteredDogs.slice().sort((a, b) => a.breed.localeCompare(b.breed));
  }
  if (orderMode === 'random') {
    filteredDogs = shuffleArray(filteredDogs);
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Likes</Text>

      <View style={styles.topTabs}>
        <TouchableOpacity style={styles.topTab}>
          <Text style={styles.topTabText}>Likes Me (0)</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.topTab, styles.topTabActive]}>
          <Text style={[styles.topTabText, styles.topTabTextActive]}>You like</Text>
        </TouchableOpacity>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Search dog by name or owner..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <Text style={styles.filterLabel}>Breed</Text>
      <View style={styles.chipRow}>
        {BREEDS.map(breed => (
          <Chip
            key={breed}
            label={breed}
            selected={selectedBreeds.includes(breed)}
            onPress={() => toggleChip(breed, selectedBreeds, setSelectedBreeds)}
          />
        ))}
      </View>

      <Text style={styles.filterLabel}>Temperament</Text>
      <View style={styles.chipRow}>
        {TEMPERAMENTS.map(temp => (
          <Chip
            key={temp}
            label={temp}
            selected={selectedTemps.includes(temp)}
            onPress={() => toggleChip(temp, selectedTemps, setSelectedTemps)}
          />
        ))}
      </View>

      <Text style={styles.filterLabel}>Location</Text>
      <View style={styles.chipRow}>
        {LOCATIONS.map(loc => (
          <Chip
            key={loc}
            label={loc}
            selected={selectedLocs.includes(loc)}
            onPress={() => toggleChip(loc, selectedLocs, setSelectedLocs)}
          />
        ))}
      </View>

      {/*<View style={styles.orderRow}>
        <TouchableOpacity style={styles.orderBtn} onPress={() => setOrderMode('default')}>
          <Text>Default</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.orderBtn} onPress={() => setOrderMode('name')}>
          <Text>Name ⇅</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.orderBtn} onPress={() => setOrderMode('breed')}>
          <Text>Breed ⇅</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.orderBtn} onPress={() => setOrderMode('random')}>
          <Text>Shuffle</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.orderBtn, { backgroundColor: '#38B000' }]}
          onPress={() => setShowAdd(true)}
        >
          <Text style={{ color: '#fff' }}>＋</Text>
        </TouchableOpacity>
      </View>*/}

      {loading && (
        <ActivityIndicator size="large" color="#38B000" style={{ marginVertical: 30 }} />
      )}

      {!loading && filteredDogs.length === 0 && (
        <Text style={{ color: '#EF0808', marginTop: 20, fontSize: 18 }}>No matches found!</Text>
      )}

      {!loading && filteredDogs.length > 0 && (
        <View style={styles.gridWrapper}>
          {filteredDogs.map(dog => (
            <DogCard dog={dog} key={dog.id} onDelete={() => deleteDog(dog.id)} />
          ))}
        </View>
      )}

      <Modal visible={showAdd} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalHeader}>Add Dog Profile</Text>
            <TextInput
              style={styles.input}
              placeholder="Name"
              value={newDog.name}
              onChangeText={val => setNewDog({ ...newDog, name: val })}
            />
            <TextInput
              style={styles.input}
              placeholder="Breed"
              value={newDog.breed}
              onChangeText={val => setNewDog({ ...newDog, breed: val })}
            />
            <TextInput
              style={styles.input}
              placeholder="Location"
              value={newDog.location}
              onChangeText={val => setNewDog({ ...newDog, location: val })}
            />
            <TextInput
              style={styles.input}
              placeholder="Owner"
              value={newDog.owner}
              onChangeText={val => setNewDog({ ...newDog, owner: val })}
            />
            <TextInput
              style={styles.input}
              placeholder="Intent"
              value={newDog.intent}
              onChangeText={val => setNewDog({ ...newDog, intent: val })}
            />
            <TextInput
              style={styles.input}
              placeholder="Age in years (e.g. 2.5)"
              value={newDog.age_years}
              onChangeText={val => setNewDog({ ...newDog, age_years: val })}
            />
            <TextInput
              style={styles.input}
              placeholder="Photo URL (or leave blank)"
              value={newDog.photo_url}
              onChangeText={val => setNewDog({ ...newDog, photo_url: val })}
            />
            <Text style={styles.filterLabel}>Temperaments:</Text>
            <View style={styles.chipRow}>
              {TEMPERAMENTS.map(temp => (
                <Chip
                  key={temp}
                  label={temp}
                  selected={newDog.temperament.includes(temp)}
                  onPress={() => toggleNewTemp(temp)}
                />
              ))}
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 10,
              }}
            >
              <TouchableOpacity
                style={[styles.bookButton, { backgroundColor: '#e44444' }]}
                onPress={() => setShowAdd(false)}
              >
                <Text style={styles.bookText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.bookButton, { backgroundColor: '#38B000' }]}
                onPress={addDog}
              >
                <Text style={styles.bookText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 18, backgroundColor: '#FAF8E3', alignItems: 'center' },
  header: { fontSize: 26, fontWeight: 'bold', marginVertical: 12, color: '#1f2134', textAlign: 'center' },
  topTabs: { flexDirection: 'row', alignSelf: 'stretch', marginBottom: 12 },
  topTab: { flex: 1, paddingVertical: 10, borderBottomWidth: 2, borderBottomColor: 'transparent', alignItems: 'center' },
  topTabActive: { borderBottomColor: '#1f2134' },
  topTabText: { fontSize: 15, color: '#666' },
  topTabTextActive: { color: '#1f2134', fontWeight: 'bold' },
  input: { backgroundColor: '#fff', borderRadius: 14, borderColor: '#38B000', borderWidth: 2, padding: 10, marginBottom: 10, fontSize: 16, width: 280 },
  filterLabel: { fontSize: 17, color: '#19332e', fontWeight: 'bold', marginTop: 12, marginBottom: 6, alignSelf: 'flex-start' },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 6, marginTop: 2 },
  chip: { backgroundColor: '#F3F7ED', borderWidth: 2, borderColor: '#38B000', borderRadius: 18, paddingVertical: 6, paddingHorizontal: 16, margin: 4 },
  chipSelected: { backgroundColor: '#38B000', borderColor: '#38B000' },
  //orderRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 6, marginTop: 12 },
  //orderBtn: { backgroundColor: '#F3F7ED', borderWidth: 1, borderColor: '#38B000', borderRadius: 16, paddingVertical: 5, paddingHorizontal: 14, margin: 2 },
  
  gridWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  cardGrid: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 22,
    marginBottom: 12,
    overflow: 'hidden',
    elevation: 3,
  },
  cardImage: {
    width: '100%',
    height: 150,
  },
  cardInfo: {
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  cardName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    position: 'absolute',
    bottom: 36,
    left: 10,
  },
  cardBreed: {
    fontSize: 12,
    color: '#ffffff',
    position: 'absolute',
    bottom: 20,
    left: 10,
  },
  cardAge: {
    fontSize: 12,
    color: '#ffffff',
    position: 'absolute',
    bottom: 6,
    left: 10,
  },
  heartBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#ffffff',
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: '#e44444',
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteBadgeText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBox: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 22,
    width: 310,
  },
  modalHeader: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#38B000',
    marginBottom: 8,
    textAlign: 'center',
  },
  bookButton: {
    backgroundColor: '#38B000',
    borderRadius: 18,
    paddingVertical: 10,
    paddingHorizontal: 32,
  },
  bookText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});



