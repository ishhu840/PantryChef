import React from 'react'; 
 import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native'; 
 
 export default function SubscriptionScreen({ navigation }) { 
   return ( 
     <SafeAreaView style={styles.container}> 
       <ScrollView contentContainerStyle={styles.scrollContent}> 
         <View style={styles.header}> 
           <Text style={styles.title}>Chef AI Premium</Text> 
           <Text style={styles.subtitle}>Unlock your kitchen's full potential.</Text> 
         </View> 
 
         <View style={styles.featuresCard}> 
           <Text style={styles.featureItem}>✅ Unlimited Recipe Generations</Text> 
           <Text style={styles.featureItem}>✅ Save Your Favorite Recipes</Text> 
           <Text style={styles.featureItem}>✅ Ad-Free Experience</Text> 
         </View> 
 
         <TouchableOpacity style={styles.planButton}> 
           <Text style={styles.planTitle}>Monthly Plan</Text> 
           <Text style={styles.planPrice}>£4.99 / month</Text> 
         </TouchableOpacity> 
 
         <TouchableOpacity style={[styles.planButton, styles.planButtonPopular]}> 
           <View style={styles.popularBadge}> 
             <Text style={styles.popularBadgeText}>BEST VALUE</Text> 
           </View> 
           <Text style={styles.planTitle}>Yearly Plan</Text> 
           <Text style={styles.planPrice}>£19.99 / year</Text> 
         </TouchableOpacity> 
 
         <TouchableOpacity style={styles.subscribeButton} onPress={() => { alert('Connect Google Play Billing here'); navigation.goBack(); }}> 
           <Text style={styles.subscribeButtonText}>Start 3-Day Free Trial</Text> 
         </TouchableOpacity> 
 
         <TouchableOpacity style={styles.cancelButton} onPress={() => navigation.goBack()}> 
           <Text style={styles.cancelButtonText}>Maybe Later</Text> 
         </TouchableOpacity> 
       </ScrollView> 
     </SafeAreaView> 
   ); 
 } 
 
 const styles = StyleSheet.create({ 
   container: { flex: 1, backgroundColor: '#F9FAFB' }, 
   scrollContent: { padding: 24 }, 
   header: { marginTop: 20, marginBottom: 32, alignItems: 'center' }, 
   title: { fontSize: 32, fontWeight: 'bold', color: '#111827', marginBottom: 8 }, 
   subtitle: { fontSize: 16, color: '#6B7280', textAlign: 'center' }, 
   featuresCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 24, marginBottom: 32, borderWidth: 1, borderColor: '#E5E7EB' }, 
   featureItem: { fontSize: 16, color: '#374151', marginBottom: 12, fontWeight: '500' }, 
   planButton: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 20, borderWidth: 2, borderColor: '#E5E7EB', marginBottom: 16, alignItems: 'center' }, 
   planButtonPopular: { borderColor: '#10B981', backgroundColor: '#ECFDF5' }, 
   popularBadge: { position: 'absolute', top: -12, backgroundColor: '#10B981', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 }, 
   popularBadgeText: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' }, 
   planTitle: { fontSize: 18, fontWeight: 'bold', color: '#111827' }, 
   planPrice: { fontSize: 16, color: '#4B5563', marginTop: 4 }, 
   subscribeButton: { backgroundColor: '#10B981', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 16, marginBottom: 16 }, 
   subscribeButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' }, 
   cancelButton: { padding: 16, alignItems: 'center' }, 
   cancelButtonText: { color: '#6B7280', fontSize: 16, fontWeight: '600' } 
 }); 
