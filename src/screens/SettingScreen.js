/**
 * Enhanced Profile Screen
 * Modern user profile with verification and settings
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Image,
  ActivityIndicator,
  Alert,
  SafeAreaView,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import { authAPI } from '../services/authApi';
import { userAPI, depositAPI, adminAPI } from '../services/api';
import { useTheme } from '../context/ThemeContext';
import { wp, hp, ms, vs, spacing, fontSize, iconSize, getStatusBarHeight } from '../utils/responsive';

const SettingScreen = ({ navigation }) => {
  const { isDarkMode, toggleTheme, colors } = useTheme();
  const [userProfile, setUserProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [referrer, setReferrer] = useState(null);
  const [activePlan, setActivePlan] = useState(null);

  const fetchUserData = async () => {
    try {
      const [profile, referrerData] = await Promise.all([
        authAPI.getProfile(),
        userAPI.getReferrer().catch(() => null)
      ]);
      
      console.log('User Profile Data:', profile);
      console.log('Referrer Data:', referrerData);
      console.log('Phone number check:', {
        phone: profile?.phone,
        mobile: profile?.mobile,
        phoneNumber: profile?.phoneNumber,
        mobileNumber: profile?.mobileNumber,
        contact: profile?.contact,
        contactNumber: profile?.contactNumber,
        allKeys: Object.keys(profile || {})
      });
      
      setUserProfile(profile);
      setReferrer(referrerData);
      
      // Fetch active subscription
      await fetchActiveSubscription();
    } catch (error) {
      console.error('Error fetching user data:', error);
      if (error.response?.status === 401) {
        await authAPI.logout();
        navigation.replace('Login');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch active subscription
  const fetchActiveSubscription = async () => {
    try {
      console.log('🔍 Fetching active subscription...');
      const activeSubscriptionResponse = await userAPI.getActiveSubscription();
      console.log('🏃‍♂️ Active subscription response:', activeSubscriptionResponse);
      
      if (activeSubscriptionResponse && activeSubscriptionResponse.data) {
        setActivePlan(activeSubscriptionResponse.data);
      } else if (activeSubscriptionResponse) {
        setActivePlan(activeSubscriptionResponse);
      } else {
        setActivePlan(null);
      }
    } catch (error) {
      console.error('Error fetching active subscription:', error);
      setActivePlan(null);
    }
  };

  // Refresh profile data when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      fetchUserData();
    }, [])
  );

  useEffect(() => {
    fetchActiveSubscription();
  }, []);

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await authAPI.logout();
            navigation.replace('Login');
          }
        }
      ]
    );
  };

  if (isLoading) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={{ color: colors.text, marginTop: 10 }}>Loading profile...</Text>
      </View>
    );
  }
  const menuItems = [
    {
      id: '1',
      icon: 'wallet',
      title: 'My Wallet',
      subtitle: 'View balance & transactions',
      color: '#FFD700',
      screen: 'Wallet',
    },
    {
      id: '2',
      icon: 'people',
      title: 'IB Program',
      subtitle: referrer?.hasReferrer ? `Referred by: ${referrer.referrer?.name}` : 'Earn from referrals',
      color: '#00E676',
      screen: 'Referral',
    },
    {
      id: '3',
      icon: 'card',
      title: 'Deposit Funds',
      subtitle: 'Add money to your account',
      color: '#4A90E2',
      screen: 'Deposit',
    },
    {
      id: '4',
      icon: 'cash',
      title: 'Withdraw Funds',
      subtitle: 'Transfer to your bank',
      color: '#9C27B0',
      screen: 'Withdrawal',
    },
    {
      id: '5',
      icon: 'time',
      title: 'Transaction History',
      subtitle: 'View all transactions',
      color: '#FF9800',
    },
    {
      id: '6',
      icon: 'shield-checkmark',
      title: 'Security Settings',
      subtitle: '2FA & password',
      color: '#F44336',
    },
  ];



  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} backgroundColor={colors.background} />
      
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.headerBackground, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={iconSize.md} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.primary }]}>Settings</Text>
        <TouchableOpacity style={styles.editButton}>
          <Icon name="create-outline" size={iconSize.md} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* User Info Card */}
        <View style={[styles.userInfoCard, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
          <View style={styles.userInfoLeft}>
            <View style={[styles.avatar, { borderColor: colors.primary }]}>
              {userProfile?.image ? (
                <Image 
                  source={{ uri: `https://s5.gyanpith.com/${userProfile.image}` }} 
                  style={styles.avatarImage}
                />
              ) : (
                <Icon name="person" size={iconSize.lg} color={colors.primary} />
              )}
            </View>
            <View style={styles.userInfoText}>
              <Text style={[styles.userName, { color: colors.text }]}>{userProfile?.name || 'User'}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 2 }}>
                <Icon name="mail-outline" size={12} color={colors.textSecondary} style={{ marginRight: 6 }} />
                <Text style={[styles.userEmail, { color: colors.textSecondary }]}>{userProfile?.email || 'user@example.com'}</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                <Icon name="call-outline" size={12} color={colors.textSecondary} style={{ marginRight: 6 }} />
                <Text style={[styles.userPhone, { color: colors.textSecondary }]}>
                  {userProfile?.phone || userProfile?.mobile || userProfile?.phoneNumber || userProfile?.mobileNumber || userProfile?.contact || userProfile?.contactNumber || 'Phone not provided'}
                </Text>
              </View>
              {/* Active Plan Display */}
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}>
                <Icon name="card-outline" size={12} color={colors.primary} style={{ marginRight: 6 }} />
                <Text style={[styles.userPlan, { 
                  color: activePlan ? colors.primary : colors.textSecondary,
                  fontWeight: activePlan ? '600' : '400'
                }]}>
                  {activePlan?.plan?.name || activePlan?.plan?.title || 'No Active Plan'}
                </Text>
                {activePlan && (
                  <View style={{
                    backgroundColor: '#00E67620',
                    paddingHorizontal: 6,
                    paddingVertical: 2,
                    borderRadius: 8,
                    marginLeft: 8
                  }}>
                    <Text style={{
                      color: '#00E676',
                      fontSize: 10,
                      fontWeight: '600'
                    }}>
                      ACTIVE
                    </Text>
                  </View>
                )}
              </View>
            </View>
          </View>
          <TouchableOpacity style={styles.editProfileButton}>
            <Icon name="create-outline" size={iconSize.sm} color={colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Account Section */}
        <View style={styles.settingsSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Account</Text>
          
          <TouchableOpacity 
            style={[styles.settingItem, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
            onPress={() => navigation.navigate('EditProfile')}
          >
            <View style={styles.settingLeft}>
              <View style={[styles.settingIcon, { backgroundColor: '#4A90E220' }]}>
                <Icon name="person-outline" size={iconSize.md} color="#4A90E2" />
              </View>
              <Text style={[styles.settingText, { color: colors.text }]}>Edit Profile</Text>
            </View>
            <Icon name="chevron-forward" size={iconSize.sm} color={colors.textTertiary} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.settingItem, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
            onPress={() => navigation.navigate('ChangePassword')}
          >
            <View style={styles.settingLeft}>
              <View style={[styles.settingIcon, { backgroundColor: '#FF980020' }]}>
                <Icon name="key-outline" size={iconSize.md} color="#FF9800" />
              </View>
              <Text style={[styles.settingText, { color: colors.text }]}>Change Password</Text>
            </View>
            <Icon name="chevron-forward" size={iconSize.sm} color={colors.textTertiary} />
          </TouchableOpacity>
        </View>

        {/* Financial Section */}
        <View style={styles.settingsSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Financial</Text>
          
          {/* Wallet */}
          <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
            onPress={() => navigation.navigate('Wallet')}>
            <View style={[styles.menuIconContainer, { backgroundColor: '#FFD70020' }]}>
              <Icon name="wallet" size={iconSize.md} color="#FFD700" />
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={[styles.menuTitle, { color: colors.text }]}>My Wallet</Text>
              <Text style={[styles.menuSubtitle, { color: colors.textSecondary }]}>View balance & transactions</Text>
            </View>
            <Icon name="chevron-forward" size={iconSize.sm} color={colors.textTertiary} />
          </TouchableOpacity>

          {/* AI Bot Subscription */}
          <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
            onPress={() => navigation.navigate('Subscription')}>
            <View style={[styles.menuIconContainer, { backgroundColor: '#4A90E220' }]}>
              <Icon name="card" size={iconSize.md} color="#4A90E2" />
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={[styles.menuTitle, { color: colors.text }]}>AI Bot Subscription</Text>
              <Text style={[styles.menuSubtitle, { color: colors.textSecondary }]}>
                {activePlan ? `Active: ${activePlan.plan?.name || 'Premium Plan'}` : 'Choose a plan'}
              </Text>
            </View>
            <Icon name="chevron-forward" size={iconSize.sm} color={colors.textTertiary} />
          </TouchableOpacity>



          <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
            onPress={() => navigation.navigate('Referral')}>
            <View style={[styles.menuIconContainer, { backgroundColor: '#00E67620' }]}>
              <Icon name="people" size={iconSize.md} color="#00E676" />
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={[styles.menuTitle, { color: colors.text }]}>IB Program</Text>
              <Text style={[styles.menuSubtitle, { color: colors.textSecondary }]}>
                {referrer?.hasReferrer ? `Referred by: ${referrer.referrer?.name}` : 'Earn from referrals'}
              </Text>
            </View>
            <Icon name="chevron-forward" size={iconSize.sm} color={colors.textTertiary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
            onPress={() => navigation.navigate('Deposit')}>
            <View style={[styles.menuIconContainer, { backgroundColor: '#4A90E220' }]}>
              <Icon name="card" size={iconSize.md} color="#4A90E2" />
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={[styles.menuTitle, { color: colors.text }]}>Deposit Funds</Text>
              <Text style={[styles.menuSubtitle, { color: colors.textSecondary }]}>Add money to your account</Text>
            </View>
            <Icon name="chevron-forward" size={iconSize.sm} color={colors.textTertiary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
            onPress={() => navigation.navigate('Withdrawal')}>
            <View style={[styles.menuIconContainer, { backgroundColor: '#9C27B020' }]}>
              <Icon name="cash" size={iconSize.md} color="#9C27B0" />
            </View>
            <View style={styles.menuTextContainer}>
              <Text style={[styles.menuTitle, { color: colors.text }]}>Withdraw Funds</Text>
              <Text style={[styles.menuSubtitle, { color: colors.textSecondary }]}>Transfer to your bank</Text>
            </View>
            <Icon name="chevron-forward" size={iconSize.sm} color={colors.textTertiary} />
          </TouchableOpacity>
        </View>

        {/* App Settings */}
        <View style={styles.settingsSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>App Settings</Text>
          
          <TouchableOpacity style={[styles.settingItem, { backgroundColor: colors.cardBackground, borderColor: colors.border }]} onPress={toggleTheme}>
            <View style={styles.settingLeft}>
              <View style={[styles.settingIcon, { backgroundColor: '#FFD70020' }]}>
                <Icon name={isDarkMode ? "moon" : "sunny"} size={iconSize.md} color="#FFD700" />
              </View>
              <View>
                <Text style={[styles.settingText, { color: colors.text }]}>Dark Mode</Text>
                <Text style={[styles.settingSubtext, { color: colors.textSecondary }]}>{isDarkMode ? 'Enabled' : 'Disabled'}</Text>
              </View>
            </View>
            <Icon name="chevron-forward" size={iconSize.sm} color={colors.textTertiary} />
          </TouchableOpacity>
        </View>

        {/* Support Section */}
        <View style={styles.settingsSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Support</Text>
          
          <TouchableOpacity 
            style={[styles.settingItem, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
            onPress={() => navigation.navigate('HelpSupport')}
          >
            <View style={styles.settingLeft}>
              <View style={[styles.settingIcon, { backgroundColor: '#4A90E220' }]}>
                <Icon name="help-circle-outline" size={iconSize.md} color="#4A90E2" />
              </View>
              <Text style={[styles.settingText, { color: colors.text }]}>Help & Support</Text>
            </View>
            <Icon name="chevron-forward" size={iconSize.sm} color={colors.textTertiary} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.settingItem, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
            onPress={() => navigation.navigate('Terms')}
          >
            <View style={styles.settingLeft}>
              <View style={[styles.settingIcon, { backgroundColor: '#00E67620' }]}>
                <Icon name="document-text-outline" size={iconSize.md} color="#00E676" />
              </View>
              <Text style={[styles.settingText, { color: colors.text }]}>Terms & Conditions</Text>
            </View>
            <Icon name="chevron-forward" size={iconSize.sm} color={colors.textTertiary} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.settingItem, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
            onPress={() => navigation.navigate('Privacy')}
          >
            <View style={styles.settingLeft}>
              <View style={[styles.settingIcon, { backgroundColor: '#9C27B020' }]}>
                <Icon name="shield-outline" size={iconSize.md} color="#9C27B0" />
              </View>
              <Text style={[styles.settingText, { color: colors.text }]}>Privacy Policy</Text>
            </View>
            <Icon name="chevron-forward" size={iconSize.sm} color={colors.textTertiary} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.settingItem, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
            onPress={() => navigation.navigate('About')}
          >
            <View style={styles.settingLeft}>
              <View style={[styles.settingIcon, { backgroundColor: '#FF980020' }]}>
                <Icon name="information-circle-outline" size={iconSize.md} color="#FF9800" />
              </View>
              <View>
                <Text style={[styles.settingText, { color: colors.text }]}>About</Text>
                <Text style={[styles.settingSubtext, { color: colors.textSecondary }]}>Version 1.0.0</Text>
              </View>
            </View>
            <Icon name="chevron-forward" size={iconSize.sm} color={colors.textTertiary} />
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <TouchableOpacity 
          style={[styles.logoutButton, { backgroundColor: isDarkMode ? 'rgba(255, 82, 82, 0.15)' : 'rgba(255, 82, 82, 0.1)' }]}
          onPress={handleLogout}
        >
          <Icon name="log-out-outline" size={iconSize.sm} color="#FF5252" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <View style={{ height: vs(100) }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050816',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.base,
    paddingTop: vs(8),
    paddingBottom: vs(16),
    backgroundColor: 'rgba(26, 31, 58, 0.8)',
    borderBottomWidth: 1,
    borderBottomColor: '#1A1F3A',
  },
  backButton: {
    padding: spacing.xs,
  },
  headerTitle: {
    color: '#4A90E2',
    fontSize: fontSize.xl,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  editButton: {
    padding: spacing.xs,
  },
  userInfoCard: {
    backgroundColor: 'rgba(26, 31, 58, 0.6)',
    marginHorizontal: spacing.base,
    marginTop: vs(20),
    marginBottom: vs(8),
    borderRadius: ms(16),
    padding: spacing.base,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(74, 144, 226, 0.2)',
  },
  userInfoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  avatar: {
    width: ms(60),
    height: ms(60),
    borderRadius: ms(30),
    backgroundColor: 'rgba(74, 144, 226, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#4A90E2',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  userInfoText: {
    justifyContent: 'center',
  },
  userName: {
    color: '#fff',
    fontSize: fontSize.lg,
    fontWeight: '700',
    marginBottom: vs(4),
  },
  userEmail: {
    color: '#9CA3AF',
    fontSize: fontSize.sm,
  },
  userPhone: {
    color: '#9CA3AF',
    fontSize: fontSize.sm,
    marginTop: vs(2),
    flexDirection: 'row',
    alignItems: 'center',
  },
  userPlan: {
    fontSize: fontSize.sm,
    marginTop: vs(2),
    flexDirection: 'row',
    alignItems: 'center',
  },
  editProfileButton: {
    width: ms(40),
    height: ms(40),
    borderRadius: ms(20),
    backgroundColor: 'rgba(74, 144, 226, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingsSection: {
    marginHorizontal: spacing.base,
    marginTop: vs(20),
  },
  sectionTitle: {
    color: '#9CA3AF',
    fontSize: fontSize.xs,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: vs(12),
    marginLeft: spacing.xs,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(26, 31, 58, 0.6)',
    borderRadius: ms(12),
    padding: vs(14),
    marginBottom: vs(8),
    borderWidth: 1,
    borderColor: 'rgba(74, 144, 226, 0.15)',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  settingIcon: {
    width: ms(40),
    height: ms(40),
    borderRadius: ms(10),
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingText: {
    color: '#fff',
    fontSize: fontSize.base,
    fontWeight: '500',
  },
  settingSubtext: {
    color: '#6B7280',
    fontSize: fontSize.sm,
    marginTop: vs(2),
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(26, 31, 58, 0.6)',
    borderRadius: ms(16),
    padding: spacing.base,
    marginBottom: vs(10),
    borderWidth: 1,
    borderColor: 'rgba(74, 144, 226, 0.15)',
  },
  menuIconContainer: {
    width: ms(48),
    height: ms(48),
    borderRadius: ms(12),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  menuTextContainer: {
    flex: 1,
  },
  menuTitle: {
    color: '#fff',
    fontSize: fontSize.base,
    fontWeight: '600',
    marginBottom: vs(2),
  },
  menuSubtitle: {
    color: '#9CA3AF',
    fontSize: fontSize.sm,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    marginHorizontal: spacing.base,
    marginTop: vs(20),
    paddingVertical: vs(14),
    backgroundColor: 'rgba(255, 82, 82, 0.15)',
    borderRadius: ms(12),
    borderWidth: 1,
    borderColor: 'rgba(255, 82, 82, 0.3)',
  },
  logoutText: {
    color: '#FF5252',
    fontSize: fontSize.base,
    fontWeight: '600',
  },
  emptyText: {
    color: '#9CA3AF',
    fontSize: fontSize.sm,
    marginTop: vs(10),
    marginBottom: vs(8),
  },
  emptySubtext: {
    color: '#6B7280',
    fontSize: fontSize.xs,
    textAlign: 'center',
    marginTop: vs(4),
  },
});

export default SettingScreen;
