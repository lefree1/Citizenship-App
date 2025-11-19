/**
 * ARFeatureInfo.tsx
 *
 * A component that displays information about a detected environmental feature
 */

import type React from "react"
import { View, Text, StyleSheet, TouchableOpacity } from "react-native"
import type { AROverlayItem } from "../../utils/opencv/ARUtils"
import { Button } from "../ui/Button"
import { Card } from "../ui/Card"
import { Badge } from "../ui/Badge"
import { Camera, Upload } from "lucide-react-native"

interface ARFeatureInfoProps {
  item: AROverlayItem
  onClose: () => void
  onCapture: () => void
}

const ARFeatureInfo: React.FC<ARFeatureInfoProps> = ({ item, onClose, onCapture }) => {
  const feature = item.content.data

  if (!feature) {
    return null
  }

  return (
    <View style={styles.container}>
      <Card className="w-full">
        <View className="p-4">
          <View className="flex-row justify-between items-center mb-2">
            <Text className="text-xl font-bold">{item.content.title}</Text>
            <TouchableOpacity onPress={onClose}>
              <Text className="text-gray-500">Close</Text>
            </TouchableOpacity>
          </View>

          <Text className="text-gray-600 dark:text-gray-400 mb-4">
            {item.content.description || "Environmental feature detected"}
          </Text>

          {feature.severity && (
            <View className="mb-4">
              <Badge
                text={`Severity: ${feature.severity.charAt(0).toUpperCase() + feature.severity.slice(1)}`}
                className={`bg-${
                  feature.severity === "high" ? "red" : feature.severity === "medium" ? "amber" : "blue"
                }-500 self-start`}
              />
            </View>
          )}

          {feature.estimatedVolume && (
            <Text className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              Estimated volume: {feature.estimatedVolume}
            </Text>
          )}

          {feature.estimatedDepth && (
            <Text className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              Estimated depth: {feature.estimatedDepth}
            </Text>
          )}

          {feature.estimatedDiameter && (
            <Text className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Estimated diameter: {feature.estimatedDiameter}
            </Text>
          )}

          <View className="flex-row space-x-2">
            <Button
              text="Capture"
              className="bg-emerald-500 flex-1"
              icon={<Camera size={16} color="white" />}
              onPress={onCapture}
            />
            <Button
              text="Report"
              className="bg-blue-500 flex-1"
              icon={<Upload size={16} color="white" />}
              onPress={onCapture}
            />
          </View>
        </View>
      </Card>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
    alignItems: "center",
    justifyContent: "center",
  },
})

export default ARFeatureInfo
