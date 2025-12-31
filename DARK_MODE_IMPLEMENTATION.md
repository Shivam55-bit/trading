# Dark Mode Implementation

## Overview
The app now supports dynamic dark/light mode theming. Users can toggle between themes from the Settings screen, and the preference is persisted across app restarts.

## Architecture

### ThemeContext (`src/context/ThemeContext.js`)
- Global theme state management using React Context
- AsyncStorage persistence for theme preference
- Provides:
  - `isDarkMode`: Boolean state for current theme
  - `toggleTheme`: Function to switch themes
  - `colors`: Dynamic color palette based on current theme

### Color Palettes

#### Dark Mode (Default)
```javascript
{
  background: '#050816',
  cardBackground: 'rgba(26, 31, 58, 0.6)',
  headerBackground: 'rgba(26, 31, 58, 0.8)',
  text: '#FFFFFF',
  textSecondary: '#9CA3AF',
  textTertiary: '#6B7280',
  primary: '#4A90E2',
  success: '#00E676',
  error: '#FF5252',
  warning: '#FF9800',
  border: 'rgba(74, 144, 226, 0.2)',
  tabBar: '#000000',
  tabBarBorder: '#1F2937',
  inputBackground: '#FFFFFF',
  inputText: '#000000',
}
```

#### Light Mode
```javascript
{
  background: '#F5F5F5',
  cardBackground: '#FFFFFF',
  headerBackground: '#FFFFFF',
  text: '#1F2937',
  textSecondary: '#6B7280',
  textTertiary: '#9CA3AF',
  primary: '#4A90E2',
  success: '#00E676',
  error: '#FF5252',
  warning: '#FF9800',
  border: '#E5E7EB',
  tabBar: '#FFFFFF',
  tabBarBorder: '#E5E7EB',
  inputBackground: '#F9FAFB',
  inputText: '#1F2937',
}
```

## Usage

### In Components
```javascript
import { useTheme } from '../context/ThemeContext';

const MyComponent = () => {
  const { isDarkMode, toggleTheme, colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.text, { color: colors.text }]}>Hello</Text>
      <TouchableOpacity onPress={toggleTheme}>
        <Text>Toggle Theme</Text>
      </TouchableOpacity>
    </View>
  );
};
```

### StatusBar
```javascript
<StatusBar
  barStyle={isDarkMode ? "light-content" : "dark-content"}
  backgroundColor={colors.background}
/>
```

## Updated Screens

All major screens have been updated to support theme switching:

1. ✅ **ProfileScreen (Settings)** - Has the Dark Mode toggle button
2. ✅ **HomeScreen** - Quote list with drawer
3. ✅ **WalletScreen** - Balance and transactions
4. ✅ **ReferralScreen** - Referral tree and earnings
5. ✅ **TradesScreen** - Trading history
6. ✅ **LoginScreen** - Authentication
7. ✅ **RegisterScreen** - User registration
8. ✅ **DepositScreen** - Deposit funds
9. ✅ **WithdrawalScreen** - Withdrawal requests
10. ✅ **BottomTabs** - Navigation tabs

## How to Toggle Dark Mode

1. Open the app
2. Navigate to **Settings** tab (bottom navigation)
3. Scroll to **App Settings** section
4. Tap on **Dark Mode** option
5. The entire app will instantly switch themes
6. The preference is saved automatically

## Features

- ✅ Instant theme switching without app restart
- ✅ Persistent preference using AsyncStorage
- ✅ Consistent theming across all screens
- ✅ Dynamic StatusBar styling
- ✅ Smooth transitions between themes
- ✅ Proper contrast ratios for readability
- ✅ Icon updates (moon for dark, sun for light)

## Testing

To test the dark mode feature:
1. Run the app: `npx react-native run-android`
2. Navigate to Settings screen
3. Toggle the Dark Mode option
4. Verify all screens update correctly
5. Close and reopen app to verify persistence

## Technical Details

### Theme Persistence
- Uses `@react-native-async-storage/async-storage`
- Key: `'theme'`
- Values: `'dark'` or `'light'`
- Loaded on app mount in `ThemeContext`

### Color Application
- All colors applied dynamically via inline styles
- Format: `style={[styles.staticStyle, { dynamicColor: colors.property }]}`
- Ensures immediate updates when theme changes

### Best Practices
1. Always use `colors` object from `useTheme()`
2. Never hardcode color values in components
3. Apply dynamic colors inline, not in StyleSheet
4. Use semantic color names (text, background, primary, etc.)

## Future Enhancements

Potential improvements:
- [ ] System theme detection (follow device settings)
- [ ] Custom theme colors
- [ ] Theme scheduling (auto-switch at specific times)
- [ ] More theme variants (sepia, high contrast, etc.)
- [ ] Animated theme transitions

## File Structure
```
src/
├── context/
│   └── ThemeContext.js          # Theme context provider
├── screens/
│   ├── ProfileScreen.js         # Settings with Dark Mode toggle
│   ├── HomeScreen.js            # Theme-aware home screen
│   ├── WalletScreen.js          # Theme-aware wallet screen
│   └── ... (all other screens)
└── navigation/
    └── BottomTabs.js            # Theme-aware bottom tabs
```

## Support

If you encounter any theme-related issues:
1. Check that ThemeProvider wraps the app in `App.js`
2. Verify `useTheme()` is called in component
3. Ensure colors are applied inline, not in StyleSheet
4. Check AsyncStorage permissions if persistence fails

---

**Implementation Date**: November 21, 2025
**React Native Version**: 0.76+
**Minimum Android**: API 23+
