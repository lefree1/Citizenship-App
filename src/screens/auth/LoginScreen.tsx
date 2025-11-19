"use client"

import { useState } from "react"
import { View, Text, Image, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useNavigation } from "@react-navigation/native"
import { Eye, EyeOff, Mail, Lock } from "lucide-react-native"
import { useAuth } from "../../contexts/AuthContext"
import { Input } from "../../components/ui/Input"
import { Button } from "../../components/ui/Button"
import Toast from "react-native-toast-message"

const LoginScreen = () => {
  const navigation = useNavigation()
  const { login } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    if (!email || !password) {
      Toast.show({
        type: "error",
        text1: "Missing fields",
        text2: "Please enter both email and password",
      })
      return
    }

    setLoading(true)
    try {
      await login(email, password)
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Login failed",
        text2: "Please check your credentials and try again",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-gray-950">
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} className="flex-1">
        <ScrollView className="flex-1 px-6 py-8">
          <View className="items-center mb-8">
            <Image
              source={require("../../../assets/logo-placeholder.png")}
              style={{ width: 120, height: 120 }}
              resizeMode="contain"
            />
            <Text className="text-2xl font-bold mt-4 text-gray-900 dark:text-white">Welcome Back</Text>
            <Text className="text-gray-600 dark:text-gray-400 text-center mt-2">
              Sign in to continue your journey as a responsible citizen
            </Text>
          </View>

          <View className="space-y-4 mb-6">
            <View>
              <View className="relative">
                <Mail size={20} color="#6b7280" className="absolute left-3 top-2.5" />
                <Input
                  placeholder="Email"
                  className="pl-10"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                />
              </View>
            </View>

            <View>
              <View className="relative">
                <Lock size={20} color="#6b7280" className="absolute left-3 top-2.5" />
                <Input
                  placeholder="Password"
                  className="pl-10"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                />
                <TouchableOpacity className="absolute right-3 top-2.5" onPress={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff size={20} color="#6b7280" /> : <Eye size={20} color="#6b7280" />}
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity className="self-end">
              <Text className="text-emerald-600 dark:text-emerald-500">Forgot Password?</Text>
            </TouchableOpacity>
          </View>

          <Button text="Sign In" className="bg-emerald-500 mb-4" loading={loading} onPress={handleLogin} />

          <View className="flex-row items-center justify-center mb-6">
            <View className="flex-1 h-px bg-gray-300 dark:bg-gray-700" />
            <Text className="mx-4 text-gray-500 dark:text-gray-400">Or continue with</Text>
            <View className="flex-1 h-px bg-gray-300 dark:bg-gray-700" />
          </View>

          <View className="flex-row justify-center space-x-4 mb-8">
            <TouchableOpacity className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-800 items-center justify-center">
              <Image source={require("../../../assets/google-icon.png")} style={{ width: 24, height: 24 }} />
            </TouchableOpacity>
            <TouchableOpacity className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-800 items-center justify-center">
              <Image source={require("../../../assets/facebook-icon.png")} style={{ width: 24, height: 24 }} />
            </TouchableOpacity>
            <TouchableOpacity className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-800 items-center justify-center">
              <Image source={require("../../../assets/apple-icon.png")} style={{ width: 24, height: 24 }} />
            </TouchableOpacity>
          </View>

          <View className="flex-row justify-center">
            <Text className="text-gray-600 dark:text-gray-400">Don't have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate("Register")}>
              <Text className="text-emerald-600 dark:text-emerald-500 font-medium">Sign Up</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

export default LoginScreen
