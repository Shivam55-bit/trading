# Installation Guide

## Required Dependencies

Run these commands in your project root directory:

```bash
# Core Navigation Dependencies
npm install @react-navigation/native
npm install @react-navigation/native-stack
npm install @react-navigation/bottom-tabs

# Required React Native Dependencies
npm install react-native-screens react-native-safe-area-context

# Icons
npm install react-native-vector-icons

# HTTP Client
npm install axios

# Storage
npm install @react-native-async-storage/async-storage
```

## iOS Setup (if targeting iOS)

After installing dependencies, run:

```bash
cd ios
pod install
cd ..
```

## Android Setup for Vector Icons

### 1. Add the following to `android/app/build.gradle`:

```gradle
apply from: file("../../node_modules/react-native-vector-icons/fonts.gradle")
```

### 2. Or manually copy fonts:

Add this to `android/app/build.gradle` inside the `android` block:

```gradle
android {
    ...
    
    project.ext.vectoricons = [
        iconFontNames: [ 'Ionicons.ttf' ]
    ]

    apply from: file("../../node_modules/react-native-vector-icons/fonts.gradle")
}
```

## Run the Application

### Android:
```bash
npm run android
```

### iOS:
```bash
npm run ios
```

## Start Metro Bundler

```bash
npm start
```

Or with cache reset:

```bash
npm start -- --reset-cache
```

## Troubleshooting

### Clear Cache and Rebuild:

```bash
# Clear Metro cache
npm start -- --reset-cache

# Clear Android build
cd android
./gradlew clean
cd ..

# Rebuild
npm run android
```

### Icon Issues:

If icons don't show up on Android:
1. Make sure fonts.gradle is applied in build.gradle
2. Rebuild the app completely
3. Clear cache and restart

## Project Structure Created

```
src/
├── assets/
│   ├── images/
│   └── icons/
├── components/
│   └── CustomButton.js
├── screens/
│   ├── HomeScreen.js
│   └── ProfileScreen.js
├── navigation/
│   ├── AppNavigator.js
│   └── BottomTabs.js
├── context/
│   └── AppContext.js
├── hooks/
│   └── useDebounce.js
├── utils/
│   └── helpers.js
├── services/
│   └── api.js
├── constants/
│   └── routes.js
├── theme/
│   ├── colors.js
│   └── fonts.js
└── store/
```

## Next Steps

1. ✅ Install all dependencies
2. ✅ Configure Android/iOS for vector icons
3. ✅ Run the application
4. 🚀 Start building your features!

Enjoy your professionally structured React Native application!
