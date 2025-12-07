{/*import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, SafeAreaView } from 'react-native';
import { supabase } from '../supabaseClient';

export default function UserAuth({ navigation }) {
  const [mode, setMode] = useState('signup'); // 'signup' or 'login'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState(''); // for signup only
  const [phone, setPhone] = useState(''); // for signup only

  // Checkboxes (simplified)
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);

  // For logged in session
  const [user, setUser] = useState(null);

  async function handleSignup() {
    if (!acceptTerms || !acceptPrivacy) {
      Alert.alert('Accept terms and privacy!');
      return;
    }
    // Make account
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) Alert.alert(error.message);
    else {
      Alert.alert('Sign up successful! Now log in.');
      setMode('login');
    }
  }

  async function handleLogin() {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) Alert.alert(error.message);
    else {
      setUser(data.user);
      Alert.alert('Login successful!');
      // Now go to Home or any page
      navigation.replace('HomeScreen'); // or Matchmaking, etc.
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setUser(null);
    setMode('login');
    setEmail('');
    setPassword('');
    Alert.alert('Logged out!');
  }

  // UI
  if (!user && mode === 'signup') return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.back} onPress={() => setMode('login')}>
        <Text style={{ fontSize: 25 }}>←</Text>
      </TouchableOpacity>
      <Text style={styles.header}>Sign Up</Text>
      <TextInput style={styles.input} placeholder="Name" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      <TextInput style={styles.input} placeholder="Phone Number" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
      <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
      <View style={styles.termsBox}>
        <Text style={styles.termsText}>Before you continue, agree to:</Text>
        <CheckBoxRow checked={acceptTerms} setChecked={setAcceptTerms} label="I accept the Terms of Services" />
        <CheckBoxRow checked={acceptPrivacy} setChecked={setAcceptPrivacy} label="I acknowledge the Privacy policy." />
      </View>
      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setMode('login')}>
        <Text style={{ marginTop: 14, fontSize: 15, color: '#444' }}>
          Already have an account? Login
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );

  if (!user && mode === 'login') return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Login</Text>
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" />
      <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setMode('signup')}>
        <Text style={{ marginTop: 14, fontSize: 15, color: '#444' }}>
          New user? Sign Up
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );

  // Logged in state
  if (user) return (
    <View style={styles.container}>
      <Text style={styles.header}>Welcome!</Text>
      <Text>Email: {user.email}</Text>
      <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

// Row for a custom "checkbox"
function CheckBoxRow({ checked, setChecked, label }) {
  return (
    <TouchableOpacity
      onPress={() => setChecked(!checked)}
      style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 7 }}
    >
      <View style={{
        width: 21, height: 21, borderRadius: 6, borderWidth: 2,
        borderColor: '#776656', marginRight: 12, backgroundColor: checked ? '#FFDA3D' : '#fff', alignItems: 'center', justifyContent: 'center'
      }}>
        {checked && <Text style={{ fontSize: 16, fontWeight: 'bold' }}>✓</Text>}
      </View>
      <Text style={{ color: '#3b3e42', fontSize: 16 }}>{label}</Text>
    </TouchableOpacity>
  );
}

// ---- Styles ----
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', alignItems: 'center', paddingTop: 48 },
  header: { fontSize: 32, fontWeight: 'bold', color: '#1a1814', marginVertical: 16 },
  input: { width: 330, backgroundColor: '#f7f7fa', fontSize: 18, borderRadius: 15, padding: 13, marginVertical: 10, borderColor: '#eee', borderWidth: 2 },
  button: { marginTop: 30, backgroundColor: '#FFDA3D', padding: 15, borderRadius: 13, width: 340, alignItems: 'center', elevation: 3 },
  buttonText: { fontSize: 20, fontWeight: 'bold', color: '#232323' },
  termsBox: { backgroundColor: '#f6f8fa', padding: 18, borderRadius: 17, marginTop: 30, width: 355 },
  termsText: { fontSize: 16, fontWeight: 'bold', color: '#19202e', marginBottom: 11 },
  back: { position: 'absolute', top: 21, left: 12, zIndex: 1 },
});
*/}

