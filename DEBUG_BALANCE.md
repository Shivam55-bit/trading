# Balance Display Debug Guide

## Issue
Available balance showing 0.00 on WithdrawalReferralScreen

## Root Causes Handled

### 1. **API Response Format Issues**
The code now handles multiple possible response formats:

```javascript
// Format 1: Direct balance property
{ balance: 500 }

// Format 2: Nested data structure
{ data: { balance: 500 } }

// Format 3: Raw number
500

// Format 4: Alternative property names
{ totalEarnings: 500 }
{ referralEarnings: 500 }
```

### 2. **API Endpoint Failures**
- If `/api/user/referral-balance` fails, it falls back to user profile
- Tries to get `referralBalance` or `totalEarnings` from profile

### 3. **Console Logging**
Added detailed logging to debug the actual API response:

```
📊 Balance Response: [actual response]
✅ Parsed Balance: [extracted value]
📜 History Response: [actual response]
```

## How to Debug

### Check Console Logs
1. Open React Native Debugger or console
2. Look for logs starting with:
   - `📊 Balance Response:` - Shows actual API response
   - `✅ Parsed Balance:` - Shows extracted value
   - `❌ Error:` - Shows any errors

### Manual Refresh
- Tap the refresh icon (🔄) in the top-right corner
- Check console logs to see the API response

### API Response to Check
```javascript
// Your backend should return one of these formats:
GET /api/user/referral-balance

// Expected responses:
{ balance: 500 }
// OR
{ data: { balance: 500 } }
// OR
{ totalEarnings: 500 }
// OR
{ referralEarnings: 500 }
```

## Verification Steps

1. **Check Network Tab** (if available)
   - Go to Network tab in debugger
   - Look for `/referral-balance` request
   - Check the response body

2. **Check Console Logs**
   - Open app console
   - Click refresh button
   - Look for "📊 Balance Response" log
   - See what your API actually returns

3. **Update Backend Response**
   - Ensure API returns balance in one of the supported formats
   - Most common: `{ balance: amount }` or `{ data: { balance: amount } }`

## Code Location
File: `src/screens/WithdrawalReferralScreen.js`
Function: `fetchData()` (Lines 47-102)

## If Still Shows 0.00

Check these in order:
1. ✅ Verify API endpoint is working (test with Postman/curl)
2. ✅ Check response structure matches supported formats
3. ✅ Ensure authentication token is being sent
4. ✅ Verify user has referral earnings in backend database
5. ✅ Check browser network tab for actual API response

## Next Steps
Once you identify the actual API response format, the code can be further customized to match your backend's exact response structure.
