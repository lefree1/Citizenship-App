"use client"

import { useState, useEffect } from "react"
import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useNavigation, useRoute } from "@react-navigation/native"
import { ArrowLeft, MapPin, Star, Clock, Users, Camera, Upload } from "lucide-react-native"
import { useMissions } from "../../contexts/MissionsContext"
import { Card } from "../../components/ui/Card"
import { Badge } from "../../components/ui/Badge"
import { Button } from "../../components/ui/Button"
import { Avatar } from "../../components/ui/Avatar"
import { ProgressBar } from "../../components/ui/ProgressBar"
import { formatDistance } from "../../utils/formatters"
import * as ImagePicker from "expo-image-picker"
import Toast from "react-native-toast-message"

const MissionDetailScreen = () => {
  const navigation = useNavigation()
  const route = useRoute()
  const { missionId } = route.params
  const { missions, updateMissionProgress } = useMissions()
  const [mission, setMission] = useState(null)
  const [image, setImage] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const foundMission = missions.find((m) => m.id === missionId)
    if (foundMission) {
      setMission(foundMission)
    }
  }, [missionId, missions])

  const handleTakePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync()

    if (status !== "granted") {
      Toast.show({
        type: "error",
        text1: "Camera permission needed",
        text2: "We need camera access to take photos for mission proof",
      })
      return
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    })

    if (!result.canceled) {
      setImage(result.assets[0].uri)
    }
  }

  const handleSubmitMission = async () => {
    if (!image) {
      Toast.show({
        type: "error",
        text1: "Photo required",
        text2: "Please take a photo as proof of completion",
      })
      return
    }

    setLoading(true)

    try {
      // In a real app, you would upload the image to your server here
      await new Promise((resolve) => setTimeout(resolve, 1500)) // Simulate network request

      await updateMissionProgress(missionId, {
        status: "completed",
        completedSteps: mission.steps.length,
        progress: 1,
        proofImage: image,
      })

      Toast.show({
        type: "success",
        text1: "Mission Completed!",
        text2: `You earned ${mission.xp} XP`,
      })

      navigation.navigate("MissionCompletion", { missionId })
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Submission failed",
        text2: "Please try again later",
      })
    } finally {
      setLoading(false)
    }
  }

  if (!mission) {
    return (
      <SafeAreaView className="flex-1 bg-emerald-50 dark:bg-emerald-950">
        <View className="flex-row items-center h-16 px-4 border-b border-gray-200 dark:border-gray-800">
          <TouchableOpacity onPress={() => navigation.goBack()} className="flex-row items-center">
            <ArrowLeft size={20} color="black" />
            <Text className="ml-2">Back</Text>
          </TouchableOpacity>
        </View>
        <View className="flex-1 items-center justify-center">
          <Text>Loading mission details...</Text>
        </View>
      </SafeAreaView>
    )
  }

  const userProgress = mission.userProgress || {
    status: "not-started",
    completedSteps: 0,
    progress: 0,
  }

  return (
    <SafeAreaView className="flex-1 bg-emerald-50 dark:bg-emerald-950">
      <View className="flex-row items-center h-16 px-4 border-b border-gray-200 dark:border-gray-800">
        <TouchableOpacity onPress={() => navigation.goBack()} className="flex-row items-center">
          <ArrowLeft size={20} color="black" />
          <Text className="ml-2">Back</Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1">
        <View className="px-4 py-6">
          <View className="relative w-full h-48 rounded-lg overflow-hidden mb-6">
            <Image
              source={{ uri: mission.imageUrl || "https://via.placeholder.com/800x400" }}
              style={{ width: "100%", height: "100%" }}
              resizeMode="cover"
            />
            <View className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex-col justify-end p-4">
              <Badge text={mission.category.name} className="self-start mb-2 bg-emerald-500" />
              <Text className="text-2xl font-bold text-white">{mission.title}</Text>
            </View>
          </View>

          <View className="grid gap-6 mb-8">
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-2">
                <MapPin size={20} color="#6b7280" />
                <Text className="text-sm text-gray-600 dark:text-gray-400">{formatDistance(mission.distance)}</Text>
              </View>
              <View className="flex-row items-center gap-2">
                <Star size={20} color="#eab308" />
                <Text className="font-medium">{mission.xp} XP</Text>
              </View>
            </View>

            <View className="flex-row flex-wrap gap-4">
              <Card className="flex-1 min-w-[120px]">
                <View className="p-4 items-center">
                  <Clock size={20} color="#6b7280" className="mb-2" />
                  <Text className="text-sm font-medium">{mission.timeEstimate}</Text>
                  <Text className="text-xs text-gray-500">Estimated time</Text>
                </View>
              </Card>

              <Card className="flex-1 min-w-[120px]">
                <View className="p-4 items-center">
                  <Users size={20} color="#6b7280" className="mb-2" />
                  <Text className="text-sm font-medium">{mission.participants} people</Text>
                  <Text className="text-xs text-gray-500">Participating</Text>
                </View>
              </Card>
            </View>

            <View>
              <Text className="text-lg font-semibold mb-2">Mission Description</Text>
              <Text className="text-gray-700 dark:text-gray-300 mb-4">{mission.description}</Text>

              <Text className="text-md font-semibold mb-2">Steps to Complete:</Text>
              {mission.steps.map((step, index) => (
                <View key={index} className="flex-row mb-2">
                  <Text className="text-gray-700 dark:text-gray-300 mr-2">{index + 1}.</Text>
                  <Text className="text-gray-700 dark:text-gray-300 flex-1">{step}</Text>
                </View>
              ))}

              <View className="mt-4">
                <Text className="text-sm text-gray-600 dark:text-gray-400">In partnership with:</Text>
                <View className="flex-row flex-wrap items-center gap-2 mt-1">
                  {mission.partners.map((partner, index) => (
                    <Badge key={index} text={partner} variant="outline" className="bg-white dark:bg-gray-800" />
                  ))}
                </View>
              </View>
            </View>
          </View>

          <Card className="mb-6">
            <View className="p-4">
              <Text className="font-semibold mb-3">Mission Progress</Text>
              <View className="space-y-4">
                {mission.steps.map((step, index) => {
                  const isCompleted = userProgress.completedSteps > index
                  const isInProgress = userProgress.completedSteps === index

                  return (
                    <View key={index}>
                      <View className="flex-row items-center justify-between mb-1">
                        <Text className="text-sm font-medium">
                          Step {index + 1}: {step.split(" ").slice(0, 3).join(" ")}...
                        </Text>
                        <Badge
                          text={isCompleted ? "Completed" : isInProgress ? "In Progress" : "Pending"}
                          variant="outline"
                          className={
                            isCompleted
                              ? "bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200"
                              : isInProgress
                                ? "bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200"
                                : "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200"
                          }
                        />
                      </View>
                      <ProgressBar
                        progress={isCompleted ? 1 : isInProgress ? 0.5 : 0}
                        color={isCompleted ? "#10b981" : isInProgress ? "#f59e0b" : "#6b7280"}
                      />
                    </View>
                  )
                })}
              </View>
            </View>
          </Card>

          <Card className="bg-white dark:bg-gray-900 mb-6">
            <View className="p-4">
              <Text className="font-semibold mb-3">Upload Proof</Text>
              <TouchableOpacity
                onPress={handleTakePhoto}
                className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-8 items-center"
              >
                {image ? (
                  <Image
                    source={{ uri: image }}
                    style={{ width: "100%", height: 200, borderRadius: 8 }}
                    resizeMode="cover"
                  />
                ) : (
                  <>
                    <Camera size={40} color="#9ca3af" className="mb-4" />
                    <Text className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      Take a photo of the cleaned area
                    </Text>
                    <Button text="Take Photo" className="bg-emerald-500" icon={<Camera size={16} color="white" />} />
                  </>
                )}
              </TouchableOpacity>
            </View>
            <View className="px-4 pb-4">
              <Button
                text="Submit Mission"
                className="w-full bg-emerald-500"
                icon={<Upload size={16} color="white" />}
                disabled={!image || loading}
                loading={loading}
                onPress={handleSubmitMission}
              />
            </View>
          </Card>

          <View>
            <Text className="font-semibold mb-3">Other Citizens on this Mission</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View className="flex-row">
                {[...Array(5)].map((_, index) => (
                  <Avatar
                    key={index}
                    source={require("../../../assets/avatar-placeholder.png")}
                    className="mr-[-8px] border-2 border-white dark:border-gray-900"
                  />
                ))}
                <View className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-white dark:border-gray-900 bg-gray-200 dark:bg-gray-800">
                  <Text className="text-xs font-medium">+8</Text>
                </View>
              </View>
            </ScrollView>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default MissionDetailScreen