{/*
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, SafeAreaView } from 'react-native';
import { supabase } from '../supabaseClient';

export default function UserAuth({ navigation }) {
  const [mode, setMode] = useState('signup'); // 'signup' or 'login'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const [acceptTerms, setAcceptTerms] = useState(false);
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);

  const [user, setUser] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user || null);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });
    return () => sub?.unsubscribe();
  }, []);

  async function handleSignup() {
    if (!acceptTerms || !acceptPrivacy) {
      Alert.alert('Please accept Terms & Privacy to continue.');
      return;
    }
    if (!email || !password) {
      Alert.alert('Email and password are required.');
      return;
    }
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password: password,
      options: {
        data: { name, phone }
      }
    });
    if (error) Alert.alert('Signup failed', error.message);
    else {
      Alert.alert('Sign up successful! Please check email if confirmation required.');
      setMode('login');
    }
  }

  async function handleLogin() {
    if (!email || !password) {
      Alert.alert('Email and password are required.');
      return;
    }
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password: password,
    });
    if (error) Alert.alert('Login failed', error.message);
    else {
      Alert.alert('Logged in!');
      navigation.replace('HomeScreen');
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setUser(null);
    Alert.alert('Logged out!');
  }

  if (user) {
    // Already logged in
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.header}>You are logged in!</Text>
        <Text style={{ marginTop: 8 }}>Email: {user.email}</Text>
        <TouchableOpacity style={styles.button} onPress={() => navigation.replace('HomeScreen')}>
          <Text style={styles.buttonText}>Go to Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, { backgroundColor: '#e44444' }]} onPress={handleLogout}>
          <Text style={styles.buttonText}>Logout</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  if (mode === 'login') {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.header}>Login</Text>
        <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" />
        <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setMode('signup')}>
          <Text style={styles.link}>New here? Sign Up</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  // Signup mode
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Sign Up</Text>
      <TextInput style={styles.input} placeholder="Name" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" />
      <TextInput style={styles.input} placeholder="Phone Number" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
      <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />

      <View style={styles.termsBox}>
        <Text style={styles.termsTitle}>Before you continue, agree to:</Text>
        <CheckRow checked={acceptTerms} setChecked={setAcceptTerms} label="I accept the Terms of Services" />
        <CheckRow checked={acceptPrivacy} setChecked={setAcceptPrivacy} label="I acknowledge the Privacy policy." />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setMode('login')}>
        <Text style={styles.link}>Already have an account? Login</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

function CheckRow({ checked, setChecked, label }) {
  return (
    <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 7 }} onPress={() => setChecked(!checked)}>
      <View
        style={{
          width: 20, height: 20, borderRadius: 6, borderWidth: 2,
          borderColor: '#666', marginRight: 10, backgroundColor: checked ? '#FFDA3D' : '#fff',
          alignItems: 'center', justifyContent: 'center'
        }}
      >
        {checked && <Text style={{ fontSize: 14 }}>✓</Text>}
      </View>
      <Text style={{ fontSize: 15, color: '#333' }}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', alignItems: 'center', paddingTop: 50 },
  header: { fontSize: 30, fontWeight: 'bold', marginBottom: 20, color: '#1b1b1b' },
  input: { width: 330, backgroundColor: '#f7f7fa', padding: 12, marginVertical: 8, borderRadius: 14, borderWidth: 2, borderColor: '#ececec', fontSize: 16 },
  button: { marginTop: 24, backgroundColor: '#FFDA3D', padding: 13, borderRadius: 14, width: 330, alignItems: 'center', elevation: 3 },
  buttonText: { fontSize: 18, fontWeight: 'bold', color: '#232323' },
  link: { marginTop: 16, fontSize: 15, color: '#555' },
  termsBox: { marginTop: 20, backgroundColor: '#f3f5f8', borderRadius: 14, padding: 16, width: 340 },
  termsTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 6, color: '#1e2230' },
});
*/}

