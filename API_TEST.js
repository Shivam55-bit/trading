/**
 * API Endpoint Test File
 * Test both regular withdrawal and referral withdrawal endpoints
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const BASE_URL = 'https://s5.gyanpith.com/api';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Add auth interceptor
apiClient.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => Promise.reject(error)
);

// Test endpoints
export const testAPIs = async () => {
  console.log('\n🧪 === API ENDPOINT TESTS ===\n');

  // Test 1: Regular Withdrawal Endpoint
  console.log('1️⃣ Testing: POST /user/withdrawals');
  try {
    const response = await apiClient.post('/user/withdrawals', {
      amount: 100,
      method: 'BANK_TRANSFER',
      bankDetails: {
        accountHolderName: 'Test User',
        accountNumber: '1234567890',
        ifscCode: 'SBIN0001234',
        bankName: 'Test Bank'
      }
    });
    console.log('✅ /user/withdrawals EXISTS and working');
    console.log('Response:', response);
  } catch (error) {
    console.log('❌ /user/withdrawals ERROR:');
    console.log('Status:', error.response?.status);
    console.log('Message:', error.response?.data?.message || error.message);
  }

  console.log('\n---\n');

  // Test 2: Referral Withdrawal Endpoint
  console.log('2️⃣ Testing: POST /user/referral-withdrawal/request');
  try {
    const response = await apiClient.post('/user/referral-withdrawal/request', {
      amount: 100,
      withdrawalMethod: 'BANK_TRANSFER',
      bankDetails: {
        accountHolderName: 'Test User',
        accountNumber: '1234567890',
        ifscCode: 'SBIN0001234',
        bankName: 'Test Bank'
      }
    });
    console.log('✅ /user/referral-withdrawal/request EXISTS and working');
    console.log('Response:', response);
  } catch (error) {
    console.log('❌ /user/referral-withdrawal/request ERROR:');
    console.log('Status:', error.response?.status);
    console.log('Message:', error.response?.data?.message || error.message);
  }

  console.log('\n---\n');

  // Test 3: Referral Balance Endpoint
  console.log('3️⃣ Testing: GET /user/referral-balance');
  try {
    const response = await apiClient.get('/user/referral-balance');
    console.log('✅ /user/referral-balance EXISTS and working');
    console.log('Response:', response);
  } catch (error) {
    console.log('❌ /user/referral-balance ERROR:');
    console.log('Status:', error.response?.status);
    console.log('Message:', error.response?.data?.message || error.message);
  }

  console.log('\n---\n');

  // Test 4: Referral Earnings Endpoint
  console.log('4️⃣ Testing: GET /referrals/my-earnings');
  try {
    const response = await apiClient.get('/referrals/my-earnings');
    console.log('✅ /referrals/my-earnings EXISTS and working');
    console.log('Response:', response);
  } catch (error) {
    console.log('❌ /referrals/my-earnings ERROR:');
    console.log('Status:', error.response?.status);
    console.log('Message:', error.response?.data?.message || error.message);
  }

  console.log('\n🧪 === END OF TESTS ===\n');
};

export default testAPIs;
