import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { testAPIWithSpecificToken } from '../utils/getToken';

const APITestComponent = () => {
  
  // Test with the token you provided
  const testWithYourToken = async () => {
    const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OTIwMGFkYjc3NjhlNWQyMmQ3MTViNmQiLCJyb2xlIjoidXNlciIsImlhdCI6MTc2NDc0ODg3NCwiZXhwIjoxNzY1MzUzNjc0fQ.G27uwSeGFdqECxV-bwJQuRt_3GEfSFqwh-A1rHiIURg";
    
    try {
      console.log('🧪 Testing API with provided token...');
      const result = await testAPIWithSpecificToken(token);
      
      if (result && Array.isArray(result) && result.length > 0) {
        const plan = result[0];
        Alert.alert(
          'API Test Successful! ✅',
          `Found ${result.length} active plan(s):\n\n` +
          `Plan: ${plan.title}\n` +
          `Price: $${plan.price}\n` +
          `Commission: ${plan.userCommissionPercentage}%\n` +
          `Description: ${plan.description}\n` +
          `Status: ${plan.status ? 'Active' : 'Inactive'}`,
          [{ text: 'OK' }]
        );
      } else if (result && Array.isArray(result) && result.length === 0) {
        Alert.alert('API Test Result', 'No active plans found', [{ text: 'OK' }]);
      } else {
        Alert.alert('API Test Result', 'Unexpected response format', [{ text: 'OK' }]);
      }
    } catch (error) {
      console.error('Test failed:', error);
      Alert.alert('API Test Failed', error.message || 'Unknown error', [{ text: 'OK' }]);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>API Integration Test</Text>
      <Text style={styles.subtitle}>Test the /user/active-plan endpoint</Text>
      
      <TouchableOpacity style={styles.button} onPress={testWithYourToken}>
        <Text style={styles.buttonText}>Test API with Token</Text>
      </TouchableOpacity>
      
      <Text style={styles.note}>
        This will test the API with the token you provided and show the response structure.
      </Text>
      
      <View style={styles.responseInfo}>
        <Text style={styles.responseTitle}>Expected Response:</Text>
        <Text style={styles.responseText}>
          {`[\n  {\n    "_id": "692fd882d417826d2630b2ef",\n    "title": "Soyeb1",\n    "price": 100,\n    "description": "sdf",\n    "userCommissionPercentage": 30,\n    "status": true,\n    "__v": 0\n  }\n]`}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#0A0E27',
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    color: '#9CA3AF',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#4A90E2',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  note: {
    color: '#9CA3AF',
    fontSize: 14,
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: 30,
  },
  responseInfo: {
    backgroundColor: '#1A1F3A',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#374151',
  },
  responseTitle: {
    color: '#00E676',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  responseText: {
    color: '#E5E7EB',
    fontSize: 12,
    fontFamily: 'monospace',
    lineHeight: 16,
  },
});

export default APITestComponent;