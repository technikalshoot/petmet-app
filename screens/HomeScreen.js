{/*import * as React from 'react';
import { View, Text, StyleSheet, ImageBackground, Image, TouchableOpacity, Modal, TextInput, FlatList } from 'react-native';
import { useFonts } from 'expo-font';

export default function HomeScreen({ navigation }) {
  const [fontsLoaded] = useFonts({
    'DynaPuff-Medium': require('../assets/fonts/DynaPuff-Medium.ttf'),
  });

  // Chatbot state
  const [chatVisible, setChatVisible] = React.useState(false);
  const [messages, setMessages] = React.useState([
    { id: '1', text: "Hi! 👋 I'm PetMet. Need help with dog breeding, registration, or finding breeds?" }
  ]);
  const [input, setInput] = React.useState('');

  // Simple bot reply
  const handleSend = () => {
    if (input.trim().length === 0) return;
    setMessages(prev => [
      ...prev,
      { id: String(prev.length + 1), text: input }
    ]);

    // Simulate bot response (replace with actual chatbot logic later)
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          id: String(prev.length + 1),
          text: "Thanks for your question! We'll connect you with the right info soon."
        }
      ]);
    }, 1000);

    setInput('');
  };

  if (!fontsLoaded) {
    return null;
  }
  return (
    <ImageBackground
      source={{
        uri:
          'https://images.unsplash.com/photo-1546238232-20216dec9f72?q=80&w=1468&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      }}
      style={styles.background}
      blurRadius={5}
      imageStyle={{ resizeMode: 'cover' }}
    >
      {/* BURGER MENU BUTTON -- top left corner */}
/*      <TouchableOpacity
        style={styles.burger}
        onPress={() => {
          navigation.openDrawer();
        }}
      >
        <Text style={{ fontSize: 36, color: '#213A1B', fontWeight: 'bold' }}>☰</Text>
      </TouchableOpacity>
      
      <View style={styles.container}>
        <Image source={require('../assets/images/logo.png')} style={styles.logoImage} />
        <Text style={styles.title}>India's Finest Dog Breeding Service</Text>
        <Image source={{ uri: 'https://images.unsplash.com/photo-1571707175780-7b9e2c0fa604?crop=entropy&cs=srgb&fm=jpg&ixid=M3w0OTUyODh8MHwxfHNlYXJjaHwyOXx8ZG9nJTIwYnJlZWRpbmd8ZW58MHwwfHx8MTc1NDU3NjIxMnww&ixlib=rb-4.1.0&q=85&w=1400&q=80&auto=format&dpr=2&fit=clip' }} style={styles.dogImage} />
        <Text style={styles.subtitle}>Connecting hearts through responsible dog breeding.</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('RegisterPet')}
        >
          <Text style={styles.buttonText}>Register Your Loving Pet</Text>
        </TouchableOpacity>
        {/*<TouchableOpacity
          style={{ backgroundColor: '#38B000', padding: 16, borderRadius: 16, margin: 16 }}
          onPress={() => navigation.navigate('Breed Overview')}
        >
          <Text style={{ color: '#fff', fontWeight: 'bold', textAlign: 'center' }}>See All Breeds</Text>
        </TouchableOpacity>*/
/*      </View>

      {/* Floating Chatbot Button */
/*      <TouchableOpacity
        style={styles.chatBotButton}
        onPress={() => setChatVisible(true)}
      >
        <Text style={{ fontSize: 28, color: '#fff' }}>💬</Text>
      </TouchableOpacity>

      {/* Chatbot Modal */
