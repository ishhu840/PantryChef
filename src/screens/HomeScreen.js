import React from 'react'; 
 import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native'; 
 import { useNavigation } from '@react-navigation/native'; 
 
 export default function HomeScreen() { 
   const navigation = useNavigation(); 
   const [ingredients, setIngredients] = React.useState(''); 
   const [generationsLeft, setGenerationsLeft] = React.useState(3); 
 
   const handleGenerate = () => { 
     if (ingredients.trim().length > 0) { 
       if (generationsLeft > 0) { 
         setGenerationsLeft(prev => prev - 1); 
         navigation.navigate('Results', { ingredients }); 
       } else { 
         navigation.navigate('Subscription'); 
       } 
     } 
   }; 
 
   return ( 
     <SafeAreaView style={styles.container}> 
       <ScrollView contentContainerStyle={styles.scrollContent}> 
         <View style={styles.header}> 
           <Text style={styles.title}>AI Pantry Chef</Text> 
           <Text style={styles.subtitle}>What's in your fridge?</Text> 
         </View> 
 
         <View style={styles.inputContainer}> 
           <Text style={styles.label}>Enter your ingredients (comma separated):</Text> 
           <TextInput 
             style={styles.input} 
             multiline 
             numberOfLines={4} 
             placeholder="e.g. Chicken, rice, broccoli..." 
             value={ingredients} 
             onChangeText={setIngredients} 
           /> 
         </View> 
 
         <TouchableOpacity 
           style={[styles.button, ingredients.trim().length === 0 && styles.buttonDisabled]} 
           onPress={handleGenerate} 
           disabled={ingredients.trim().length === 0} 
         > 
           <Text style={styles.buttonText}>Generate Recipe</Text> 
         </TouchableOpacity> 
         
         <View style={styles.infoBox}> 
           <Text style={styles.infoText}> 
             Free Plan: You have {generationsLeft} generation{generationsLeft !== 1 ? 's' : ''} left today. 
           </Text> 
           <TouchableOpacity onPress={() => navigation.navigate('Subscription')}> 
             <Text style={styles.upgradeText}>Upgrade to Premium</Text> 
           </TouchableOpacity> 
         </View> 
       </ScrollView> 
     </SafeAreaView> 
   ); 
 } 
 
 const styles = StyleSheet.create({ 
   container: { flex: 1, backgroundColor: '#F9FAFB' }, 
   scrollContent: { padding: 24 }, 
   header: { marginTop: 40, marginBottom: 32 }, 
   title: { fontSize: 32, fontWeight: 'bold', color: '#111827', marginBottom: 8 }, 
   subtitle: { fontSize: 18, color: '#6B7280' }, 
   inputContainer: { marginBottom: 24 }, 
   label: { fontSize: 16, fontWeight: '600', color: '#374151', marginBottom: 8 }, 
   input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 12, padding: 16, fontSize: 16, minHeight: 120, textAlignVertical: 'top' }, 
   button: { backgroundColor: '#10B981', padding: 16, borderRadius: 12, alignItems: 'center', marginBottom: 24 }, 
   buttonDisabled: { backgroundColor: '#9CA3AF' }, 
   buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' }, 
   infoBox: { backgroundColor: '#EFF6FF', padding: 16, borderRadius: 12, alignItems: 'center' }, 
   infoText: { color: '#1E3A8A', fontSize: 14, marginBottom: 8 }, 
   upgradeText: { color: '#2563EB', fontWeight: 'bold', fontSize: 16 } 
 }); 
