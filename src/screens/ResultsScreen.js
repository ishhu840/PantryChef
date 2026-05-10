import React, { useState, useEffect } from 'react'; 
 import { StyleSheet, Text, View, ScrollView, ActivityIndicator, TouchableOpacity, SafeAreaView } from 'react-native'; 
 import { generateRecipeFromAI } from '../services/aiService'; 
 
 export default function ResultsScreen({ route, navigation }) { 
   const { ingredients } = route.params; 
   const [loading, setLoading] = useState(true); 
   const [recipe, setRecipe] = useState(null); 
 
   useEffect(() => { 
     const fetchRecipe = async () => { 
       try { 
         const generatedRecipe = await generateRecipeFromAI(ingredients); 
         setRecipe(generatedRecipe); 
       } catch (error) { 
         console.error("Error generating recipe:", error); 
       } finally { 
         setLoading(false); 
       } 
     }; 
     fetchRecipe(); 
   }, [ingredients]); 
 
   return ( 
     <SafeAreaView style={styles.container}> 
       {loading ? ( 
         <View style={styles.loadingContainer}> 
           <ActivityIndicator size="large" color="#10B981" /> 
           <Text style={styles.loadingText}>Chef AI is thinking...</Text> 
         </View> 
       ) : ( 
         <ScrollView contentContainerStyle={styles.scrollContent}> 
           <View style={styles.recipeCard}> 
             <Text style={styles.recipeTitle}>{recipe?.title}</Text> 
             <Text style={styles.recipeDescription}>{recipe?.description}</Text> 
             
             <View style={styles.metaContainer}> 
               <Text style={styles.metaText}>⏱ {recipe?.time}</Text> 
               <Text style={styles.metaText}>👨‍🍳 {recipe?.difficulty}</Text> 
             </View> 
 
             <Text style={styles.sectionTitle}>Instructions</Text> 
             {recipe?.instructions.map((step, index) => ( 
               <Text key={index} style={styles.stepText}>{step}</Text> 
             ))} 
           </View> 
 
           <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}> 
             <Text style={styles.buttonText}>Generate Another</Text> 
           </TouchableOpacity> 
         </ScrollView> 
       )} 
     </SafeAreaView> 
   ); 
 } 
 
 const styles = StyleSheet.create({ 
   container: { flex: 1, backgroundColor: '#F9FAFB' }, 
   loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }, 
   loadingText: { marginTop: 16, fontSize: 20, fontWeight: 'bold', color: '#374151' }, 
   scrollContent: { padding: 24 }, 
   recipeCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3, marginBottom: 24 }, 
   recipeTitle: { fontSize: 24, fontWeight: 'bold', color: '#111827', marginBottom: 8 }, 
   recipeDescription: { fontSize: 16, color: '#4B5563', marginBottom: 16 }, 
   metaContainer: { flexDirection: 'row', marginBottom: 24, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' }, 
   metaText: { fontSize: 14, color: '#6B7280', marginRight: 16, fontWeight: '500' }, 
   sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#111827', marginBottom: 12 }, 
   stepText: { fontSize: 16, color: '#374151', marginBottom: 12, lineHeight: 24 }, 
   button: { backgroundColor: '#10B981', padding: 16, borderRadius: 12, alignItems: 'center' }, 
   buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' } 
 }); 
