// HOS05A - Root layout
//
// The Expo starter template ships with a floating tab bar that is absolutely
// positioned on top of the screen. It covers the top-left corner of whatever a
// screen renders, which is exactly where several of the HOS listings draw their
// output. A plain headerless Stack is used instead, so the App component owns
// the whole viewport and the styling work is shown exactly as written.
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
