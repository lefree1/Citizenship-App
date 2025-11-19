import { SafeAreaProvider } from "react-native-safe-area-context"
import { NavigationContainer } from "@react-navigation/native"
import { StatusBar } from "expo-status-bar"
import { AuthProvider } from "./src/contexts/AuthContext"
import { ThemeProvider } from "./src/contexts/ThemeContext"
import RootNavigator from "./src/navigation/RootNavigator"
import { GestureHandlerRootView } from "react-native-gesture-handler"
import { SocketProvider } from "./src/contexts/SocketContext"
import { LocationProvider } from "./src/contexts/LocationContext"
import { MissionsProvider } from "./src/contexts/MissionsContext"
import Toast from "react-native-toast-message"

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider>
          <AuthProvider>
            <LocationProvider>
              <SocketProvider>
                <MissionsProvider>
                  <NavigationContainer>
                    <StatusBar style="auto" />
                    <RootNavigator />
                    <Toast />
                  </NavigationContainer>
                </MissionsProvider>
              </SocketProvider>
            </LocationProvider>
          </AuthProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}