/*      <Modal
        animationType="slide"
        transparent={true}
        visible={chatVisible}
        onRequestClose={() => setChatVisible(false)}
      >
        <View style={styles.chatModalOverlay}>
          <View style={styles.chatModal}>
            <View style={styles.chatHeader}>
              <Text style={styles.chatTitle}>PetMet Chatbot</Text>
              <TouchableOpacity onPress={() => setChatVisible(false)}>
                <Text style={styles.closeButton}>✖</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={messages}
              renderItem={({ item }) => (
                <View style={styles.messageBubble}>
                  <Text style={styles.messageText}>{item.text}</Text>
                </View>
              )}
              keyExtractor={(item) => item.id}
              style={styles.messageList}
            />
            <View style={styles.inputRow}>
              <TextInput
                style={styles.textInput}
                placeholder="Type your message..."
                value={input}
                onChangeText={setInput}
                onSubmitEditing={handleSend}
                returnKeyType="send"
              />
              <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
                <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Send</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  burger: {
    position: 'absolute',
    top: 42,
    left: 20,
    zIndex: 10,
    padding: 8,
    backgroundColor: '#e1f31f',
    borderRadius: 30
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logoImage: {
    width: 180,
    height: 80,
    marginBottom: 20,
    resizeMode: 'contain',
  },
  dogImage: {
    width: 300,
    height: 300,
    borderRadius: 150,
    marginBottom: 20,
    resizeMode: 'cover',
  },
  button: {
    backgroundColor: '#38B000',
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 32,
    marginTop: 24,
  },
  buttonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  title: {
    fontFamily: 'DynaPuff-Medium',
    fontSize: 32,
    color: '#ffffffff',
    textAlign: 'center',
    margin: 20,
  },
  subtitle: {
    fontFamily: 'DynaPuff-Medium',
    fontSize: 18,
    //fontWeight: 'bold',
    color: '#154b19ff',
    textAlign: 'center',
    marginBottom: 20,
  },
  chatBotButton: {
    position: 'absolute',
    right: 25,
    bottom: 735,
    backgroundColor: '#e1f31f',
    padding: 16,
    borderRadius: 35,
    elevation: 6,
    shadowColor: '#e1f31f',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  chatModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'flex-end',
  },
  chatModal: {
    backgroundColor: '#fff',
    minHeight: 320,
    maxHeight: '70%',
    borderTopRightRadius: 24,
    borderTopLeftRadius: 24,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 11,
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 2,
    borderBottomColor: '#38B000',
    paddingBottom: 8,
    marginBottom: 6,
  },
  chatTitle: {
    fontWeight: 'bold',
    fontSize: 19,
    color: '#154b19',
  },
  closeButton: {
    fontSize: 22,
    color: '#38B000',
    fontWeight: 'bold',
  },
  messageList: {
    flexGrow: 0,
    marginBottom: 12,
    maxHeight: 140,
  },
  messageBubble: {
    backgroundColor: '#eafae2',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 12,
    marginVertical: 4,
    alignSelf: 'flex-start',
    maxWidth: '92%',
  },
  messageText: {
    color: '#213A1B',
    fontFamily: 'DynaPuff-Medium',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  textInput: {
    flex: 1,
    backgroundColor: '#f3f3f3',
    borderRadius: 12,
    padding: 10,
    fontSize: 15,
    marginRight: 8,
  },
  sendButton: {
    backgroundColor: '#38B000',
    borderRadius: 14,
    paddingVertical: 8,
    paddingHorizontal: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
*/




