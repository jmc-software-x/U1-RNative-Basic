
```sh
#Init App
npx @react-native-community/cli init MyFirstApp

# Inspect Project
npx react-native doctor

# Show devices
adb devices -l

# Show Device Logs 
adb -s R5GYA1RY54L logcat

# Run Android App
npx react-native run-android

# Show iOS Devices
xcrun simctl list devices

# Run iOS App
xcrun simctl boot "iPhone 16 Pro"
npx react-native run-ios --simulator "iPhone 16 Pro"
```