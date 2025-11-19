"use client"

import { useEffect } from "react"
import { View, Text, Image } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useNavigation, useRoute } from "@react-navigation/native"
import { CheckCircle, Star, Share2 } from "lucide-react-native"
import { useMissions } from "../../contexts/MissionsContext"
import { Button } from "../../components/ui/Button"
import LottieView from "lottie-react-native"
import * as Haptics from "expo-haptics"

const MissionCompletionScreen = () => {
  const navigation = useNavigation()
  const route = useRoute()
  const { missionId } = route.params
  const { missions } = useMissions()
  const mission = missions.find((m) => m.id === missionId)

  useEffect(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
  }, [])

  if (!mission) {
    return (
      <SafeAreaView className="flex-1 bg-emerald-50 dark:bg-emerald-950 items-center justify-center">
        <Text>Loading...</Text>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView className="flex-1 bg-emerald-50 dark:bg-emerald-950">
      <View className="flex-1 items-center justify-center px-6">
        <View className="w-full max-w-md items-center">
          <View className="mb-6">
            <LottieView
              source={require("../../../assets/confetti-animation.json")}
              autoPlay
              loop={false}
              style={{ width: 300, height: 300, position: "absolute", top: -100, left: -50 }}
            />
            <View className="w-24 h-24 rounded-full bg-emerald-100 dark:bg-emerald-900 items-center justify-center mb-4">
              <CheckCircle size={60} color="#10b981" />
            </View>
          </View>

          <Text className="text-3xl font-bold text-center mb-2">Mission Complete!</Text>
          <Text className="text-lg text-gray-600 dark:text-gray-400 text-center mb-6">
            You've successfully completed the "{mission.title}" mission
          </Text>

          <View className="w-full bg-white dark:bg-gray-900 rounded-xl p-6 mb-8 items-center">
            <View className="flex-row items-center mb-4">
              <Star size={24} color="#eab308" />
              <Text className="text-2xl font-bold ml-2">{mission.xp} XP</Text>
            </View>

            <Text className="text-center text-gray-600 dark:text-gray-400 mb-4">
              You've earned XP and unlocked new rewards!
            </Text>

            {mission.badge && (
              <View className="bg-amber-50 dark:bg-amber-900/30 rounded-lg p-4 w-full mb-4">
                <View className="flex-row items-center">
                  <Image
                    source={{ uri: mission.badge.imageUrl || "https://via.placeholder.com/60" }}
                    style={{ width: 60, height: 60, borderRadius: 30 }}
                  />
                  <View className="ml-4 flex-1">
                    <Text className="font-bold">New Badge Unlocked!</Text>
                    <Text className="text-gray-600 dark:text-gray-400">{mission.badge.name}</Text>
                  </View>
                </View>
              </View>
            )}

            <View className="w-full">
              <Button
                text="Share Achievement"
                variant="outline"
                className="mb-3"
                icon={<Share2 size={16} color="#10b981" />}
              />

              <Button
                text="Continue Exploring"
                className="bg-emerald-500"
                onPress={() => navigation.navigate("HomeMain")}
              />
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  )
}

export default MissionCompletionScreen
