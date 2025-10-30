# Ink Testnet Wallet

A React Native mobile wallet application demonstrating integration with Ink Testnet blockchain using WalletConnect AppKit and Wagmi.

## Demo

<div align="center">
  <img src="./demo/app-demo.gif" alt="App Demo" width="300"/>
</div>

## Download

Download the latest APK to try the app on your Android device:

| Version | Release Date | Download                                     |
| ------- | ------------ | -------------------------------------------- |
| v1.0.0  | 2025-10-09   | [Download APK](./demo/ink-wallet-v1.0.0.apk) |

## Features

- 🔐 Secure wallet connection via WalletConnect
- 💰 View account balance on Ink Testnet
- 📤 Send transactions
- 📥 Receive crypto with QR code
- 📜 Transaction history
- 💬 Chat functionality
- ⚙️ Settings management
- 🎨 Modern UI with React Native

## Tech Stack

- **React Native** 0.77.3
- **Wagmi** 2.16.0 - React Hooks for Ethereum
- **Viem** 2.33.1 - TypeScript Interface for Ethereum
- **Reown AppKit** 1.3.1 - WalletConnect integration
- **TypeScript** 5.0.4
- **React Query** 5.62.2 - Data fetching and caching

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** >= 18 (LTS version recommended)
- **npm** or **yarn** package manager
- **Git**

### For iOS Development:

- **macOS** (required for iOS development)
- **Xcode** 14.0 or later
- **CocoaPods** 1.12.0 or later
  ```bash
  sudo gem install cocoapods
  ```
- **iOS Simulator** or physical iOS device

### For Android Development:

- **Android Studio** (latest stable version)
- **Android SDK** (API level 21 or higher)
- **JDK** 17 or later
- **Android Emulator** or physical Android device
- Set up environment variables:
  - `ANDROID_HOME` pointing to your Android SDK location
  - Add platform-tools to your PATH

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/superdev947/ink-testnet-wallet.git
cd ink-testnet-wallet
```

### 2. Install Dependencies

```bash
npm install
```

Or if you prefer yarn:

```bash
yarn install
```

### 3. Install iOS Dependencies (macOS only)

```bash
cd ios
pod install
cd ..
```

### 4. Configure WalletConnect Project ID

This app requires a WalletConnect Project ID.

1. Visit [WalletConnect Cloud](https://cloud.walletconnect.com/)
2. Create a new project or use an existing one
3. Copy your Project ID
4. Update the configuration in `src/config/appkit.config.ts` with your Project ID

## Running the App

### Start Metro Bundler

First, start the Metro development server:

```bash
npm start
```

Or:

```bash
yarn start
```

Keep this terminal window open and running.

### Run on iOS

**Option 1: Using npm/yarn script**

In a new terminal window:

```bash
npm run ios
```

Or:

```bash
yarn ios
```

**Option 2: Specify a simulator**

```bash
npm run ios -- --simulator="iPhone 15 Pro"
```

**Option 3: Using Xcode**

1. Open `ios/wallet.xcworkspace` in Xcode (not .xcodeproj)
2. Select your target device or simulator
3. Click the Run button (▶️) or press `Cmd + R`

**Troubleshooting iOS:**

If you encounter pod-related issues:

```bash
cd ios
pod deintegrate
pod install
cd ..
```

If you encounter build errors, try cleaning:

```bash
npm run clean
cd ios
xcodebuild clean
cd ..
```

### Run on Android

**Option 1: Using npm/yarn script**

Make sure you have an Android emulator running or a device connected, then in a new terminal window:

```bash
npm run android
```

Or:

```bash
yarn android
```

**Option 2: Using Android Studio**

1. Open the `android` folder in Android Studio
2. Wait for Gradle sync to complete
3. Select your target device or emulator
4. Click the Run button (▶️) or press `Shift + F10`

**Troubleshooting Android:**

If you encounter build errors:

```bash
cd android
./gradlew clean
cd ..
```

On Windows (PowerShell):

```powershell
cd android
.\gradlew.bat clean
cd ..
```

If you encounter "SDK location not found" error:

1. Create a `local.properties` file in the `android` folder
2. Add: `sdk.dir=C:\\Users\\YourUsername\\AppData\\Local\\Android\\Sdk` (adjust path to your SDK location)

## Development

### Project Structure

```
├── src/
│   ├── main.tsx              # Main app component
│   ├── chains/               # Blockchain network configurations
│   ├── components/           # Reusable React components
│   ├── config/               # App configuration
│   ├── constants/            # App constants (colors, spacing, etc.)
│   ├── hooks/                # Custom React hooks
│   ├── screens/              # Screen components
│   ├── styles/               # Global styles
│   ├── types/                # TypeScript type definitions
│   └── utils/                # Utility functions
├── android/                  # Android native code
├── ios/                      # iOS native code
└── __tests__/                # Test files
```

### Available Scripts

- `npm start` - Start Metro bundler
- `npm run ios` - Run iOS app
- `npm run android` - Run Android app
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier
- `npm run typecheck` - Run TypeScript type checking
- `npm test` - Run tests
- `npm run clean` - Clean build artifacts
- `npm run ci` - Run all CI checks (lint, typecheck, test)

### Code Quality

This project uses:

- **ESLint** for code linting
- **Prettier** for code formatting
- **TypeScript** for type safety
- **Jest** for testing

Run quality checks before committing:

```bash
npm run lint
npm run typecheck
npm run test
```

## Environment Requirements

- **Node.js**: >= 18
- **React Native**: 0.77.3
- **iOS Deployment Target**: iOS 13.0+
- **Android Min SDK**: API 21 (Android 5.0)

## Troubleshooting

### Common Issues

**Metro bundler issues:**

```bash
npm start -- --reset-cache
```

**iOS build fails:**

```bash
cd ios
pod deintegrate
pod repo update
pod install
cd ..
```

**Android build fails:**

```bash
cd android
./gradlew clean
cd ..
npm start -- --reset-cache
```

**"Unable to resolve module" errors:**

```bash
npm run clean
npm install
npm start -- --reset-cache
```

### Getting Help

If you encounter issues:

1. Check the [React Native Troubleshooting Guide](https://reactnative.dev/docs/troubleshooting)
2. Visit the [WalletConnect Documentation](https://docs.walletconnect.com/)
3. Check existing issues in the [GitHub repository](https://github.com/superdev947/ink-testnet-wallet/issues)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is private and proprietary.

## Author

**superdev947**

## Links

- Repository: [https://github.com/superdev947/ink-testnet-wallet](https://github.com/superdev947/ink-testnet-wallet)
- WalletConnect: [https://walletconnect.com/](https://walletconnect.com/)
- Wagmi Documentation: [https://wagmi.sh/](https://wagmi.sh/)
- React Native: [https://reactnative.dev/](https://reactnative.dev/)
