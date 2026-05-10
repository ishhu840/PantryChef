import { NavigationContainer } from '@react-navigation/native'; 
 import { createNativeStackNavigator } from '@react-navigation/native-stack'; 
 import HomeScreen from '../screens/HomeScreen'; 
 import ResultsScreen from '../screens/ResultsScreen'; 
 import SubscriptionScreen from '../screens/SubscriptionScreen'; 
 
 const Stack = createNativeStackNavigator(); 
 
 export default function AppNavigator() { 
   return ( 
     <NavigationContainer> 
       <Stack.Navigator initialRouteName="Home"> 
         <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} /> 
         <Stack.Screen name="Results" component={ResultsScreen} options={{ title: 'Your Recipe' }} /> 
         <Stack.Screen name="Subscription" component={SubscriptionScreen} options={{ presentation: 'modal', headerShown: false }} /> 
       </Stack.Navigator> 
     </NavigationContainer> 
   ); 
 } 
