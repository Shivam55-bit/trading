/**
 * Utility to get current authentication token
 */
import AsyncStorage from '@react-native-async-storage/async-storage';

export const getCurrentToken = async () => {
  try {
    const token = await AsyncStorage.getItem('authToken');
    if (token) {
      console.log('Current Auth Token:', token);
      return token;
    } else {
      console.log('No auth token found');
      return null;
    }
  } catch (error) {
    console.error('Error getting token:', error);
    return null;
  }
};

export const printCurrentToken = async () => {
  const token = await getCurrentToken();
  if (token) {
    console.log('='.repeat(50));
    console.log('AUTH TOKEN:');
    console.log(token);
    console.log('='.repeat(50));
  } else {
    console.log('No authentication token found in storage');
  }
};

// Function to test API with current token
export const testAPIWithToken = async () => {
  try {
    const token = await getCurrentToken();
    if (!token) {
      console.log('❌ No token found - user needs to login first');
      return;
    }
    
    console.log('🔗 Testing API with token...');
    console.log('Token:', token);
    
    const response = await fetch('https://s5.gyanpith.com/api/user/active-plan', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    
    const data = await response.json();
    console.log('✅ API Response Status:', response.status);
    console.log('✅ API Response:', data);
    
    // Parse the response if it's an array of plans
    if (Array.isArray(data) && data.length > 0) {
      console.log('📋 Found', data.length, 'active plan(s):');
      data.forEach((plan, index) => {
        console.log(`Plan ${index + 1}:`, {
          id: plan._id,
          title: plan.title,
          price: plan.price,
          commission: plan.userCommissionPercentage + '%',
          description: plan.description,
          status: plan.status ? 'Active' : 'Inactive'
        });
      });
    } else if (Array.isArray(data) && data.length === 0) {
      console.log('ℹ️ No active plans found');
    } else {
      console.log('⚠️ Unexpected response format');
    }
    
    return data;
    
  } catch (error) {
    console.error('❌ API Error:', error);
  }
};

// Function to test API with a specific token (for testing purposes)
export const testAPIWithSpecificToken = async (testToken) => {
  try {
    console.log('🔗 Testing API with provided token...');
    console.log('Token Preview:', testToken.substring(0, 50) + '...');
    
    const response = await fetch('https://s5.gyanpith.com/api/user/active-plan', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${testToken}`,
        'Content-Type': 'application/json',
      },
    });
    
    const data = await response.json();
    console.log('✅ API Response Status:', response.status);
    console.log('✅ API Response:', data);
    
    // Parse the response if it's an array of plans
    if (Array.isArray(data) && data.length > 0) {
      console.log('📋 Found', data.length, 'active plan(s):');
      data.forEach((plan, index) => {
        console.log(`Plan ${index + 1}:`, {
          id: plan._id,
          title: plan.title,
          price: plan.price,
          commission: plan.userCommissionPercentage + '%',
          description: plan.description,
          status: plan.status ? 'Active' : 'Inactive'
        });
      });
    } else if (Array.isArray(data) && data.length === 0) {
      console.log('ℹ️ No active plans found');
    } else {
      console.log('⚠️ Unexpected response format');
    }
    
    return data;
    
  } catch (error) {
    console.error('❌ API Error:', error);
  }
};