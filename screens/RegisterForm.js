import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, TouchableOpacity, Alert, Image, ScrollView, Switch } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useFonts } from 'expo-font';

const BREEDS = [
  'Labrador', 'German Shepherd', 'Golden Retriever', 'Bulldog', 'Beagle', 'Shih Tzu',
  'Pug', 'Mixed', 'Other',
];

const TEMPERAMENTS = [
  'Playful', 'Calm', 'Shy', 'Friendly', 'Energetic', 'Social', 'Dominant', 'Quiet', 'Anxious', 'Alert', 'Confident', 'Curious', 'Clingy', 'Independent',
];

const ACTIVITIES = [
  'Running', 'Swimming', 'Fetch', 'Cuddling', 'Agility', 'Relaxing'
];

const INTENTS = [
  'Playdate', 'Friendship', 'Socialization', 'Breeding', 'Fostering', 'Adoption'
];

export default function RegisterForm({ navigation }) {
  // Stage management
  const [step, setStep] = useState(1);
  const [fontsLoaded] = useFonts({
    'DynaPuff-Medium': require('../assets/fonts/DynaPuff-Medium.ttf'),
  });

  // Step 1 fields
  const [ownerName, setOwnerName] = useState('');
  const [contact, setContact] = useState('');
  const [preferredMethod, setPreferredMethod] = useState('App Chat');
  const [error, setError] = useState('');

  // Step 2 fields
  const [dogImages, setDogImages] = useState([]); // Array of image URIs
  const [imgError, setImgError] = useState('');

  // Step 3 fields
  const [dogName, setDogName] = useState('');
  const [dogDOB, setDogDOB] = useState('');
  const [dogGender, setDogGender] = useState('Male');
  const [dogBreed, setDogBreed] = useState('');
  const [breedSuggestions, setBreedSuggestions] = useState([]);
  const [dogWeight, setDogWeight] = useState('');
  const [dogHeight, setDogHeight] = useState('');
  const [basicError, setBasicError] = useState('');

  // Step 4: Temperament
  const [selectedTemps, setSelectedTemps] = useState([]);
  const [tempError, setTempError] = useState('');
  const [dogDesc, setDogDesc] = useState('');

  // Step 5: Breeding history
  const [isFirstBreeding, setIsFirstBreeding] = useState(true);
  const [breedSessionNum, setBreedSessionNum] = useState('');
  const [breederExperience, setBreederExperience] = useState('First-time');

  // Step 6: Health & certificates
  const [vaccinated, setVaccinated] = useState(false);
  const [spayed, setSpayed] = useState(false);
  const [medicalHistory, setMedicalHistory] = useState('');
  const [dietNotes, setDietNotes] = useState('');
  const [certImages, setCertImages] = useState([]);

  // Step 7: Activities & Intent
  const [energy, setEnergy] = useState('Moderate');
  const [selectedActs, setSelectedActs] = useState([]);
  const [selectedIntents, setSelectedIntents] = useState([]);
  const [companionPref, setCompanionPref] = useState('');
  const [restrictionNotes, setRestrictionNotes] = useState('');

  // Step 8: Location & privacy
  const [location, setLocation] = useState('');
  const [privacyGeneral, setPrivacyGeneral] = useState(true);

  // Step 9: Story
  const [dogStory, setDogStory] = useState('');

  // Allow only alphabets and space for owner name
  function handleOwnerNameChange(text) {
    setOwnerName(text.replace(/[^a-zA-Z ]/g, ''));
  }

  // Breed autosuggest:
  function handleBreedChange(text) {
    setDogBreed(text);
    setBreedSuggestions(BREEDS.filter(b =>
      b.toLowerCase().includes(text.toLowerCase()) && text.length > 0
    ));
  }

  // Image upload
  async function pickImage(setImages, images, setImgError) {
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsMultipleSelection: true,
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    let uris = [];
    if (result.assets) uris = result.assets.map(asset => asset.uri);
    else if (result.selected) uris = result.selected.map(item => item.uri);
    else if (result.uri) uris = [result.uri];

    // Only unique URIs
    const newUris = uris.filter(newUri => !images.includes(newUri));
    if (newUris.length > 0) {
    setImages([...images, ...newUris]);
    setImgError(''); // <-- Clear error after successful upload
    }
  }
  // Place "toggleTemperament" function right here!
  function toggleTemperament(tag) {
    setSelectedTemps(selectedTemps.includes(tag)
      ? selectedTemps.filter(t => t !== tag)
      : [...selectedTemps, tag]);
  }

  // For favorite activities multi-select
function toggleActivity(activity) {
  setSelectedActs(selectedActs.includes(activity)
    ? selectedActs.filter(a => a !== activity)
    : [...selectedActs, activity]);
}

// For allowed intents multi-select
function toggleIntent(intent) {
  setSelectedIntents(selectedIntents.includes(intent)
    ? selectedIntents.filter(i => i !== intent)
    : [...selectedIntents, intent]);
}


  // Stage 1: Owner details
  if (step === 1) {
    return (
      <View style={styles.formContainer}>
        <Text style={styles.heading}>Owner Registration</Text>
        <Text style={styles.label}>Owner's Name <Text style={styles.required}>*</Text></Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Elisa, Will, or Mr. DogLover"
          value={ownerName}
          onChangeText={handleOwnerNameChange}
        />

        <Text style={styles.label}>Mobile number or Email <Text style={styles.required}>*</Text></Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 987654**** or will@email.com"
          keyboardType="email-address"
          value={contact}
          onChangeText={setContact}
        />

        <Text style={styles.label}>Preferred Contact Mode</Text>
        <View style={styles.buttonRow}>
          {['App Chat', 'Call', 'Message'].map(method => (
            <TouchableOpacity
              key={method}
              style={[
                styles.methodButton,
                preferredMethod === method && styles.methodButtonSelected,
              ]}
              onPress={() => setPreferredMethod(method)}
            >
              <Text
                style={{
                  color: preferredMethod === method ? '#fff' : '#242424',
                  fontWeight: 'bold',
                }}
              >
                {method}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <TouchableOpacity
          style={styles.nextButton}
          onPress={() => {
            if (!ownerName || !contact) {
              setError('Please fill in all required fields.');
            } else {
              setError('');
              setStep(2); // Move to stage 2.
            }
          }}
        >
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
        <Text style={styles.tip}>Tip: Use a name/nickname you want other pet owners to see!</Text>
      </View>
    );
  }

  // Stage 2: Dog Profile photos
  if (step === 2) {
    return (
      <View style={styles.formContainer}>
        <TouchableOpacity
          style={styles.backArrow}
          onPress={() => setStep(prev => Math.max(1, prev - 1))}
          disabled={step === 1} // Optional: disable on first step
        >
          <Text style={{ fontSize: 28, color: '#ffffffff', fontWeight: 'bold' }}>{'<-'} </Text>
        </TouchableOpacity>

        <Text style={styles.heading}>Dog Profile Photo</Text>
        <Text style={styles.label}>
          Upload dog's recent face and body photos <Text style={styles.required}>*</Text>
        </Text>
        <Text style={[styles.tip, { marginBottom: 16, fontStyle: 'italic' }]}>
          Example: Take front, side, and playful shots. Upload at least 3 images.
        </Text>
        <TouchableOpacity style={styles.transparentButton} 
          onPress={() => pickImage(setDogImages, dogImages, setImgError)}>
          <Text style={styles.transparentButtonText}>Pick Dog Photo(s)</Text>
        </TouchableOpacity>
        <ScrollView horizontal contentContainerStyle={{ marginVertical: 14 }}>
          {dogImages.map((uri) => (
            <View key={uri} style={{ position: 'relative', marginRight: 10 }}>
              <Image
                source={{ uri }}
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: 10,
                  borderWidth: 2,
                  borderColor: '#38B000',
                }}
              />
              <TouchableOpacity
                style={styles.removeImageButton}
                onPress={() => setDogImages(dogImages.filter(item => item !== uri))}
              >
                <Text style={styles.removeImageText}>✕</Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
        {imgError ? <Text style={styles.error}>{imgError}</Text> : null}
        <TouchableOpacity
          style={styles.nextButton}
          onPress={() => {
            if (dogImages.length === 0) {
              setImgError('Please upload at least 1 pet pic.');
            } else {
              setImgError('');
              setStep(3);
            }
          }}
        >
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Stage 3: Dog Basic Details
if (step === 3) {
  return (
    <View style={{ flex: 0.55 }}>
      {/* Previous arrow at top left of page, NOT inside formContainer */}
      <TouchableOpacity
        style={styles.backArrow}
        onPress={() => setStep(prev => Math.max(1, prev - 1))}
      >
        <Text style={{ fontSize: 28, color: '#ffffffff', fontWeight: 'bold' }}>{'<-'}</Text>
      </TouchableOpacity>
        {/* This heading is frozen at the top */}
        <Text style={styles.heading}>Dog's Basic Details</Text>

        {/* All other content is scrollable */}
        {/*<ScrollView
          contentContainerStyle={{ alignItems: 'center', paddingVertical: 10, paddingHorizontal: 16 }}
        >*/}
        <ScrollView
          contentContainerStyle={{
          alignItems: 'flex-start',
          paddingVertical: 0,
          paddingHorizontal: 0,
        }}
        keyboardShouldPersistTaps="handled"
      >        
          <View style={styles.formContainer}>
            <Text style={styles.label}>Dog’s Name <Text style={styles.required}>*</Text></Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Bruno"
              value={dogName}
              onChangeText={setDogName} />
            <Text style={styles.label}>Date of Birth or Age <Text style={styles.required}>*</Text></Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 2 years or 15/08/2021"
              value={dogDOB}
              onChangeText={setDogDOB} />
            <Text style={styles.label}>Gender <Text style={styles.required}>*</Text></Text>
            <View style={styles.buttonRow}>
              {['Male', 'Female'].map(gen => (
                <TouchableOpacity
                  key={gen}
                  style={[styles.methodButton, dogGender === gen && styles.methodButtonSelected]}
                  onPress={() => setDogGender(gen)}
                >
                  <Text style={{
                    color: dogGender === gen ? '#fff' : '#242424',
                    fontWeight: 'bold'
                  }}>
                    {gen}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.label}>Breed <Text style={styles.required}>*</Text></Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Type breeds for mixed, Labrador"
              value={dogBreed}
              onChangeText={setDogBreed} />
            {/* Breed autosuggest */}
            {breedSuggestions.map(breed => <TouchableOpacity key={breed}
              style={{ padding: 6, borderBottomWidth: 1, borderColor: '#ccc', backgroundColor: '#fff' }}
              onPress={() => { setDogBreed(breed); setBreedSuggestions([]); } }>
              <Text>{breed}</Text>
            </TouchableOpacity>
            )}
            <Text style={styles.label}>Weight (kg)<Text style={styles.required}>*</Text></Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 28"
              value={dogWeight}
              keyboardType="numeric"
              onChangeText={setDogWeight} />
            <Text style={styles.label}>Height (cm)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 60"
              value={dogHeight}
              keyboardType="numeric"
              onChangeText={setDogHeight} />
            {basicError ? <Text style={styles.error}>{basicError}</Text> : null}
            <TouchableOpacity
              style={styles.nextButton}
              onPress={() => {
                if (!dogName || !dogDOB || !dogGender || !dogBreed) {
                  setBasicError('Please fill in all required fields.');
                } else {
                  setBasicError('');
                  setStep(4);
                }
              } }
            >
              <Text style={styles.nextButtonText}>Next</Text>
            </TouchableOpacity>
            <Text style={styles.tip}>Tip: For mixed breeds, enter all visible breeds separated by commas.</Text>
          </View>
        </ScrollView>
      </View>
  );
}
// --- Step 4: Temperament & Description ---
  if (step === 4) {
    return (
      <View style={styles.formContainer}>
        <TouchableOpacity
        style={styles.backArrow}
        onPress={() => setStep(prev => Math.max(1, prev - 1))}
      >
        <Text style={{ fontSize: 28, color: '#ffffffff', fontWeight: 'bold' }}>{'<-'}</Text>
      </TouchableOpacity>
        <Text style={styles.heading}>Temperament</Text>
        <Text style={[styles.label, { marginBottom: 8 }]}>Select dog's temperament (2-3 tags)<Text style={styles.required}>*</Text></Text>
        <View style={styles.multiRow}>
          {TEMPERAMENTS.map(tag => (
            <TouchableOpacity key={tag}
              style={[
                styles.tagButton,
                selectedTemps.includes(tag) && styles.tagButtonSelected,
              ]}
              onPress={() => toggleTemperament(tag)}>
              <Text style={{ color: selectedTemps.includes(tag) ? '#fff' : '#242424', fontWeight: 'bold' }}>
                {tag}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.label}>Describe dog’s interactions (pets, kids, adults, environment)</Text>
        <TextInput
          style={[styles.input, { height: 60 }]}
          multiline
          placeholder="Describe briefly..."
          value={dogDesc}
          onChangeText={setDogDesc}
        />
        {tempError ? <Text style={styles.error}>{tempError}</Text> : null}
        <TouchableOpacity style={styles.nextButton}
          onPress={() => {
            if (selectedTemps.length < 1) 
              setTempError('Pick at least one temperament');
            else { 
              setTempError(''); 
              setStep(5); }
          }}>
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      </View>
    );
  }
  // --- Step 5: Breeding History ---
 if (step === 5) {
  return (
    <View style={styles.formContainer}>
      <TouchableOpacity
        style={styles.backArrow}
        onPress={() => setStep(prev => Math.max(1, prev - 1))}
      >
        <Text style={{ fontSize: 28, color: '#ffffffff', fontWeight: 'bold' }}>{'<-'}</Text>
      </TouchableOpacity>
      <Text style={styles.heading}>Breeding History</Text>
      
      {/* Yes/No for First Breeding Session */}
      <Text style={styles.label}>Is this your dog’s first breeding session?<Text style={styles.required}>*</Text></Text>
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.methodButton, isFirstBreeding === true && styles.methodButtonSelected]}
          onPress={() => setIsFirstBreeding(true)}
        >
          <Text style={{ color: isFirstBreeding === true ? '#fff' : '#242424', fontWeight: 'bold' }}>Yes</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.methodButton, isFirstBreeding === false && styles.methodButtonSelected]}
          onPress={() => setIsFirstBreeding(false)}
        >
          <Text style={{ color: isFirstBreeding === false ? '#fff' : '#242424', fontWeight: 'bold' }}>No</Text>
        </TouchableOpacity>
      </View>
      
      {/* Conditional input if No */}
      {!isFirstBreeding && (
        <>
          <Text style={styles.label}>How many sessions done last year?</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. 2"
            value={breedSessionNum}
            keyboardType="numeric"
            onChangeText={setBreedSessionNum}
          />
        </>
      )}
      <Text style={styles.label}>Your experience as breeder</Text>
      <View style={styles.buttonRow}>
        {['First-time', 'Experienced'].map(exp => (
          <TouchableOpacity key={exp}
            style={[styles.methodButton, breederExperience === exp && styles.methodButtonSelected]}
            onPress={() => setBreederExperience(exp)}>
            <Text style={{ color: breederExperience === exp ? '#fff' : '#242424', fontWeight: 'bold' }}>{exp}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={styles.nextButton} onPress={() => setStep(6)}>
        <Text style={styles.nextButtonText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
}
  // --- Step 6: Health / Certificates ---
  if (step === 6) {
    // Remove certificate handler (if needed)
  function removeCert(uri) {
    setCertImages(certImages.filter(item => item !== uri));
  }
  return (
    <View style={styles.formContainer}>
      <TouchableOpacity
        style={styles.backArrow}
        onPress={() => setStep(prev => Math.max(1, prev - 1))}
      >
        <Text style={{ fontSize: 28, color: '#ffffffff', fontWeight: 'bold' }}>{'<-'}</Text>
      </TouchableOpacity>
      <Text style={[styles.heading]}>Health & Documents</Text>
      <ScrollView
        contentContainerStyle={{
          alignItems: 'flex-start',
          paddingVertical: 50,
          paddingHorizontal: 20,
        }}
        keyboardShouldPersistTaps="handled"
      >
      {/* Vaccinated - Yes/No */}
      <Text style={styles.label}>Vaccinated?<Text style={styles.required}>*</Text></Text>
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[
            styles.methodButton,
            vaccinated === true && styles.methodButtonSelected,
          ]}
          onPress={() => setVaccinated(true)}
        >
          <Text style={{ color: vaccinated ? '#fff' : '#242424', fontWeight: 'bold' }}>Yes</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.methodButton,
            vaccinated === false && styles.methodButtonSelected,
          ]}
          onPress={() => setVaccinated(false)}
        >
          <Text style={{ color: vaccinated === false ? '#fff' : '#242424', fontWeight: 'bold' }}>No</Text>
        </TouchableOpacity>
      </View>

      {/* Neutered/Spayed - Yes/No */}
      <Text style={styles.label}>Neutered/Spayed?<Text style={styles.required}>*</Text></Text>
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[
            styles.methodButton,
            spayed === true && styles.methodButtonSelected,
          ]}
          onPress={() => setSpayed(true)}
        >
          <Text style={{ color: spayed ? '#fff' : '#242424', fontWeight: 'bold' }}>Yes</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.methodButton,
            spayed === false && styles.methodButtonSelected,
          ]}
          onPress={() => setSpayed(false)}
        >
          <Text style={{ color: spayed === false ? '#fff' : '#242424', fontWeight: 'bold' }}>No</Text>
        </TouchableOpacity>
      </View>

      {/* Medical History input with stable width */}
      <Text style={styles.label}>Medical History (allergies, treatment)</Text>
      <TextInput
        style={[styles.input, { width: '100%', maxWidth: 380 }]}
        placeholder="Describe briefly..."
        value={medicalHistory}
        onChangeText={setMedicalHistory}
        multiline
      />

      {/* Dietary Notes input with stable width */}
      <Text style={styles.label}>Dietary Notes</Text>
      <TextInput
        style={[styles.input, { width: '100%', maxWidth: 380 }]}
        placeholder="Any dietary restrictions/needs?"
        value={dietNotes}
        onChangeText={setDietNotes}
        multiline
      />

      <Text style={styles.label}>Upload documents (certificates, vaccination)<Text style={styles.required}>*</Text></Text>
      <TouchableOpacity style={styles.transparentButton}
        onPress={() => pickImage(setCertImages, certImages, setImgError)}>
        <Text style={styles.transparentButtonText}>Pick Certificate(s)</Text>
      </TouchableOpacity>
      <ScrollView horizontal contentContainerStyle={{ marginVertical: 14 }}>
        {certImages.map((uri) => (
          <View key={uri} style={{ position: 'relative', marginRight: 10 }}>
            <Image source={{ uri }} style={styles.uploadPreviewImg} />
            <TouchableOpacity style={styles.removeImageButton} onPress={() => removeCert(uri)}>
              <Text style={styles.removeImageText}>✕</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
      {imgError ? <Text style={styles.error}>{imgError}</Text> : null}
      <TouchableOpacity
        style={styles.nextButton}
        onPress={() => {
          if (certImages.length === 0) {
            setImgError('Please upload mandatory certificates.');
          } else {
            setImgError('');
            setStep(7);
          }
        }}
      >
        <Text style={styles.nextButtonText}>Next</Text>
      </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

  // --- Step 7: Activity, Intent, Preferences ---
  if (step === 7) {
  return (
    <View style={{ flex: 1 }}>
      <TouchableOpacity
        style={styles.backArrow}
        onPress={() => setStep(prev => Math.max(1, prev - 1))}
      >
        <Text style={{ fontSize: 28, color: '#ffffffff', fontWeight: 'bold' }}>{'<-'}</Text>
      </TouchableOpacity>
      <Text style={[styles.heading, { marginTop: 40 }]}>Activity & Intent</Text>
      <ScrollView
        contentContainerStyle={{
          alignItems: 'flex-start',
          paddingVertical: 50,
          paddingHorizontal: 20,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.label}>Select dog's energy level</Text>
        <View style={styles.buttonRow}>
          {['Low', 'Moderate', 'High'].map(level => (
            <TouchableOpacity key={level} style={[styles.methodButton, energy === level && styles.methodButtonSelected]} onPress={() => setEnergy(level)}>
              <Text style={{ color: energy === level ? '#fff' : '#242424', fontWeight: 'bold' }}>{level}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.label}>Favorite activities</Text>
        <View style={styles.multiRow}>
          {ACTIVITIES.map(act => (
            <TouchableOpacity key={act} style={[styles.tagButton, selectedActs.includes(act) && styles.tagButtonSelected]} onPress={() => toggleActivity(act)}>
              <Text style={{ color: selectedActs.includes(act) ? '#fff' : '#242424', fontWeight: 'bold' }}>{act}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.label}>Intent (select one or more)</Text>
        <View style={styles.multiRow}>
          {INTENTS.map(intent => (
            <TouchableOpacity key={intent} style={[styles.tagButton, selectedIntents.includes(intent) && styles.tagButtonSelected]} onPress={() => toggleIntent(intent)}>
              <Text style={{ color: selectedIntents.includes(intent) ? '#fff' : '#242424', fontWeight: 'bold' }}>{intent}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.label}>Companion preferences</Text>
        <TextInput
          style={[styles.input, { width: '100%', maxWidth: 380 }]}
          placeholder="e.g. Prefers calm dogs, small breeds"
          value={companionPref}
          onChangeText={setCompanionPref}
          multiline
        />
        <Text style={styles.label}>Restrictions</Text>
        <TextInput
          style={[styles.input, { width: '100%', maxWidth: 380 }]}
          placeholder="e.g. Open to adoption, only social"
          value={restrictionNotes}
          onChangeText={setRestrictionNotes}
          multiline
        />
        <TouchableOpacity style={styles.nextButton} onPress={() => setStep(8)}>
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

  // --- Step 8: Location ---
  if (step === 8) {
    return (
      <View style={styles.formContainer}>
        <TouchableOpacity
        style={styles.backArrow}
        onPress={() => setStep(prev => Math.max(1, prev - 1))}
      >
        <Text style={{ fontSize: 28, color: '#ffffffff', fontWeight: 'bold' }}>{'<-'}</Text>
      </TouchableOpacity>
        <Text style={styles.heading}>Location</Text>
        <Text style={styles.label}>City and Neighborhood</Text>
        <TextInput style={styles.input} placeholder="e.g. Pune, Magarpatta" value={location} onChangeText={setLocation} />
        <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 12 }}>
          <Switch value={privacyGeneral} onValueChange={setPrivacyGeneral} />
          <Text style={{ marginLeft: 12 }}>{privacyGeneral ? 'Show only city (privacy)' : 'Show full location'}</Text>
        </View>
        <TouchableOpacity style={styles.nextButton} onPress={() => setStep(9)}>
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      </View>
    );
  }
  // --- Step 9: Dog Story ---
  if (step === 9) {
    return (
      <View style={styles.formContainer}>
        <TouchableOpacity
        style={styles.backArrow}
        onPress={() => setStep(prev => Math.max(1, prev - 1))}
      >
        <Text style={{ fontSize: 28, color: '#ffffffff', fontWeight: 'bold' }}>{'<-'}</Text>
      </TouchableOpacity>
        <Text style={styles.heading}>Dog Story</Text>
        <Text style={styles.label}>Share your dog’s story, quirks, or habits (optional)</Text>
        <TextInput style={[styles.input, { height: 80 }]} multiline placeholder="e.g. Loves morning walks, howls at music..." value={dogStory} onChangeText={setDogStory} />
        <TouchableOpacity style={styles.nextButton} onPress={() => setStep(10)}>
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      </View>
    );
  }
  // --- Step 10: Review & Submit ---
  if (step === 10) {
    return (
      <View style={styles.formContainer}>
        <TouchableOpacity
        style={styles.backArrow}
        onPress={() => setStep(prev => Math.max(1, prev - 1))}
      >
        <Text style={{ fontSize: 28, color: '#ffffffff', fontWeight: 'bold' }}>{'<-'}</Text>
      </TouchableOpacity>
        <Text style={styles.heading}>Review & Submit</Text>
        <Text style={{ color: '#ffffffff' }}>Review information below before submitting (show a summary here in production)</Text>
        <TouchableOpacity style={styles.nextButton} onPress={() => Alert.alert("Submitted!", "Your profile will be reviewed. You'll be notified soon.")}>
          <Text style={styles.nextButtonText}>Submit</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  formContainer: {
    flex: 0.65,
    padding: 35,
    justifyContent: 'center',
    //alignItems: 'center',
  },
  heading: {
    fontFamily: 'DynaPuff-Medium',
    fontSize: 24,
    marginBottom: 25,
    textAlign: 'center',
    color: '#ffffffff'
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 4,
    color: '#ffffffff'
  },
  required: {
    color: '#EF0808'
  },
  input: {
    backgroundColor: '#ffffffff',
    borderColor: '#38B000',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginBottom: 6,
    fontSize: 16,
    //width: '100%',
    maxWidth: 380,
    //alignSelf: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    marginVertical: 8,
  },
  methodButton: {
    backgroundColor: '#e0e0e0',
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginHorizontal: 4,
    borderRadius: 16,
  },
  methodButtonSelected: {
    backgroundColor: '#38B000',
  },
  error: {
    color: '#EF0808',
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  tip: {
    marginTop: 18,
    fontStyle: 'italic',
    color: '#ffffffff',
    textAlign: 'center',
    fontSize: 13
  },
  nextButton: {
    backgroundColor: '#38B000',
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 32,
    marginTop: 12,
    alignItems: 'center',
    width: '100%',
    maxWidth: 180,
    alignSelf: 'center',
  },
  nextButtonText: {
    color: '#ffffffff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  transparentButton: {
    backgroundColor: 'black',
    borderColor: '#000000ff',
    borderWidth: 2,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 25,
    marginVertical: 12,
    alignItems: 'center',
  },
  transparentButtonText: {
    color: '#ffffffff',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
    letterSpacing: 1,
  },
  uploadPreviewImg: {
    width: 60,
    height: 60, 
    borderRadius: 7, 
    borderWidth: 2, 
    borderColor: '#38B000'
  },
  removeImageButton: {
    position: 'absolute',
    top: -8,
    right: -8,
    //backgroundColor: 'rgba(230,50,50,0.85)',
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  removeImageText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    lineHeight: 22,
  },
  buttonRow: { 
    flexDirection: 'row', 
    marginVertical: 8, 
  },
  methodButton: { 
    backgroundColor: '#e0e0e0', 
    paddingVertical: 8, 
    paddingHorizontal: 16, 
    marginHorizontal: 4, 
    borderRadius: 16, 
  },
  methodButtonSelected: { 
    backgroundColor: '#38B000', 
  },
  multiRow: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    marginVertical: 8, 
  },
  tagButton: { 
    backgroundColor: '#e0e0e0', 
    borderRadius: 16, 
    paddingVertical: 6, 
    paddingHorizontal: 14, 
    margin: 4, 
  },
  tagButtonSelected: { 
    backgroundColor: '#38B000', 
  },
  previousButton: {
    //backgroundColor: '#aaa',
    borderBlockColor: 'rgba(0, 0, 0, 1)',
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  homeButton: {
    backgroundColor: '#41433fff',
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginLeft: 8,
  },
  backArrow: {
    position: 'absolute',
    top: -210,
    left: 16,
    zIndex: 999,
    backgroundColor: 'transparent',
    padding: 10,
  },
});