import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { MaterialIcons, FontAwesome5, Feather, Ionicons, Entypo, MaterialCommunityIcons } from '@expo/vector-icons';
import { supabase } from '../supabaseClient'; // Fix the path as per your project!

export default function DrawerContent(props) {
  // user state
  const [user, setUser] = useState(null);

  // On open, check Supabase session for logged in user
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user || null);
    });
    // Listen for changes (login/logout)
    const { data: subscription } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });
    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  // LOGOUT logic
  async function handleLogout() {
    const { error } = await supabase.auth.signOut();
    if (error) Alert.alert("Logout failed", error.message);
    else {
      setUser(null);
      Alert.alert("Logged out!");
      props.navigation.navigate('UserAuth'); // Go to login screen
    }
  }

  // LOGIN logic (just go to UserAuth screen)
  function handleLogin() {
    props.navigation.navigate('UserAuth'); // Make sure you have UserAuth in your Stack/Drawe
  }

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={{ flex: 1 }}>
      <View style={styles.profile}>
        <Image
          source={require('../assets/profile.png')}
          style={styles.avatar}
        />
        <View>
          <Text style={styles.profileName}>{user ? (user.user_metadata?.name || user.email) : "Welcome!"}</Text>
          <Text style={styles.profileMail}>{user ? user.email : "Please sign in"}</Text>
        </View>
        <TouchableOpacity style={styles.editAvatar} onPress={() => alert('Profile picture edit coming soon!')}>
          <Feather name="edit-2" size={19} color="#666" />
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        {/* Example burger menu items */}
        <DrawerItem
          icon={<MaterialCommunityIcons name="heart-multiple" size={22} color="#19202e" />}
          label="MatchMaker" subtitle="Match A Date"
          onPress={() => props.navigation.navigate('MatchMaker')}
        />
        <DrawerItem
          icon={<MaterialIcons name="calendar-today" size={22} color="#19202e" />}
          label="Appointments" subtitle="See your scheduled appointments"
          onPress={() => props.navigation.navigate('Appointments')}
        />
        <DrawerItem
          icon={<FontAwesome5 name="crown" size={21} color="#19202e" />}
          label="Subscription" subtitle="Manage your premium plan"
          onPress={() => props.navigation.navigate('Subscription')}
        />
        <DrawerItem
          icon={<MaterialCommunityIcons name="dog" size={23} color="#19202e" />}
          label="Manage Pets" subtitle="Manage your pet profiles"
          onPress={() => props.navigation.navigate('ManagePets')}
        />
        <DrawerItem
          icon={<Entypo name="location-pin" size={23} color="#19202e" />}
          label="Services" subtitle="Pet Services near you"
          onPress={() => props.navigation.navigate('Services')}
        />
        <DrawerItem
          icon={<Ionicons name="chatbox-ellipses-outline" size={23} color="#19202e" />}
          label="Messages" subtitle="See recent conversation."
          onPress={() => props.navigation.navigate('Messages')}
        />
        <DrawerItem
          icon={<Feather name="settings" size={20} color="#19202e" />}
          label="KYC" subtitle="User KYC"
          rightIcon={<MaterialIcons name="error-outline" size={21} color="#e33939" />}
          onPress={() => props.navigation.navigate('KYC')}
        />
      </View>

      {/* LOGIN/LOGOUT BUTTON */}

      {user ? (
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>LOGOUT</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogin}>
          <Text style={styles.logoutText}>SIGN IN / SIGN UP</Text>
        </TouchableOpacity>
      )}
    </DrawerContentScrollView>
  );
}

function DrawerItem({ icon, label, subtitle, onPress, rightIcon }) {
  return (
    <TouchableOpacity style={styles.drawerItem} onPress={onPress}>
      {icon}
      <View style={{ flex: 1, marginLeft: 14 }}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
      {rightIcon && <View>{rightIcon}</View>}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  profile: {
    flexDirection: 'row', alignItems: 'center', padding: 18, paddingTop: 26,
    backgroundColor: '#fff', borderBottomColor: "#eee", borderBottomWidth: 1,
    marginBottom: 17
  },
  avatar: { width: 55, height: 55, borderRadius: 32, marginRight: 10 },
  profileName: { fontSize: 22, fontWeight: 'bold', color: '#222' },
  profileMail: { fontSize: 16, color: '#777' },
  editAvatar: { marginLeft: 'auto', backgroundColor:'#fff', borderRadius: 22, padding: 7, elevation:1 },
  section: { flex: 1 },
  drawerItem: {
    flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: "#eee",
    backgroundColor: "#fff"
  },
  label: { fontSize: 17, fontWeight: 'bold', color: '#23243a' },
  subtitle: { fontSize: 14, color: '#53556e', marginTop: 1 },
  logoutBtn: { alignSelf: 'center', margin: 30 },
  logoutText: { fontSize: 17, letterSpacing: 2, color: '#65657f', fontWeight: 'bold' },
});