/*import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, ImageBackground, Image, TouchableOpacity, ScrollView, Animated, Modal, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { useFonts } from 'expo-font';
import { Ionicons, FontAwesome5, MaterialIcons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';

// ----- Service Data -----
const SERVICES = [
  {
    key: 'consultation',
    icon: <FontAwesome5 name="user-md" size={32} color="#209a50" />,
    title: 'Breeding Consultation',
    details: 'Talk to experts on dog breeding practices, health, and bloodline support.',
    buttonLabel: 'Consult Now',
    nav: 'Consultation'
  },
  {
    key: 'breeds',
    icon: <FontAwesome5 name="dog" size={32} color="#209a50" />,
    title: 'Overview of Breeds',
    details: 'Browse detailed info on local and premium dog breeds available in Pune.',
    buttonLabel: 'View Breeds',
    nav: 'BreedOverview'
  },
  {
    key: 'registration',
    icon: <MaterialIcons name="assignment" size={32} color="#209a50" />,
    title: 'Dog Registration Assistance',
    details: 'Get help to register your dog, link health documents and training info.',
    buttonLabel: 'Register Dog',
    nav: 'RegisterDog'
  },
  {
    key: 'doctor',
    icon: <Ionicons name="medical" size={32} color="#209a50" />,
    title: 'Doctor Consultation',
    details: 'Consult with certified vets for quick health checks and advice.',
    buttonLabel: 'Book Doctor',
    nav: 'DoctorConsult'
  },
  {
    key: 'walker',
    icon: <FontAwesome5 name="walking" size={32} color="#209a50" />,
    title: 'Dog Walker Service',
    details: 'Find a trusted dog walker for exercise, fitness or daily routines.',
    buttonLabel: 'Find Walker',
    nav: 'DogWalker'
  },
];

// ----- Main Component -----
export default function HomeScreen({ navigation }) {
  const [fontsLoaded] = useFonts({
    'DynaPuff-Medium': require('../assets/fonts/DynaPuff-Medium.ttf'),
  });
  const [chatVisible, setChatVisible] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatLog, setChatLog] = useState([]);

  if (!fontsLoaded) return null;

  function handleSendMessage() {
    if (chatMessage.trim()) {
      setChatLog([...chatLog, { from: 'me', text: chatMessage }]);
      setChatMessage('');
      // Replace with real API for chat integration (Firebase/SendBird etc).
    }
  }

  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1546238232-20216dec9f72?auto=format&fit=cover&w=1200&q=80', }}
      style={styles.background}
      blurRadius={2}
    >
      <TouchableOpacity style={styles.burger} onPress={() => navigation.openDrawer()}>
        <Ionicons name="menu" size={36} color="#21603b" />
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Image source={require('../assets/images/logo.png')} style={styles.logoImage} />
        <View style={styles.heroSection}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1571707175780-7b9e2c0fa604?crop=entropy&cs=srgb&fm=jpg&ixid=M3w0OTUyODh8MHwxfHNlYXJjaHwyOXx8ZG9nJTIwYnJlZWRpbmd8ZW58MHwwfHx8MTc1NDU3NjIxMnww&ixlib=rb-4.1.0&q=85&w=1400&q=80&auto=format&dpr=2&fit=clip'
            }}
            style={styles.mainDogImage}
          />
          <Text style={styles.title}>Pune's Finest Dog Breeding Service</Text>
        </View>
        <TouchableOpacity style={styles.registerButton} onPress={() => navigation.navigate('RegisterPet')}>
          <Text style={styles.registerButtonText}>Register Your Loving Pet</Text>
        </TouchableOpacity>
        <Text style={styles.sectionHeader}>Services & Features</Text>
        <View style={styles.serviceList}>
          {/* ----- CHOOSE WHICH BANNER TO UNCOMMENT! ----- */
         /* {SERVICES.map((svc) => (
            // <BlurBanner {...svc} key={svc.key} onPress={() => navigation.navigate(svc.nav)} />
            <GradientBanner {...svc} key={svc.key} onPress={() => navigation.navigate(svc.nav)} />
          ))}
        </View>
        <Text style={styles.subtitle}>
          Connecting hearts through responsible dog breeding in Pune.
        </Text>
        <Text style={styles.joinText}>Join the community today!</Text>
      </ScrollView>

      {/* Floating Chat Button */
      /*<TouchableOpacity style={styles.chatBubble} onPress={() => setChatVisible(true)}>
        <Ionicons name="chatbubble-ellipses" size={34} color="#fff" />
      </TouchableOpacity>
      {/* Chat Modal */
      /*<Modal visible={chatVisible} animationType="slide" transparent>
        <View style={styles.modalBackdrop}>
          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.modalContent}>
            <Text style={styles.modalTitle}>PetMet Chat</Text>
            <ScrollView style={styles.chatMessages}>
              {chatLog.map((item, idx) => (
                <View key={idx} style={[styles.chatMsg, item.from === 'me' ? styles.myMsg : styles.otherMsg]}>
                  <Text style={styles.chatMsgText}>{item.text}</Text>
                </View>
              ))}
            </ScrollView>
            <View style={styles.chatInputRow}>
              <TextInput
                style={styles.input}
                value={chatMessage}
                placeholder="Type your message…"
                onChangeText={setChatMessage}
                onSubmitEditing={handleSendMessage}
              />
              <TouchableOpacity style={styles.sendBtn} onPress={handleSendMessage}>
                <Ionicons name="send" size={26} color="#38B000" />
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.closeModalBtn} onPress={() => setChatVisible(false)}>
              <Text style={{ fontWeight: 'bold', color: '#299a54', fontSize: 16 }}>Close</Text>
            </TouchableOpacity>
          </KeyboardAvoidingView>
        </View>
      </Modal>
    </ImageBackground>
  );
}

// ----- Blurry Banner Version -----
function BlurBanner({ icon, title, details, buttonLabel, onPress }) {
  const scale = useRef(new Animated.Value(1)).current;
  const handlePressIn = () => Animated.spring(scale, { toValue: 0.96, useNativeDriver: true }).start();
  const handlePressOut = () => {
    Animated.spring(scale, { toValue: 1, friction: 3, useNativeDriver: true }).start();
    onPress && onPress();
  };
  return (
    <BlurView intensity={40} tint="light" style={bannerStyles.bannerContainer}>
      <View style={bannerStyles.iconCircle}>{icon}</View>
      <View style={bannerStyles.textHolder}>
        <Text style={bannerStyles.bannerTitle}>{title}</Text>
        <Text style={bannerStyles.bannerDetails}>{details}</Text>
        <Animated.View style={{ transform: [{ scale }] }}>
          <TouchableOpacity
            style={bannerStyles.bannerButton}
            activeOpacity={0.75}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
          >
            <Text style={bannerStyles.bannerButtonText}>{buttonLabel}</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </BlurView>
  );
}

// ----- Main Styles -----
const styles = StyleSheet.create({
  background: { flex: 1 },
  burger: { position: 'absolute', top: 40, right: 20, zIndex: 10, padding: 8, borderRadius: 24 },
  chatBubble: {
    position: 'absolute', right: 22, bottom: 32, zIndex: 50,
    backgroundColor: '#38B000', width: 60, height: 60,
    borderRadius: 30, alignItems: 'center', justifyContent: 'center', elevation: 8,
    shadowColor: '#299a54', shadowOpacity: 0.35, shadowOffset: { width: 1, height: 4 }, shadowRadius: 8,
  },
  contentContainer: { paddingTop: 25, paddingBottom: 88, alignItems: 'center', backgroundColor: 'transparent' },
  logoImage: { width: 180, height: 60, resizeMode: 'contain', alignSelf: 'center', marginBottom: 10, marginTop: 3 },
  heroSection: { alignItems: 'center', marginBottom: 16 },
  mainDogImage: { width: 250, height: 250, borderRadius: 125, marginBottom: 12, resizeMode: 'cover', borderWidth: 7, borderColor: '#FCFDFC', shadowColor: '#333', shadowRadius: 40, shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.35 },
  title: { fontFamily: 'DynaPuff-Medium', fontSize: 30, color: '#21603b', textAlign: 'center', marginBottom: 8, marginTop: 2 },
  registerButton: { backgroundColor: '#256d36', borderRadius: 26, paddingVertical: 16, paddingHorizontal: 36, alignSelf: 'center', marginTop: 6, marginBottom: 12, shadowColor: '#254a14', shadowOpacity: 0.16, shadowOffset: { width: 2, height: 3 } },
  registerButtonText: { color: '#fff', fontSize: 20, fontWeight: 'bold', textAlign: 'center', letterSpacing: 0.2 },
  sectionHeader: { fontFamily: 'DynaPuff-Medium', fontSize: 19, color: '#299a54', textAlign: 'center', marginBottom: 6, marginTop: 4, letterSpacing: 0.2 },
  serviceList: { width: '100%', marginBottom: 0, marginTop: 2 },
  subtitle: { fontFamily: 'DynaPuff-Medium', fontSize: 15, fontWeight: '600', color: '#154b19', textAlign: 'center', marginTop: 22, marginBottom: 3 },
  joinText: { fontSize: 13, color: '#174b27', textAlign: 'center', marginBottom: 18 },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.28)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { backgroundColor: '#fff', borderRadius: 20, padding: 22, width: '84%', minHeight: 260, maxHeight: '80%', elevation: 4 },
  modalTitle: { fontSize: 17, fontWeight: 'bold', color: '#256d36', marginBottom: 10, textAlign: 'center' },
  chatMessages: { maxHeight: 180, marginBottom: 8 },
  chatMsg: { padding: 7, borderRadius: 12, marginVertical: 2, maxWidth: '80%' },
  myMsg: { backgroundColor: '#dbffe3', alignSelf: 'flex-end' },
  otherMsg: { backgroundColor: '#f2f2f2', alignSelf: 'flex-start' },
  chatMsgText: { fontSize: 15 },
  chatInputRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6, borderTopWidth: 1, borderColor: '#daf6e8', paddingTop: 6 },
  input: { flex: 1, padding: 10, borderRadius: 12, backgroundColor: '#ecfae3', fontSize: 15, marginRight: 8 },
  sendBtn: { backgroundColor: '#eafaf2', borderRadius: 22, padding: 8 },
  closeModalBtn: { alignSelf: 'center', marginTop: 16, marginBottom: 4, padding: 6 },
});
*/

