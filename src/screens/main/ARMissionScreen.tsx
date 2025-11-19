"use client"

/**
 * ARMissionScreen.tsx
 *
 * A screen for AR-based mission interactions
 */

import { useState, useRef, useEffect } from "react"
import { View, Text, StyleSheet, TouchableOpacity, Animated, Alert } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Camera } from "expo-camera"
import { useNavigation, useRoute } from "@react-navigation/native"
import { ArrowLeft, Camera as CameraIcon, Check, X, Info } from "lucide-react-native"
import { Button } from "../../components/ui/Button"
import { Card } from "../../components/ui/Card"
import { ProgressBar } from "../../components/ui/ProgressBar"
import * as Haptics from "expo-haptics"
import MarkerDetector from "../../utils/opencv/MarkerDetector"
import { markersToOverlayItems, featuresToOverlayItems } from "../../utils/opencv/ARUtils"
import AROverlay from "../../components/ar/AROverlay"
import { useMissions } from "../../contexts/MissionsContext"

const ARMissionScreen = () => {
  const navigation = useNavigation()
  const route = useRoute()
  const { missionId } = route.params
  const { missions, updateMissionProgress } = useMissions()
  const [mission, setMission] = useState(null)
  const [hasPermission, setHasPermission] = useState(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [overlayItems, setOverlayItems] = useState([])
  const [currentStep, setCurrentStep] = useState(0)
  const [capturedImages, setCapturedImages] = useState([])
  const [showInstructions, setShowInstructions] = useState(true)
  const cameraRef = useRef(null)
  const fadeAnim = useRef(new Animated.Value(1)).current

  // Get mission data
  useEffect(() => {
    const foundMission = missions.find((m) => m.id === missionId)
    if (foundMission) {
      setMission(foundMission)

      // Set current step based on mission progress
      if (foundMission.userProgress) {
        setCurrentStep(foundMission.userProgress.completedSteps)
      }
    }
  }, [missionId, missions])

  // Request camera permission
  useEffect(() => {
    ;(async () => {
      const { status } = await Camera.requestCameraPermissionsAsync()
      setHasPermission(status === "granted")
    })()
  }, [])

  // Fade out instructions after a delay
  useEffect(() => {
    if (showInstructions) {
      const timer = setTimeout(() => {
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }).start(() => {
          setShowInstructions(false)
        })
      }, 5000)

      return () => clearTimeout(timer)
    }
  }, [showInstructions])

  const captureImage = async () => {
    if (cameraRef.current && !isProcessing) {
      setIsProcessing(true)
      try {
        const photo = await cameraRef.current.takePictureAsync({
          quality: 0.8,
          base64: false,
          skipProcessing: true,
        })

        // Process the image with OpenCV
        await processImage(photo.uri)

        // Add to captured images
        setCapturedImages([...capturedImages, photo.uri])

        // Haptic feedback
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)

        // Update step if needed
        if (currentStep < mission.steps.length - 1) {
          setCurrentStep(currentStep + 1)

          // Update mission progress
          await updateMissionProgress(missionId, {
            status: "in-progress",
            completedSteps: currentStep + 1,
            progress: (currentStep + 1) / mission.steps.length,
          })
        } else {
          // Mission completed
          Alert.alert("Mission Complete!", "You have successfully completed all steps. Submit your mission?", [
            {
              text: "Cancel",
              style: "cancel",
            },
            {
              text: "Submit",
              onPress: () => handleSubmitMission(),
            },
          ])
        }
      } catch (error) {
        console.error("Error capturing image:", error)
        Alert.alert("Capture Failed", "Could not process the image. Please try again.")
      } finally {
        setIsProcessing(false)
      }
    }
  }

  const processImage = async (imageUri) => {
    try {
      // Detect markers and environmental features
      const markerResult = await MarkerDetector.detectMarkers(imageUri)
      const featureResult = await MarkerDetector.detectEnvironmentalFeatures(imageUri)

      // Convert results to overlay items
      const markerItems = markersToOverlayItems(markerResult.markers)
      const featureItems = featuresToOverlayItems(featureResult.features)

      // Combine all items
      const allItems = [...markerItems, ...featureItems]
      setOverlayItems(allItems)
    } catch (error) {
      console.error("Error processing image:", error)
      throw error
    }
  }

  const handleSubmitMission = async () => {
    setIsProcessing(true)
    try {
      // In a real app, you would upload the captured images to your server here
      await new Promise((resolve) => setTimeout(resolve, 1500)) // Simulate network request

      await updateMissionProgress(missionId, {
        status: "completed",
        completedSteps: mission.steps.length,
        progress: 1,
        proofImages: capturedImages,
      })

      // Navigate to completion screen
      navigation.navigate("MissionCompletion", { missionId })
    } catch (error) {
      console.error("Error submitting mission:", error)
      Alert.alert("Submission Failed", "Please try again later.")
    } finally {
      setIsProcessing(false)
    }
  }

  const toggleInstructions = () => {
    if (showInstructions) {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        setShowInstructions(false)
      })
    } else {
      setShowInstructions(true)
      fadeAnim.setValue(1)
    }
  }

  if (hasPermission === null) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text>Requesting camera permission...</Text>
      </View>
    )
  }

  if (hasPermission === false) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text>No access to camera</Text>
      </View>
    )
  }

  if (!mission) {
    return (
      <SafeAreaView className="flex-1 bg-gray-950">
        <View className="flex-row items-center h-16 px-4">
          <TouchableOpacity onPress={() => navigation.goBack()} className="flex-row items-center">
            <ArrowLeft size={20} color="white" />
            <Text className="text-white ml-2">Back</Text>
          </TouchableOpacity>
        </View>
        <View className="flex-1 items-center justify-center">
          <Text className="text-white">Loading mission...</Text>
        </View>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-950">
      <View className="flex-row items-center justify-between h-16 px-4">
        <TouchableOpacity onPress={() => navigation.goBack()} className="flex-row items-center">
          <ArrowLeft size={20} color="white" />
          <Text className="text-white ml-2">Back</Text>
        </TouchableOpacity>

        <Text className="text-white font-bold">{mission.title}</Text>

        <TouchableOpacity onPress={toggleInstructions}>
          <Info size={20} color="white" />
        </TouchableOpacity>
      </View>

      <View className="flex-1">
        <Camera ref={cameraRef} style={StyleSheet.absoluteFillObject} type={Camera.Constants.Type.back}>
          {/* AR Overlay */}
          <AROverlay items={overlayItems} showLabels={!isProcessing} />

          {/* Instructions overlay */}
          {showInstructions && (
            <Animated.View
              style={[
                StyleSheet.absoluteFillObject,
                {
                  backgroundColor: "rgba(0,0,0,0.7)",
                  justifyContent: "center",
                  alignItems: "center",
                  opacity: fadeAnim,
                },
              ]}
            >
              <Card className="w-4/5 p-4">
                <Text className="text-lg font-bold mb-2">
                  Step {currentStep + 1}: {mission.steps[currentStep]}
                </Text>
                <Text className="text-gray-600 mb-4">{getStepInstructions(mission.category.name, currentStep)}</Text>
                <Button text="Got it" className="bg-emerald-500" onPress={() => toggleInstructions()} />
              </Card>
            </Animated.View>
          )}

          {/* Processing indicator */}
          {isProcessing && (
            <View
              style={[
                StyleSheet.absoluteFillObject,
                { backgroundColor: "rgba(0,0,0,0.3)", justifyContent: "center", alignItems: "center" },
              ]}
            >
              <View className="bg-black/70 p-4 rounded-lg">
                <Text className="text-white text-center mb-2">Processing...</Text>
                <ActivityIndicator size="large" color="#10b981" />
              </View>
            </View>
          )}
        </Camera>

        {/* Bottom controls */}
        <View className="absolute bottom-0 left-0 right-0 bg-black/70 p-4">
          <View className="mb-4">
            <View className="flex-row items-center justify-between mb-2">
              <Text className="text-white font-medium">
                Step {currentStep + 1}/{mission.steps.length}
              </Text>
              <Text className="text-white">{mission.steps[currentStep]}</Text>
            </View>
            <ProgressBar
              progress={currentStep / (mission.steps.length - 1)}
              color="#10b981"
              backgroundColor="#374151"
            />
          </View>

          <View className="flex-row justify-between">
            <Button
              variant="outline"
              className="border-gray-700 w-12 h-12 rounded-full p-0 items-center justify-center"
              icon={<X size={24} color="white" />}
              onPress={() => navigation.goBack()}
            />

            <Button
              className="bg-emerald-500 w-16 h-16 rounded-full p-0 items-center justify-center"
              icon={<CameraIcon size={28} color="white" />}
              onPress={captureImage}
              disabled={isProcessing}
            />

            <Button
              variant="outline"
              className="border-gray-700 w-12 h-12 rounded-full p-0 items-center justify-center"
              icon={<Check size={24} color="white" />}
              onPress={handleSubmitMission}
              disabled={capturedImages.length === 0 || isProcessing}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  )
}

// Helper function to get step-specific instructions
const getStepInstructions = (category, step) => {
  const instructions = {
    Environmental: [
      "Look for trash or pollution in the area. Position it in the center of your camera view.",
      "Make sure the area is clean and take a photo of your collected waste.",
      "Find a proper disposal bin and take a photo as you dispose of the waste.",
      "Take a final photo of the cleaned area to show the improvement.",
    ],
    "Traffic Safety": [
      "Find the traffic sign or signal mentioned in the mission.",
      "Position yourself safely to capture the traffic situation.",
      "Take a photo that clearly shows the traffic rule in action.",
      "Take a final photo from a different angle to complete documentation.",
    ],
    Infrastructure: [
      "Locate the infrastructure issue (pothole, broken facility, etc.).",
      "Take a close-up photo that clearly shows the problem.",
      "Take a wider shot that shows the surrounding area for context.",
      "If possible, take a measurement or reference object for scale.",
    ],
  }

  return instructions[category]?.[step] || "Take a clear photo of the subject."
}

// Add missing ActivityIndicator import
import { ActivityIndicator } from "react-native"

export default ARMissionScreen