import { useEffect, useState } from 'react';
import {
  Alert,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { supabase } from '../supabaseClient';

export default function UserAuth({ navigation }) {
  const [mode, setMode] = useState('signup'); // 'signup' or 'login'

  const [name, setName] = useState('');       // username
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);

  const [user, setUser] = useState(null);

  // watch session so Drawer and Auth know if logged in
useEffect(() => {
  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((_event, session) => {
    setUser(session?.user || null);
  });

  return () => {
    subscription.unsubscribe();
  };
}, []);


  // ---------- SIGNUP ----------
  async function handleSignup() {
    if (!name || !email || !password) {
      Alert.alert('Please fill username, email and password.');
      return;
    }
    if (!acceptTerms || !acceptPrivacy) {
      Alert.alert('Please accept Terms and Privacy Policy.');
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password: password,
      options: {
        data: { name, phone },   // this stores username & phone
      },
    });

    if (error) {
      Alert.alert('Signup failed', error.message);
      return;
    }

    Alert.alert('Sign up successful! Now login with your email and password.');
    setMode('login');
  }

  // ---------- LOGIN ----------
  async function handleLogin() {
    if (!email || !password) {
      Alert.alert('Please enter email and password.');
      return;
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password: password,
    });

    if (error) {
      Alert.alert('Login failed', error.message);
      return;
    }

    Alert.alert('Logged in!');
    // IMPORTANT: make sure "HomeScreen" exists in your navigator with this exact name
    navigation.replace('MainDrawer');
  }

  // ---------- LOGOUT (optional here) ----------
  async function handleLogout() {
    await supabase.auth.signOut();
    setUser(null);
    Alert.alert('Logged out!');
  }

  // If already logged in, show small screen
  if (user) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.header}>You are logged in</Text>
        <Text style={{ marginTop: 8 }}>Email: {user.email}</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.replace('MainDrawer')}
        >
          <Text style={styles.buttonText}>Go to Home</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#e44444' }]}
          onPress={handleLogout}
        >
          <Text style={styles.buttonText}>Logout</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  // ---------- LOGIN UI ----------
  if (mode === 'login') {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.header}>Login</Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />

        <View style={styles.passwordRow}>
          <TextInput
            style={[styles.input, { flex: 1, marginBottom: 0 }]}
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity
            style={styles.showButton}
            onPress={() => setShowPassword(!showPassword)}
          >
            <Text style={{ color: '#333' }}>
              {showPassword ? 'Hide' : 'Show'}
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setMode('signup')}>
          <Text style={styles.link}>New user? Sign Up</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  // ---------- SIGNUP UI ----------
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Sign Up</Text>

      <TextInput
        style={styles.input}
        placeholder="Username"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Phone Number"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />

      <View style={styles.passwordRow}>
        <TextInput
          style={[styles.input, { flex: 1, marginBottom: 0 }]}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
        />
        <TouchableOpacity
          style={styles.showButton}
          onPress={() => setShowPassword(!showPassword)}
        >
          <Text style={{ color: '#333' }}>
            {showPassword ? 'Hide' : 'Show'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.termsBox}>
        <Text style={styles.termsTitle}>
          Before you continue, agree to:
        </Text>

        <CheckRow
          checked={acceptTerms}
          setChecked={setAcceptTerms}
          label="I accept the Terms of Services"
        />
        <CheckRow
          checked={acceptPrivacy}
          setChecked={setAcceptPrivacy}
          label="I acknowledge the Privacy policy."
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setMode('login')}>
        <Text style={styles.link}>Already have an account? Login</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

// small checkbox row
function CheckRow({ checked, setChecked, label }) {
  return (
    <TouchableOpacity
      onPress={() => setChecked(!checked)}
      style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 7 }}
    >
      <View
        style={{
          width: 20,
          height: 20,
          borderRadius: 6,
          borderWidth: 2,
          borderColor: '#666',
          marginRight: 10,
          backgroundColor: checked ? '#FFDA3D' : '#fff',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {checked && <Text style={{ fontSize: 14 }}>✓</Text>}
      </View>
      <Text style={{ fontSize: 15, color: '#333' }}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    paddingTop: 50,
  },
  header: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#1b1b1b',
  },
  input: {
    width: 330,
    backgroundColor: '#f7f7fa',
    padding: 12,
    marginVertical: 8,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#ececec',
    fontSize: 16,
  },
  passwordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 330,
    marginVertical: 8,
  },
  showButton: {
    marginLeft: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: '#f0f0f0',
  },
  button: {
    marginTop: 24,
    backgroundColor: '#FFDA3D',
    padding: 13,
    borderRadius: 14,
    width: 330,
    alignItems: 'center',
    elevation: 3,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#232323',
  },
  link: {
    marginTop: 16,
    fontSize: 15,
    color: '#555',
  },
  termsBox: {
    marginTop: 20,
    backgroundColor: '#f3f5f8',
    borderRadius: 14,
    padding: 16,
    width: 340,
  },
  termsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
    color: '#1e2230',
  },
});
