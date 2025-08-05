import React from 'react';
import { SafeAreaView } from 'react-native';
import DisasterAlertScreen from './screens/DisasterAlertScreen';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <DisasterAlertScreen />
    </SafeAreaView>
  );
}
