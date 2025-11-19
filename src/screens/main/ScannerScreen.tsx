"use client"

import { useState, useEffect, useRef } from "react"
import { View, Text, TouchableOpacity, StyleSheet, Animated } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Camera } from "expo-camera"
import { BarCodeScanner } from "expo-barcode-scanner"
import { useNavigation } from "@react-navigation/native"
import { ArrowLeft, QrCode, RefreshCw, Camera as CameraIcon, Layers, Zap, ZapOff } from "lucide-react-native"
import { Button } from "../../components/ui/Button"
import Toast from "react-native-toast-message"
import * as Haptics from "expo-haptics"
import MarkerDetector from "../../utils/opencv/MarkerDetector"
import { markersToOverlayItems, featuresToOverlayItems, type AROverlayItem } from "../../utils/opencv/ARUtils"
import AROverlay from "../../components/ar/AROverlay"
import ARMarkerInfo from "../../components/ar/ARMarkerInfo"
import ARFeatureInfo from "../../components/ar/ARFeatureInfo"

const ScannerScreen = () => {
  const navigation = useNavigation()
  const [hasPermission, setHasPermission] = useState(null)
  const [scanning, setScanning] = useState(true)
  const [detected, setDetected] = useState(false)
  const [scannedData, setScannedData] = useState(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [overlayItems, setOverlayItems] = useState<AROverlayItem[]>([])
  const [selectedItem, setSelectedItem] = useState<AROverlayItem | null>(null)
  const [advancedMode, setAdvancedMode] = useState(false)
  const [flashEnabled, setFlashEnabled] = useState(false)
  const scanLineAnim = useRef(new Animated.Value(0)).current
  const cameraRef = useRef(null)
  const processingTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Initialize OpenCV
  useEffect(() => {
    const initOpenCV = async () => {
      try {
        const initialized = await MarkerDetector.initialize()
        if (initialized) {
          console.log("OpenCV initialized successfully")
        } else {
          console.warn("OpenCV initialization failed")
        }
      } catch (error) {
        console.error("Error initializing OpenCV:", error)
      }
    }

    initOpenCV()

    return () => {
      if (processingTimeoutRef.current) {
        clearTimeout(processingTimeoutRef.current)
      }
    }
  }, [])

  useEffect(() => {
    ;(async () => {
      const { status } = await Camera.requestCameraPermissionsAsync()
      setHasPermission(status === "granted")
    })()
  }, [])

  useEffect(() => {
    if (scanning) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(scanLineAnim, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
          }),
          Animated.timing(scanLineAnim, {
            toValue: 0,
            duration: 2000,
            useNativeDriver: true,
          }),
        ]),
      ).start()
    } else {
      scanLineAnim.stopAnimation()
    }

    return () => {
      scanLineAnim.stopAnimation()
    }
  }, [scanning])

  const handleBarCodeScanned = ({ type, data }) => {
    if (scanning && !isProcessing) {
      try {
        const parsedData = JSON.parse(data)
        setScannedData(parsedData)
        setScanning(false)
        setDetected(true)
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)

        Toast.show({
          type: "success",
          text1: "AR Code Detected!",
          text2: `${parsedData.title} mission found`,
        })
      } catch (error) {
        Toast.show({
          type: "error",
          text1: "Invalid QR Code",
          text2: "This is not a valid Citizenship App code",
        })
      }
    }
  }

  const handleScanAgain = () => {
    setScanning(true)
    setDetected(false)
    setScannedData(null)
    setOverlayItems([])
    setSelectedItem(null)
  }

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
      } catch (error) {
        console.error("Error capturing image:", error)
        Toast.show({
          type: "error",
          text1: "Capture failed",
          text2: "Could not process the image",
        })
      } finally {
        setIsProcessing(false)
      }
    }
  }

  const processImage = async (imageUri: string) => {
    try {
      // Detect markers
      const markerResult = await MarkerDetector.detectMarkers(imageUri)

      // If in advanced mode, also detect environmental features
      let featureResult = { features: [], success: true }
      if (advancedMode) {
        featureResult = await MarkerDetector.detectEnvironmentalFeatures(imageUri)
      }

      // Convert results to overlay items
      const markerItems = markersToOverlayItems(markerResult.markers)
      const featureItems = advancedMode ? featuresToOverlayItems(featureResult.features) : []

      // Combine all items
      const allItems = [...markerItems, ...featureItems]

      if (allItems.length > 0) {
        setOverlayItems(allItems)
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)

        Toast.show({
          type: "success",
          text1: "Detection successful",
          text2: `Found ${markerItems.length} markers and ${featureItems.length} features`,
        })
      } else {
        Toast.show({
          type: "info",
          text1: "No markers detected",
          text2: "Try scanning a different area",
        })
      }
    } catch (error) {
      console.error("Error processing image:", error)
      Toast.show({
        type: "error",
        text1: "Processing failed",
        text2: "Could not analyze the image",
      })
    }
  }

  const handleItemPress = (item: AROverlayItem) => {
    setSelectedItem(item)
  }

  const handleCloseInfo = () => {
    setSelectedItem(null)
  }

  const handleViewMission = (missionId: string) => {
    navigation.navigate("MissionDetail", { missionId })
  }

  const toggleAdvancedMode = () => {
    setAdvancedMode(!advancedMode)
    setOverlayItems([])
    setSelectedItem(null)

    Toast.show({
      type: "info",
      text1: `Advanced mode ${!advancedMode ? "enabled" : "disabled"}`,
      text2: !advancedMode ? "Now detecting environmental features" : "Standard marker detection active",
    })
  }

  const toggleFlash = () => {
    setFlashEnabled(!flashEnabled)
  }

  // Continuous scanning in advanced mode
  useEffect(() => {
    if (advancedMode && scanning && !isProcessing) {
      const interval = setInterval(async () => {
        if (cameraRef.current && !isProcessing) {
          captureImage()
        }
      }, 3000) // Process every 3 seconds

      return () => clearInterval(interval)
    }
  }, [advancedMode, scanning, isProcessing])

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

  return (
    <SafeAreaView className="flex-1 bg-gray-950">
      <View className="flex-row items-center justify-between h-16 px-4">
        <TouchableOpacity onPress={() => navigation.goBack()} className="flex-row items-center">
          <ArrowLeft size={20} color="white" />
          <Text className="text-white ml-2">Back</Text>
        </TouchableOpacity>

        <Text className="text-white font-bold">{advancedMode ? "Advanced AR Scanner" : "AR Scanner"}</Text>

        <TouchableOpacity onPress={toggleAdvancedMode}>
          <Layers size={20} color="white" />
        </TouchableOpacity>
      </View>

      <View className="flex-1 items-center justify-center px-4 py-6">
        <View className="items-center mb-6">
          <Text className="text-2xl font-bold text-white mb-2">
            {advancedMode ? "Environmental Scanner" : "AR Scanner"}
          </Text>
          <Text className="text-gray-400 text-center">
            {advancedMode
              ? "Detecting environmental features and AR markers"
              : "Point your camera at an AR code to discover missions"}
          </Text>
        </View>

        <View className="relative w-full max-w-md aspect-square rounded-lg overflow-hidden mb-6">
          {scanning ? (
            <Camera
              ref={cameraRef}
              style={StyleSheet.absoluteFill}
              type={Camera.Constants.Type.back}
              flashMode={flashEnabled ? Camera.Constants.FlashMode.torch : Camera.Constants.FlashMode.off}
              barCodeScannerSettings={{
                barCodeTypes: [BarCodeScanner.Constants.BarCodeType.qr],
              }}
              onBarCodeScanned={advancedMode ? undefined : handleBarCodeScanned}
            >
              <View className="flex-1 items-center justify-center">
                <View className="w-64 h-64 border-2 border-emerald-500 relative">
                  <View className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-emerald-500" />
                  <View className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-emerald-500" />
                  <View className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-emerald-500" />
                  <View className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-emerald-500" />

                  <Animated.View
                    style={[
                      {
                        width: "100%",
                        height: 2,
                        backgroundColor: "#10b981",
                        opacity: 0.5,
                        position: "absolute",
                        transform: [
                          {
                            translateY: scanLineAnim.interpolate({
                              inputRange: [0, 1],
                              outputRange: [-50, 50],
                            }),
                          },
                        ],
                      },
                    ]}
                  />
                </View>
              </View>

              {/* AR Overlay */}
              <AROverlay items={overlayItems} onItemPress={handleItemPress} showLabels={!isProcessing} />

              {/* Selected item info */}
              {selectedItem && selectedItem.type === "marker" && (
                <ARMarkerInfo item={selectedItem} onClose={handleCloseInfo} onViewMission={handleViewMission} />
              )}

              {selectedItem && selectedItem.type === "feature" && (
                <ARFeatureInfo item={selectedItem} onClose={handleCloseInfo} onCapture={captureImage} />
              )}

              {/* Processing indicator */}
              {isProcessing && (
                <View
                  style={[
                    StyleSheet.absoluteFill,
                    { backgroundColor: "rgba(0,0,0,0.3)", justifyContent: "center", alignItems: "center" },
                  ]}
                >
                  <View className="bg-black/70 p-4 rounded-lg">
                    <Text className="text-white text-center mb-2">Processing image...</Text>
                    <ActivityIndicator size="large" color="#10b981" />
                  </View>
                </View>
              )}
            </Camera>
          ) : (
            <View className="flex-1 bg-black items-center justify-center">
              <View className="items-center">
                <View className="w-20 h-20 bg-emerald-500 rounded-full items-center justify-center mb-4">
                  <QrCode size={40} color="white" />
                </View>
                <Text className="text-white font-bold text-xl mb-2">AR Code Detected!</Text>
                <Text className="text-gray-400 mb-4">{scannedData?.title} mission found</Text>
                <Button
                  text="View Mission"
                  className="bg-emerald-500"
                  onPress={() => navigation.navigate("MissionDetail", { missionId: scannedData?.id })}
                />
              </View>
            </View>
          )}
        </View>

        {scanning ? (
          <View className="items-center">
            <Text className="text-gray-400 mb-2">
              {advancedMode ? "Scanning for environmental features and AR markers..." : "Scanning for AR codes..."}
            </Text>
            <Text className="text-sm text-gray-400 mb-4">Make sure the target is clearly visible</Text>

            <View className="flex-row space-x-4">
              <Button
                text="Capture"
                className="bg-emerald-500"
                icon={<CameraIcon size={16} color="white" />}
                onPress={captureImage}
                disabled={isProcessing}
              />

              <Button
                variant="outline"
                className="border-gray-700"
                icon={flashEnabled ? <ZapOff size={16} color="white" /> : <Zap size={16} color="white" />}
                onPress={toggleFlash}
              />
            </View>
          </View>
        ) : (
          <Button
            text="Scan Again"
            variant="outline"
            className="text-white border-gray-700"
            icon={<RefreshCw size={16} color="white" />}
            onPress={handleScanAgain}
          />
        )}
      </View>
    </SafeAreaView>
  )
}

// Add missing ActivityIndicator import
import { ActivityIndicator } from "react-native"

export default ScannerScreen
