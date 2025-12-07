import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';

export default function Appointments({ navigation }) {
  const [tab, setTab] = useState('Past');            // 'Upcoming' or 'Past'
  const [category, setCategory] = useState('Pet Grooming');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Appointments</Text>
        <View style={{ width: 24 }} /> 
      </View>

      <View style={styles.topRow}>
        <View style={styles.tabsRow}>
          <TabButton label="Upcoming" active={tab === 'Upcoming'} onPress={() => setTab('Upcoming')} />
          <TabButton label="Past" active={tab === 'Past'} onPress={() => setTab('Past')} />
        </View>

        <View style={styles.dropdownWrapper}>
          <TouchableOpacity
            style={styles.dropdownButton}
            onPress={() => setDropdownOpen(!dropdownOpen)}
          >
            <Text style={styles.dropdownText}>{category}</Text>
          </TouchableOpacity>

          {dropdownOpen && (
            <View style={styles.dropdownMenu}>
              <TouchableOpacity
                style={styles.dropdownItem}
                onPress={() => {
                  setCategory('Pet Grooming');
                  setDropdownOpen(false);
                }}
              >
                <Text style={styles.dropdownItemText}>Pet Grooming</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.dropdownItem}
                onPress={() => {
                  setCategory('Veterinarians');
                  setDropdownOpen(false);
                }}
              >
                <Text style={styles.dropdownItemText}>Veterinarians</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>

      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>No appointments yet!</Text>
        <Text style={styles.emptySubtitle}>
          Book your first appointment to see it here.
        </Text>
      </View>
    </SafeAreaView>
  );
}

function TabButton({ label, active, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.tabButton, active && styles.tabButtonActive]}
      onPress={onPress}
    >
      <Text style={[styles.tabText, active && styles.tabTextActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingTop: 40,
    paddingBottom: 16,
  },
  backArrow: {
    fontSize: 38,
    color: '#222',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222222',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    marginBottom: 12,
  },
  tabsRow: {
    flexDirection: 'row',
  },
  tabButton: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 25,
    backgroundColor: '#f2f2f7',
    marginRight: 10,
  },
  tabButtonActive: {
    backgroundColor: '#1d2143',
  },
  tabText: {
    fontSize: 15,
    color: '#777',
    fontWeight: '500',
  },
  tabTextActive: {
    color: '#ffffff',
  },
  dropdownWrapper: {
    marginLeft: 'auto',
  },
  dropdownButton: {
    backgroundColor: '#f3f4f8',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 10,
    elevation: 3,
  },
  dropdownText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#30344d',
  },
  dropdownMenu: {
    position: 'absolute',
    top: 46,
    right: 0,
    backgroundColor: '#f3f4f8',
    borderRadius: 30,
    paddingVertical: 14,
    paddingHorizontal: 12,
    elevation: 7,
  },
  dropdownItem: {
    paddingVertical: 6,
  },
  dropdownItemText: {
    fontSize: 16,
    color: '#30344d',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1f211c',
    marginBottom: 12,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#4b4f43',
    marginBottom: 100,
    textAlign: 'center',
  },
});
