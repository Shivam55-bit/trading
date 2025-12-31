/**
 * Quick test to get current token and test API
 * Run this file to check current authentication status
 */

import { getCurrentToken, printCurrentToken, testAPIWithToken } from '../utils/getToken';

// Main test function
const runTokenTest = async () => {
  console.log('🔍 Checking current authentication status...\n');
  
  // Print current token
  await printCurrentToken();
  
  console.log('\n🧪 Testing API with current token...');
  const apiResult = await testAPIWithToken();
  
  if (apiResult) {
    console.log('\n✅ API call successful!');
    console.log('📊 Active Plan Data:', JSON.stringify(apiResult, null, 2));
  } else {
    console.log('\n❌ API call failed or no token available');
  }
};

// Export for use in other files
export { runTokenTest };

// Auto-run if this file is imported
runTokenTest();