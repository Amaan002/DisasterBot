import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import { MaterialCommunityIcons, Ionicons, FontAwesome5, Entypo } from '@expo/vector-icons';

export default function DisasterAlertScreen() {
  const [predictedDisaster, setPredictedDisaster] = useState('Thunderstorm Alert');

  useEffect(() => {
    // Simulated ML prediction result
    setTimeout(() => setPredictedDisaster('Thunderstorm Alert'), 1000);
  }, []);

  const handleShare = () => {
    Alert.alert('Shared', 'This alert has been shared.');
  };

  const BulletItem = ({ text }) => (
    <View style={styles.bulletItem}>
      <Entypo name="dot-single" size={20} color="#555" />
      <Text style={styles.bulletText}>{text}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={{ flex: 1 }}>
        <ScrollView style={styles.container}>
          <Text style={styles.title}>Disaster Alert</Text>
          <Text style={styles.subTitle}>Don't Panic | घबराएं नहीं</Text>

          <View style={styles.alertBox}>
            <Text style={styles.alertHeadline}>झंझावात तूफ़ान की आशंका</Text>
            <Text style={styles.alertSubtext}>भारी बारिश, तेज़ हवाएं, बिजली गिरने की आशंका है</Text>

            <View style={styles.buttonContainer}>
              <TouchableOpacity style={styles.shareBtnGreen} onPress={handleShare} accessibilityLabel="Share in English">
                <Text style={styles.shareText}>Share This</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.shareBtnRed} onPress={handleShare} accessibilityLabel="Share in Hindi">
                <Text style={styles.shareText}>इसे शेयर करें</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.note}>Please use this when absolutely necessary !</Text>
            <Text style={styles.district}>मुजफ्फरपुर जिला</Text>
            <Text style={styles.datetime}>28 July, 2025, 2:30 PM</Text>

            <View style={styles.alertTypeBox}>
              <MaterialCommunityIcons name="weather-lightning" size={20} color="white" />
              <Text style={styles.alertTypeText}>{predictedDisaster}</Text>
            </View>

            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <MaterialCommunityIcons name="check-circle-outline" size={18} color="#4caf50" />
                <Text style={styles.sectionTitle}>✔️ ये काम करें</Text>
              </View>
              <BulletItem text="बिजली/तारों से दूर रहें" />
              <BulletItem text="खुले क्षेत्र में किसी पक्की इमारत में जाएं" />
              <BulletItem text="घर की इलेक्ट्रॉनिक चीज़ों को बंद कर दें" />
            </View>

            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <MaterialCommunityIcons name="close-circle-outline" size={18} color="#d32f2f" />
                <Text style={styles.sectionTitle}>❌ ये न करें</Text>
              </View>
              <BulletItem text="पानी के नजदीकी या स्रोतों के नजदीकी का उपयोग न करें" />
              <BulletItem text="घुमघनी समय में मोबाइल चालुं और खुले में न रहें" />
            </View>
          </View>
        </ScrollView>

        <View style={styles.bottomPanel}>
          <TouchableOpacity style={styles.navItem}>
            <Ionicons name="home-outline" size={24} color="#666" />
            <Text style={styles.navLabel}>Home</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <MaterialCommunityIcons name="alert-circle-outline" size={24} color="#666" />
            <Text style={styles.navLabel}>Alerts</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <FontAwesome5 name="bell" size={22} color="#666" />
            <Text style={styles.navLabel}>Notify</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Ionicons name="settings-outline" size={24} color="#666" />
            <Text style={styles.navLabel}>Settings</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fefefe',
  },
  container: {
    flex: 1,
    padding: 15,
  },
  title: {
    textAlign: 'center',
    fontSize: 22,
    fontWeight: 'bold',
  },
  subTitle: {
    textAlign: 'center',
    fontSize: 16,
    color: '#4caf50',
    marginBottom: 15,
  },
  alertBox: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  alertHeadline: {
    fontSize: 18,
    color: '#d32f2f',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 5,
  },
  alertSubtext: {
    textAlign: 'center',
    fontSize: 15,
    marginBottom: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
  },
  shareBtnGreen: {
    backgroundColor: '#4caf50',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 6,
  },
  shareBtnRed: {
    backgroundColor: '#d32f2f',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 6,
  },
  shareText: {
    color: 'white',
    fontWeight: 'bold',
  },
  note: {
    textAlign: 'center',
    fontSize: 13,
    color: '#888',
    marginBottom: 10,
  },
  district: {
    textAlign: 'center',
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 2,
  },
  datetime: {
    textAlign: 'center',
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  alertTypeBox: {
    backgroundColor: '#4caf50',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
    padding: 10,
    marginBottom: 20,
  },
  alertTypeText: {
    color: 'white',
    fontWeight: 'bold',
    marginLeft: 6,
    fontSize: 15,
  },
  section: {
    marginBottom: 15,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginLeft: 6,
    fontSize: 16,
  },
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 5,
  },
  bulletText: {
    fontSize: 14,
    lineHeight: 20,
    flex: 1,
    color: '#333',
  },
  bottomPanel: {
    height: 65,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  navLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
});
