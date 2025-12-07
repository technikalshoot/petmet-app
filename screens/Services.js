import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Image, TouchableOpacity, Alert, Modal, TextInput } from 'react-native';

// Dummy service providers
const SERVICES = [
  {
    id: '1',
    title: 'Breeding Consultation', 
    icon: require('../assets/breeds/labrador.png'),
    description: "Get guidance on safe, ethical dog breeding and match recommendations.",
    provider: "Dr. Kiran | 6+ years experience | Pune Dog Clinic",
    price: '₹700',
    duration: '30 min',
  },
  {
    id: '2',
    title: 'Health & Wellness Advice',
    icon: require('../assets/breeds/germanshepherd.png'),
    description: "Talk with a certified vet for nutrition tips, vaccination, and pet health.",
    provider: "Dr. Meena | 8+ years | Mumbai Healthy Pets",
    price: '₹500',
    duration: '20 min',
  },
  {
    id: '3',
    title: 'Dog Training Support',
    icon: require('../assets/breeds/americanbully.png'),
    description: "Access dog trainers for behavior issues, obedience, and fun classes.",
    provider: "Coach Ram | 5 years | Paw Positive",
    price: '₹900',
    duration: '1 hour',
  },
  {
    id: '4',
    title: 'Legal & Certification',
    icon: require('../assets/breeds/labrador.png'),
    description: "Help with breeding paperwork, kennel club registration, and local laws.",
    provider: "Ms. Guha | 11 years | PetLegal India",
    price: '₹600',
    duration: 'As needed',
  },
];

// BookingCard for simple status rendering
function BookingCard({ booking }) {
  return (
    <View style={styles.bookingCard}>
      <Text style={styles.bookingTitle}>{booking.service}</Text>
      <Text style={{fontSize: 14}}>{booking.provider}</Text>
      <Text style={{color: '#333', fontSize: 13}}>
        {booking.date} {booking.time ? '| ' + booking.time : ''}
      </Text>
      <Text style={[styles.statusText, booking.status === 'Confirmed' ? styles.confirmed : styles.pending]}>
        {booking.status}
      </Text>
    </View>
  );
}