import * as React from 'react';
import { View, Text, StyleSheet, ImageBackground, Image, TouchableOpacity, Linking, Platform } from 'react-native';
import { useFonts } from 'expo-font';

export default function HomeScreen({ navigation }) {
  const [fontsLoaded] = useFonts({
    'DynaPuff-Medium': require('../assets/fonts/DynaPuff-Medium.ttf'),
  });

  // WhatsApp phone number (change this to YOUR number in international format)
  const whatsAppNumber = '+918180828571';
  const defaultMessage = encodeURIComponent('Hi! I am interested in dog breeding services.');

  // Open WhatsApp on press
  const openWhatsAppChat = () => {
    let url = '';
    if (Platform.OS === 'android' || Platform.OS === 'ios') {
      url = `whatsapp://send?phone=${whatsAppNumber}&text=${defaultMessage}`;
    } else {
      url = `https://wa.me/${whatsAppNumber.replace('+', '')}?text=${defaultMessage}`;
    }
    Linking.openURL(url).catch((err) => {
      alert('Could not open WhatsApp. Please install WhatsApp or use web.');
    });
  };

  if (!fontsLoaded) {
    return null;
  }
  return (
    <ImageBackground
      source={{
        uri: 'https://images.unsplash.com/photo-1546238232-20216dec9f72?q=80&w=1468&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      }}
      style={styles.background}
      blurRadius={5}
      imageStyle={{ resizeMode: 'cover' }}
    >
      <TouchableOpacity
        style={styles.burger}
        onPress={() => {
          navigation.openDrawer();
        }}
      >
        <Text style={{ fontSize: 25, color: '#ffffffff', fontWeight: 'regular' }}>☰</Text>
      </TouchableOpacity>

      <View style={styles.container}>
        <Image source={require('../assets/images/logo.png')} style={styles.logoImage} />
        <Text style={styles.title}>Pune's Own Dog Breeding Service</Text>
        <Image source={{ uri: 'https://images.unsplash.com/photo-1571707175780-7b9e2c0fa604?crop=entropy&cs=srgb&fm=jpg&ixid=M3w0OTUyODh8MHwxfHNlYXJjaHwyOXx8ZG9nJTIwYnJlZWRpbmd8ZW58MHwwfHx8MTc1NDU3NjIxMnww&ixlib=rb-4.1.0&q=85&w=1400&q=80&auto=format&dpr=2&fit=clip' }} style={styles.dogImage} />
        <Text style={styles.subtitle}>Connecting hearts through responsible dog breeding.</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('RegisterPet')}
        >
          <Text style={styles.buttonText}>Register Your Loving Pet</Text>
        </TouchableOpacity>
      </View>

      {/* WhatsApp Chat Floating Button */}
      <TouchableOpacity
        style={styles.whatsAppButton}
        onPress={openWhatsAppChat}
      >
        <Text style={{ fontSize: 20, color: '#fff' }}>💬</Text>
        {/*<Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 15 }}></Text>*/}
      </TouchableOpacity>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  burger: {
    position: 'absolute',
    top: 42,
    left: 18,
    zIndex: 10,
    padding: 8,
    backgroundColor: 'transparent',
    borderRadius: 24
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: 40,
  },
  logoImage: {
    width: 200,
    height: 100,
    marginBottom: 1,
    resizeMode: 'contain',
  },
  dogImage: {
    width: 300,
    height: 300,
    borderRadius: 150,
    marginBottom: 20,
    resizeMode: 'cover',
  },
  button: {
    backgroundColor: '#a2ff00ff',
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 32,
    marginTop: 24,
  },
  buttonText: {
    color: '#4b802aff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  title: {
    fontFamily: 'DynaPuff-Medium',
    fontSize: 32,
    color: '#ffffffff',
    textAlign: 'center',
    margin: 20,
  },
  subtitle: {
    fontFamily: 'DynaPuff-Medium',
    fontSize: 18,
    //fontWeight: 'bold',
    color: '#154b19ff',
    textAlign: 'center',
    marginBottom: 20,
  },
  whatsAppButton: {
    position: 'absolute',
    right: 20,
    bottom: 65,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#c0d761ff', // WhatsApp green
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 40,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
});
