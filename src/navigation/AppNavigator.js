/**
 * App Navigator
 * Main navigation stack for the application
 */

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Navigation
import BottomTabs from './BottomTabs';

// Screens
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import EmailVerificationScreen from '../screens/EmailVerificationScreen';
import SubscriptionScreen from '../screens/SubscriptionScreen';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';
import SettingScreen from '../screens/SettingScreen';
import WalletScreen from '../screens/WalletScreen';
import ReferralScreen from '../screens/ReferralScreen';
import WithdrawalReferralScreen from '../screens/WithdrawalReferralScreen';
import DepositScreen from '../screens/DepositScreen';
import WithdrawalScreen from '../screens/WithdrawalScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import ChangePasswordScreen from '../screens/ChangePasswordScreen';
import HelpSupportScreen from '../screens/HelpSupportScreen';
import TermsScreen from '../screens/TermsScreen';
import PrivacyScreen from '../screens/PrivacyScreen';
import AboutScreen from '../screens/AboutScreen';

// Constants
import { ROUTES } from '../constants/routes';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName={ROUTES.LOGIN}
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}>
      
      <Stack.Screen
        name={ROUTES.LOGIN}
        component={LoginScreen}
      />
      
      <Stack.Screen
        name="Register"
        component={RegisterScreen}
      />
      
      <Stack.Screen
        name="EmailVerification"
        component={EmailVerificationScreen}
      />
      
      <Stack.Screen
        name="Subscription"
        component={SubscriptionScreen}
      />
      
      <Stack.Screen
        name="ForgotPassword"
        component={ForgotPasswordScreen}
      />
      
      <Stack.Screen
        name={ROUTES.MAIN_TABS}
        component={BottomTabs}
      />
      
      <Stack.Screen
        name={ROUTES.PROFILE}
        component={SettingScreen}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name={ROUTES.DEPOSIT}
        component={DepositScreen}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name={ROUTES.WITHDRAWAL}
        component={WithdrawalScreen}
        options={{
          headerShown: false,
        }}
      />
      
      <Stack.Screen
        name="Wallet"
        component={WalletScreen}
        options={{
          headerShown: false,
        }}
      />
      
      <Stack.Screen
        name="Referral"
        component={ReferralScreen}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="WithdrawalReferralScreen"
        component={WithdrawalReferralScreen}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="EditProfile"
        component={EditProfileScreen}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="ChangePassword"
        component={ChangePasswordScreen}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="HelpSupport"
        component={HelpSupportScreen}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="Terms"
        component={TermsScreen}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="Privacy"
        component={PrivacyScreen}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="About"
        component={AboutScreen}
        options={{
          headerShown: false,
        }}
      />
      
      {/* Add more screens here as needed */}
      {/* Example:
      <Stack.Screen
        name={ROUTES.DETAILS}
        component={DetailsScreen}
        options={{
          headerShown: true,
          title: 'Details',
        }}
      />
      */}
    </Stack.Navigator>
  );
};

export default AppNavigator;
