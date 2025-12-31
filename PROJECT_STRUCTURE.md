# TradingView - React Native App

A professionally structured React Native CLI project with best practices, clean architecture, and production-ready code.

## 📁 Project Structure

```
TradingView/
├── src/
│   ├── assets/
│   │   ├── images/          # Image assets
│   │   └── icons/           # Custom icons
│   ├── components/
│   │   └── CustomButton.js  # Reusable button component
│   ├── screens/
│   │   ├── HomeScreen.js    # Home screen
│   │   └── ProfileScreen.js # Profile screen
│   ├── navigation/
│   │   ├── AppNavigator.js  # Stack navigator
│   │   └── BottomTabs.js    # Bottom tab navigator
│   ├── context/
│   │   └── AppContext.js    # Global state context
│   ├── hooks/
│   │   └── useDebounce.js   # Custom debounce hook
│   ├── utils/
│   │   └── helpers.js       # Utility functions
│   ├── services/
│   │   └── api.js           # Axios API service
│   ├── constants/
│   │   └── routes.js        # Route name constants
│   ├── theme/
│   │   ├── colors.js        # Color palette
│   │   └── fonts.js         # Typography config
│   └── store/
│       └── index.js         # State management
├── android/                 # Android native code
├── ios/                     # iOS native code
├── App.js                   # Root component
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js >= 20
- npm or yarn
- Android Studio (for Android)
- Xcode (for iOS, macOS only)

### Installation & Run

```bash
# Install dependencies (already done)
npm install

# Run on Android
npm run android

# Run on iOS (macOS only)
cd ios && pod install && cd ..
npm run ios

# Start Metro bundler
npm start
```

## 📦 Installed Dependencies

✅ All dependencies are already installed:
- `@react-navigation/native` - Navigation
- `@react-navigation/native-stack` - Stack navigator
- `@react-navigation/bottom-tabs` - Tab navigator
- `react-native-screens` - Native primitives
- `react-native-safe-area-context` - Safe area
- `react-native-vector-icons` - Icons (configured)
- `axios` - HTTP client
- `@react-native-async-storage/async-storage` - Storage

## 🎨 Features

✅ Clean Architecture  
✅ Navigation (Stack + Tab)  
✅ Theme System (colors, fonts)  
✅ API Service Layer  
✅ Custom Components  
✅ Utility Functions  
✅ Context API Setup  

## 📱 Screens

- **HomeScreen** - Main landing with features
- **ProfileScreen** - User profile and stats

## 🛠️ Development Commands

```bash
npm start              # Start Metro
npm run android        # Run Android
npm run ios           # Run iOS
npm test              # Run tests
npm run lint          # Lint code
npm start -- --reset-cache  # Clear cache
```

## 📝 Adding New Screens

1. Create in `src/screens/YourScreen.js`
2. Add route in `src/constants/routes.js`
3. Import in `src/navigation/AppNavigator.js`

## 🐛 Troubleshooting

```bash
# Clear cache
npm start -- --reset-cache

# Clean Android build
cd android && ./gradlew clean && cd ..
```

## 📚 Resources

- [React Native Docs](https://reactnative.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Vector Icons](https://github.com/oblador/react-native-vector-icons)

**Happy Coding! 🚀**
