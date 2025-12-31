import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image } from 'react-native';

import HomeScreen from '../screens/HomeScreen';
import TradesScreen from '../screens/TradesScreen';
import ChartsScreen from '../screens/ChartsScreen';
import HistoryScreen from '../screens/HistoryScreen';
import SettingScreen from '../screens/SettingScreen';

// Custom thin icons
import QuotesIconThin from '../components/icons/QuotesIconThin';
import ChartsIconThin from '../components/icons/ChartsIconThin';
import TradeIconThin from '../components/icons/TradeIconThin';

// PNG icons
const historyIcon = require('../assets/images/history.png');
const settingsIcon = require('../assets/images/setting.png');

import { ROUTES } from '../constants/routes';
import { FONTS } from '../theme/fonts';
import { useTheme } from '../context/ThemeContext';

const Tab = createBottomTabNavigator();

const BottomTabs = () => {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        /** ICONS */
        tabBarIcon: ({ focused, color, size }) => {
          switch (route.name) {
            case ROUTES.QUOTES:
              return <QuotesIconThin size={size * 1.15} color={color} />;
            case ROUTES.CHARTS:
              return <ChartsIconThin size={size * 1.15} color={color} />;
            case ROUTES.TRADES:
              return <TradeIconThin size={size} color={color} />;
            case ROUTES.HISTORY:
              return (
                <Image
                  source={historyIcon}
                  style={{ width: size * 0.85, height: size * 0.85, tintColor: color }}
                  resizeMode="contain"
                />
              );
            case ROUTES.PROFILE:
              return (
                <Image
                  source={settingsIcon}
                  style={{ width: size * 0.85, height: size * 0.85, tintColor: color }}
                  resizeMode="contain"
                />
              );
            default:
              return null;
          }
        },

        /** COLORS */
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textTertiary,

        /** TAB BAR STYLING */
        tabBarStyle: {
          backgroundColor: colors.tabBar,
          borderTopColor: colors.tabBarBorder,
          height: 64,
          paddingBottom: 8,
          paddingTop: 8,
          elevation: 0,
        },

        tabBarLabelStyle: {
          fontSize: FONTS.sizes.xs,
          fontWeight: FONTS.weights.medium,
        },
      })}
    >

      <Tab.Screen
        name={ROUTES.QUOTES}
        component={HomeScreen}
        options={{ tabBarLabel: 'Quotes' }}
      />

      <Tab.Screen
        name={ROUTES.CHARTS}
        component={ChartsScreen}
        options={{ tabBarLabel: 'Charts' }}
      />

      <Tab.Screen
        name={ROUTES.TRADES}
        component={TradesScreen}
        options={{ tabBarLabel: 'Trades' }}
      />

      <Tab.Screen
        name={ROUTES.HISTORY}
        component={HistoryScreen}
        options={{ tabBarLabel: 'History' }}
      />

      <Tab.Screen
        name={ROUTES.PROFILE}
        component={SettingScreen}
        options={{ tabBarLabel: 'Settings' }}
      />

    </Tab.Navigator>
  );
};

export default BottomTabs;
