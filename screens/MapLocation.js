import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Switch, Dimensions, TouchableOpacity, TextInput, Linking } from 'react-native';
import MapView, { Marker, Circle, Callout } from 'react-native-maps';
import MapViewClustering from 'react-native-map-clustering';
import * as Location from 'expo-location';

// List of dogs ("mates") -- add more as needed
const OTHER_DOGS = [
  { id: 'beagle', latitude: 18.5208, longitude: 73.8567, title: 'Buddy (Beagle)', description: 'Priya - Pune', },
  { id: 'lab', latitude: 18.522, longitude: 73.862, title: 'Max (Labrador)', description: 'Tina - Pune', },
  { id: 'indie', latitude: 18.515, longitude: 73.865, title: 'Simba (Indie)', description: 'Raj - Pune', },
  { id: 'boxer', latitude: 18.525, longitude: 73.860, title: 'Coco (Boxer)', description: 'Yash - Pune', },
  { id: 'gsd', latitude: 18.518, longitude: 73.855, title: 'Tommy (GSD)', description: 'Chinmay - Pune', },
  // ...add more dogs for clusters
];

// Helper: Find distance (Haversine)
function getDistance(lat1, lon1, lat2, lon2) {
  function toRad(x) { return x * Math.PI / 180; }
  const R = 6371; // km
  const dLat = toRad(lat2-lat1);
  const dLon = toRad(lon2-lon1);
  const a = Math.sin(dLat/2)*Math.sin(dLat/2) +
    Math.cos(toRad(lat1))*Math.cos(toRad(lat2))*
    Math.sin(dLon/2)*Math.sin(dLon/2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

export default function MapLocation() {
  // User location state
  const [userLoc, setUserLoc] = useState(null);
  const [showZone, setShowZone] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDog, setSelectedDog] = useState(null);
  const [filteredDogs, setFilteredDogs] = useState(OTHER_DOGS);

  const WALK_RADIUS = 1600;

  // Get user location
  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;
      let loc = await Location.getCurrentPositionAsync({});
      setUserLoc(loc.coords);
    })();
  }, []);

  useEffect(() => {
    // Filter dogs live as user types (by name or owner)
    const filtered = OTHER_DOGS.filter(dog =>
      dog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dog.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredDogs(filtered);
  }, [searchTerm]);

  // Region for map
  const region = userLoc
    ? { latitude: userLoc.latitude, longitude: userLoc.longitude, latitudeDelta: 0.03, longitudeDelta: 0.03 }
    : { latitude: 18.5204, longitude: 73.8567, latitudeDelta: 0.07, longitudeDelta: 0.07 };

  // Tap-to-directions handler
  function openDirections(dog) {
    if (!userLoc) return;
    const url = `https://www.google.com/maps/dir/?api=1&origin=${userLoc.latitude},${userLoc.longitude}&destination=${dog.latitude},${dog.longitude}`;
    Linking.openURL(url);
  }

  // Search nearby (within 2km radius)
  function filterNearby() {
    if (!userLoc) return;
    const filtered = OTHER_DOGS.filter(dog =>
      getDistance(userLoc.latitude, userLoc.longitude, dog.latitude, dog.longitude) < 2
    );
    setFilteredDogs(filtered);
  }

  // Reset filters
  function resetFilters() {
    setFilteredDogs(OTHER_DOGS);
    setSearchTerm('');
  }

  return (
    <View style={{ flex: 1 }}>
      {/* Search and buttons */}
      <View style={styles.topBar}>
        <TextInput
          style={styles.searchBox}
          placeholder="Search mate by name or owner..."
          value={searchTerm}
          onChangeText={setSearchTerm}
        />
        <TouchableOpacity style={styles.topBtn} onPress={filterNearby}>
          <Text style={styles.topBtnText}>Nearby</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.topBtn,{backgroundColor:'#c7edc7'}]} onPress={resetFilters}>
          <Text style={[styles.topBtnText,{color:'#38B000'}]}>Show All</Text>
        </TouchableOpacity>
      </View>

      {/* MapView with clustering */}
      <MapViewClustering
        style={styles.map}
        initialRegion={region}
        region={region}
        showsUserLocation={true}
        clusterColor="#38B000"
        radius={45}
        clusterTextColor="#fff"
        clusterBorderColor="#38B000"
        animationEnabled
      >
        {/* Walking zone for user */}
        {showZone && userLoc && (
          <Circle
            center={{ latitude: userLoc.latitude, longitude: userLoc.longitude }}
            radius={WALK_RADIUS}
            fillColor="rgba(48, 176, 0, 0.1)"
            strokeColor="#38B000"
          />
        )}
        {/* User marker */}
        {userLoc && (
          <Marker
            coordinate={userLoc}
            title="You"
            description="Your current location"
            pinColor="#38B000"
          />
        )}

        {/* Clustered mate markers */}
        {filteredDogs.map(dog => (
          <Marker
            key={dog.id}
            coordinate={{ latitude: dog.latitude, longitude: dog.longitude }}
            title={dog.title}
            pinColor="#e09810"
            onPress={() => setSelectedDog(dog)}
          >
            <Callout tooltip={false}>
              <View style={styles.calloutCard}>
                <Text style={styles.calloutTitle}>{dog.title}</Text>
                <Text style={{color:'#555', marginVertical:2}}>{dog.description}</Text>
                {userLoc && (
                  <TouchableOpacity
                    style={styles.directionBtn}
                    onPress={() => openDirections(dog)}
                  >
                    <Text style={{color:'#fff', fontWeight:'bold', fontSize:15}}>Get Directions</Text>
                  </TouchableOpacity>
                )}
              </View>
            </Callout>
          </Marker>
        ))}
      </MapViewClustering>

      {/* Panel: show walking zone + info */}
      <View style={styles.bottomPanel}>
        <View style={{ flexDirection: 'row', alignItems: 'center', width: '100%' }}>
          <Switch value={showZone} onValueChange={setShowZone} thumbColor={showZone ? "#38B000" : "#ccc"} />
          <Text style={{ marginLeft: 8, fontSize: 15, color: '#1d4d1d' }}>Show my Walkie Zones</Text>
        </View>
        {showZone && (
          <Text style={{ color: '#333', marginTop: 5 }}>Radius: 1 mile</Text>
        )}
        <Text style={{ fontSize: 14, color: '#555', marginTop: 7 }}>
          Tap a mate’s marker to see their name, then tap "Get Directions"!
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
  topBar: {
    position:'absolute',top:12,left:10,right:10,zIndex:99,flexDirection:'row',alignItems:'center'
  },
  searchBox: {
    flex: 1,
    backgroundColor:'#fff',
    paddingHorizontal:12,
    paddingVertical:8,
    fontSize:15,
    borderRadius:14,
    marginRight:8,
    borderWidth:1.5,
    borderColor:'#38B000'
  },
  topBtn: {
    backgroundColor:'#38B000',
    borderRadius:14,
    paddingVertical:8,
    paddingHorizontal:13,
    marginLeft:3,
  },
  topBtnText: {color:'#fff',fontWeight:'bold',fontSize:14},
  calloutCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 12,
    minWidth: 165,
    alignItems: 'center',
    elevation: 2,
  },
  calloutTitle: {
    fontWeight:'bold',
    color:'#38B000',
    fontSize:16,
    marginBottom:2,
  },
  directionBtn: {
    backgroundColor:'#38B000',
    paddingVertical:7,
    paddingHorizontal:22,
    borderRadius:13,
    marginTop:8,
  },
  bottomPanel: {
    position: 'absolute',
    bottom: 22,
    left: 16,
    right: 16,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    elevation: 6,
    shadowColor: '#000', shadowOpacity: 0.1, shadowOffset: { width: 0, height: 4 },
    alignItems: 'flex-start',
  },
});
