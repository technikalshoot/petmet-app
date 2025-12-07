import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import DrawerContent from './components/DrawerContent';

import Appointments from './screens/Appointments';
import BreedDetail from './screens/BreedDetail';
import BreedOverview from './screens/BreedOverview';
import Community from './screens/Community';
import HomeScreen from './screens/HomeScreen';
import MapLocation from './screens/MapLocation';
import MatchMaker from './screens/MatchMaker';
import Services from './screens/Services';
import UserAuth from './screens/UserAuth';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

// Drawer with all main app screens
function MainDrawer() {
  return (
    <Drawer.Navigator
      drawerContent={props => <DrawerContent {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Drawer.Screen name="Home" component={HomeScreen} />
      <Drawer.Screen name="MatchMaker" component={MatchMaker} />
      <Drawer.Screen name="Breed Overview" component={BreedOverview} />
      <Drawer.Screen name="Breed Detail" component={BreedDetail} />
      <Drawer.Screen name="Community" component={Community} />
      <Drawer.Screen name="Services" component={Services} />
      <Drawer.Screen name="Appointments" component={Appointments} />
      <Drawer.Screen name="MapLocation" component={MapLocation} />
      <Drawer.Screen name="Account" component={UserAuth} />
    </Drawer.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="UserAuth" screenOptions={{ headerShown: false }}>
        {/* auth screen first */}
        <Stack.Screen name="UserAuth" component={UserAuth} />
        {/* main app wrapped in drawer */}
        <Stack.Screen name="MainDrawer" component={MainDrawer} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
