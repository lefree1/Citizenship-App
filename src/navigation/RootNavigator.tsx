"use client"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { useAuth } from "../contexts/AuthContext"
import { Compass, Users, User } from "lucide-react-native"
import { View, TouchableOpacity } from "react-native"

// Auth Screens
import LoginScreen from "../screens/auth/LoginScreen"
import RegisterScreen from "../screens/auth/RegisterScreen"
import OnboardingScreen from "../screens/auth/OnboardingScreen"

// Main Screens
import HomeScreen from "../screens/main/HomeScreen"
import ScannerScreen from "../screens/main/ScannerScreen"
import MissionDetailScreen from "../screens/main/MissionDetailScreen"
import ProfileScreen from "../screens/main/ProfileScreen"
import CommunityScreen from "../screens/main/CommunityScreen"
import MissionCompletionScreen from "../screens/main/MissionCompletionScreen"
import RewardDetailScreen from "../screens/main/RewardDetailScreen"
import BadgeDetailScreen from "../screens/main/BadgeDetailScreen"
import SettingsScreen from "../screens/main/SettingsScreen"
import CommunityPostScreen from "../screens/main/CommunityPostScreen"
import CommunityEventScreen from "../screens/main/CommunityEventScreen"
import CommunityGroupScreen from "../screens/main/CommunityGroupScreen"
import MapScreen from "../screens/main/MapScreen"
import ARMissionScreen from "../screens/main/ARMissionScreen"

// Stack navigators
const Stack = createNativeStackNavigator()
const Tab = createBottomTabNavigator()
const HomeStack = createNativeStackNavigator()
const CommunityStack = createNativeStackNavigator()
const ProfileStack = createNativeStackNavigator()

// Custom tab bar button for the scanner
const ScanButton = ({ onPress }) => (
  <TouchableOpacity
    onPress={onPress}
    style={{
      top: -20,
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <View
      style={{
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: "#10b981",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <View
        style={{
          width: 24,
          height: 24,
          borderWidth: 2,
          borderColor: "white",
          borderRadius: 4,
        }}
      />
    </View>
  </TouchableOpacity>
)

// Home stack navigator
const HomeStackNavigator = () => (
  <HomeStack.Navigator screenOptions={{ headerShown: false }}>
    <HomeStack.Screen name="HomeMain" component={HomeScreen} />
    <HomeStack.Screen name="MissionDetail" component={MissionDetailScreen} />
    <HomeStack.Screen name="MissionCompletion" component={MissionCompletionScreen} />
    <HomeStack.Screen name="RewardDetail" component={RewardDetailScreen} />
    <HomeStack.Screen name="BadgeDetail" component={BadgeDetailScreen} />
    <HomeStack.Screen name="Map" component={MapScreen} />
    <HomeStack.Screen name="ARMission" component={ARMissionScreen} />
  </HomeStack.Navigator>
)

// Community stack navigator
const CommunityStackNavigator = () => (
  <CommunityStack.Navigator screenOptions={{ headerShown: false }}>
    <CommunityStack.Screen name="CommunityMain" component={CommunityScreen} />
    <CommunityStack.Screen name="CommunityPost" component={CommunityPostScreen} />
    <CommunityStack.Screen name="CommunityEvent" component={CommunityEventScreen} />
    <CommunityStack.Screen name="CommunityGroup" component={CommunityGroupScreen} />
  </CommunityStack.Navigator>
)

// Profile stack navigator
const ProfileStackNavigator = () => (
  <ProfileStack.Navigator screenOptions={{ headerShown: false }}>
    <ProfileStack.Screen name="ProfileMain" component={ProfileScreen} />
    <ProfileStack.Screen name="Settings" component={SettingsScreen} />
    <ProfileStack.Screen name="MissionDetail" component={MissionDetailScreen} />
    <ProfileStack.Screen name="BadgeDetail" component={BadgeDetailScreen} />
    <ProfileStack.Screen name="RewardDetail" component={RewardDetailScreen} />
  </ProfileStack.Navigator>
)

// Main tab navigator
const TabNavigator = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarStyle: {
        backgroundColor: "white",
        borderTopWidth: 1,
        borderTopColor: "#e5e7eb",
        height: 60,
        paddingBottom: 10,
      },
      tabBarActiveTintColor: "#10b981",
      tabBarInactiveTintColor: "#6b7280",
    }}
  >
    <Tab.Screen
      name="Home"
      component={HomeStackNavigator}
      options={{
        tabBarIcon: ({ color }) => <Compass size={24} color={color} />,
        tabBarLabel: "Explore",
      }}
    />
    <Tab.Screen
      name="Scanner"
      component={ScannerScreen}
      options={{
        tabBarButton: (props) => <ScanButton {...props} />,
        tabBarLabel: () => null,
      }}
    />
    <Tab.Screen
      name="Community"
      component={CommunityStackNavigator}
      options={{
        tabBarIcon: ({ color }) => <Users size={24} color={color} />,
        tabBarLabel: "Community",
      }}
    />
    <Tab.Screen
      name="Profile"
      component={ProfileStackNavigator}
      options={{
        tabBarIcon: ({ color }) => <User size={24} color={color} />,
        tabBarLabel: "Profile",
      }}
    />
  </Tab.Navigator>
)

// Root navigator
const RootNavigator = () => {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    // You could return a loading screen here
    return null
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {user ? (
        <Stack.Screen name="Main" component={TabNavigator} />
      ) : (
        <>
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
        </>
      )}
    </Stack.Navigator>
  )
}

export default RootNavigator