export default function Services() {
  // For modal booking form
  const [showModal, setShowModal] = useState(false);
  const [currentService, setCurrentService] = useState(null);

  // Booking form fields
  const [userName, setUserName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');

  // Booking list (mock local)
  const [bookings, setBookings] = useState([
    // Demo booking record
    {service: 'Health & Wellness Advice', provider: 'Dr. Meena', date: '2025-11-20', time: '12:00', status: 'Confirmed'}
  ]);

  // Open booking modal
  function openBooking(service) {
    setCurrentService(service);
    setUserName('');
    setDate('');
    setTime('');
    setNotes('');
    setShowModal(true);
  }

  // On booking submit
  function submitBooking() {
    if (!userName || !date) {
      Alert.alert('Error', 'Please fill your name and a date.');
      return;
    }
    setBookings([
      ...bookings,
      {
        service: currentService.title,
        provider: currentService.provider,
        date,
        time,
        status: 'Pending',
        notes,
      }
    ]);
    setShowModal(false);
    Alert.alert('Booked!', 'Your request is pending confirmation.');
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Our Services</Text>
      {SERVICES.map(service => (
        <View style={styles.card} key={service.id}>
          <Image source={service.icon} style={styles.icon} />
          <Text style={styles.servicetitle}>{service.title}</Text>
          <Text style={styles.desc}>{service.description}</Text>
          <Text style={{color: "#19332e", fontWeight: "bold", marginBottom: 4, fontSize: 15, textAlign: 'center'}}>
            {service.provider}
          </Text>
          <Text style={styles.price}>
            {service.price} | {service.duration}
          </Text>
          <TouchableOpacity
            style={styles.bookButton}
            onPress={() => openBooking(service)}
          >
            <Text style={styles.bookText}>Book</Text>
          </TouchableOpacity>
        </View>
      ))}

      {/* Modal Booking Form */}
      <Modal visible={showModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalHeader}>Book {currentService?.title}</Text>
            <Text style={styles.desc}>{currentService?.provider}</Text>
            <TextInput
              style={styles.input}
              placeholder="Your name"
              value={userName}
              onChangeText={setUserName}
            />
            <TextInput
              style={styles.input}
              placeholder="Preferred date (YYYY-MM-DD)"
              value={date}
              onChangeText={setDate}
            />
            <TextInput
              style={styles.input}
              placeholder="Preferred time (optional, e.g. 14:00)"
              value={time}
              onChangeText={setTime}
            />
            <TextInput
              style={styles.input}
              placeholder="Notes (any special request)"
              value={notes}
              onChangeText={setNotes}
              multiline
            />
            <View style={{flexDirection: 'row', justifyContent: 'space-evenly'}}>
              <TouchableOpacity
                style={[styles.bookButton, {marginRight: 10, backgroundColor:'#e44444'}]}
                onPress={() => setShowModal(false)}
              >
                <Text style={styles.bookText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.bookButton, {backgroundColor:'#38B000'}]}
                onPress={submitBooking}
              >
                <Text style={styles.bookText}>Book</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* My Bookings */}
      <Text style={styles.subHeader}>My Bookings</Text>
      {bookings.length === 0 && (<Text style={{color:'#888'}}>No bookings yet.</Text>)}
      {bookings.length > 0 && bookings.map((b, idx) =>
        <BookingCard booking={b} key={idx} />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 18, backgroundColor: '#FAF8E3', alignItems: 'center', },
  header: { fontSize: 26, fontWeight: 'bold', marginVertical: 12, color: '#38B000', textAlign: 'center', },
  subHeader: { fontSize: 21, fontWeight: 'bold', marginTop:22, color:'#38B000', alignSelf: 'flex-start'},
  card: { backgroundColor: '#fff', borderRadius: 20, padding: 22, alignItems: 'center', marginVertical: 12, width: 320,
    borderWidth: 2, borderColor: '#38B000', shadowColor: '#000', shadowOffset: {width:0, height:2}, shadowOpacity:.13, shadowRadius:6 },
  icon: { width: 60, height: 60, borderRadius: 30, marginBottom: 10 },
  servicetitle: { fontSize: 18, fontWeight: 'bold', color: '#19332e', marginBottom: 8, },
  desc: { textAlign: 'center', fontSize: 15, marginBottom: 10, color: '#333' },
  price: { color:'#333', fontSize: 15, fontWeight: '600', marginBottom: 10 },
  bookButton: { backgroundColor: '#38B000', borderRadius: 18, paddingVertical: 10, paddingHorizontal: 32, marginTop: 5 },
  bookText: { color: '#fff', fontWeight: 'bold', fontSize: 16, },
  // Booking Card
  bookingCard: { backgroundColor: '#f7fff2', borderRadius: 18, padding: 16, minWidth: 270, marginVertical: 10,
    borderWidth: 1, borderColor: '#38B000', shadowColor: '#000', shadowOffset:{width:0,height:1}, shadowOpacity:.05, shadowRadius:4 },
  bookingTitle: { fontWeight: 'bold', fontSize: 16, color: '#2a4d28', marginBottom: 2, },
  statusText: { fontSize: 15, fontWeight: 'bold', marginTop: 4 },
  confirmed: { color: '#38B000' },
  pending: { color: '#d8a51f' },
  // Modal styles
  modalOverlay: { flex: 1, backgroundColor:'rgba(0,0,0,0.30)', alignItems:'center', justifyContent:'center' },
  modalBox: { backgroundColor:'#fff', borderRadius:18, padding:22, width:310, },
  modalHeader: { fontSize:21, fontWeight:'bold', color:'#38B000', marginBottom:8, textAlign:'center' },
  input: {
    backgroundColor: '#f5f8f2',
    borderRadius: 12,
    borderColor: '#38B000',
    borderWidth: 1,
    padding: 10,
    marginVertical: 5,
    fontSize: 15,
    width: '100%',
  },
});
