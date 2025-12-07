import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

export default function BreedDetail({ route }) {
  const { breed } = route.params;
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      <Image
  source={typeof breed.image === 'string'
    ? { uri: breed.image }
    : breed.image
  }
  style={styles.image}
/>
      <Text style={styles.name}>{breed.name}</Text>
      <Text style={styles.desc}>{breed.description}</Text>
      <Text style={{ marginVertical: 10, fontWeight: 'bold' }}>Temperament:</Text>
      <View style={styles.tagsRow}>
        {breed.tags.map(tag => (
          <View key={tag} style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ))}
      </View>
      {/* You can add more breed info here, such as suitability, health, etc. */}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAF8E3' },
  image: { width: '100%', height: 200, borderRadius: 18, marginBottom: 20 },
  name: { color: '#38B000', fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  desc: { fontSize: 16, color: '#222' },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 12 },
  tag: { backgroundColor: '#E0FFE0', borderRadius: 14, paddingVertical: 5, paddingHorizontal: 12, marginRight: 7, marginBottom: 7 },
  tagText: { color: '#106400', fontWeight: 'bold', fontSize: 14 },
});
