"use client"

import { useState } from "react"
import { View, Text, Image, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useNavigation } from "@react-navigation/native"
import { Eye, EyeOff, Mail, Lock, User } from "lucide-react-native"
import { useAuth } from "../../contexts/AuthContext"
import { Input } from "../../components/ui/Input"
import { Button } from "../../components/ui/Button"
import Toast from "react-native-toast-message"

const RegisterScreen = () => {
  const navigation = useNavigation()
  const { register } = useAuth()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleRegister = async () => {
    if (!name || !email || !password || !confirmPassword) {
      Toast.show({
        type: "error",
        text1: "Missing fields",
        text2: "Please fill in all fields",
      })
      return
    }

    if (password !== confirmPassword) {
      Toast.show({
        type: "error",
        text1: "Passwords do not match",
        text2: "Please make sure your passwords match",
      })
      return
    }

    setLoading(true)
    try {
      await register(email, password, name)
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Registration failed",
        text2: "Please try again later",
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
            <Text className="text-2xl font-bold mt-4 text-gray-900 dark:text-white">Create Account</Text>
            <Text className="text-gray-600 dark:text-gray-400 text-center mt-2">
              Join the community of responsible citizens making a difference
            </Text>
          </View>

          <View className="space-y-4 mb-6">
            <View>
              <View className="relative">
                <User size={20} color="#6b7280" className="absolute left-3 top-2.5" />
                <Input placeholder="Full Name" className="pl-10" value={name} onChangeText={setName} />
              </View>
            </View>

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

            <View>
              <View className="relative">
                <Lock size={20} color="#6b7280" className="absolute left-3 top-2.5" />
                <Input
                  placeholder="Confirm Password"
                  className="pl-10"
                  secureTextEntry={!showPassword}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                />
              </View>
            </View>
          </View>

          <Button text="Sign Up" className="bg-emerald-500 mb-4" loading={loading} onPress={handleRegister} />

          <View className="flex-row items-center justify-center mb-6">
            <View className="flex-1 h-px bg-gray-300 dark:bg-gray-700" />
            <Text className="mx-4 text-gray-500 dark:text-gray-400">Or sign up with</Text>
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
            <Text className="text-gray-600 dark:text-gray-400">Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate("Login")}>
              <Text className="text-emerald-600 dark:text-emerald-500 font-medium">Sign In</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

export default RegisterScreen
