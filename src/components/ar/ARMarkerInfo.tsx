/**
 * ARMarkerInfo.tsx
 *
 * A component that displays information about a detected AR marker
 */

import type React from "react"
import { View, Text, StyleSheet, TouchableOpacity } from "react-native"
import type { AROverlayItem } from "../../utils/opencv/ARUtils"
import { Button } from "../ui/Button"
import { Card } from "../ui/Card"
import { Badge } from "../ui/Badge"
import { Star, MapPin, Clock } from "lucide-react-native"

interface ARMarkerInfoProps {
  item: AROverlayItem
  onClose: () => void
  onViewMission: (missionId: string) => void
}

const ARMarkerInfo: React.FC<ARMarkerInfoProps> = ({ item, onClose, onViewMission }) => {
  const mission = item.content.data

  if (!mission) {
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

          <Text className="text-gray-600 dark:text-gray-400 mb-4">{item.content.description}</Text>

          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-row items-center">
              <MapPin size={16} color="#6b7280" />
              <Text className="text-sm text-gray-600 dark:text-gray-400 ml-1">{mission.distance || "Nearby"}</Text>
            </View>

            <View className="flex-row items-center">
              <Star size={16} color="#eab308" />
              <Text className="text-sm font-medium ml-1">{mission.xp || "0"} XP</Text>
            </View>
          </View>

          {mission.timeEstimate && (
            <View className="flex-row items-center mb-4">
              <Clock size={16} color="#6b7280" />
              <Text className="text-sm text-gray-600 dark:text-gray-400 ml-1">
                Estimated time: {mission.timeEstimate}
              </Text>
            </View>
          )}

          {mission.type && (
            <View className="mb-4">
              <Badge
                text={mission.type.charAt(0).toUpperCase() + mission.type.slice(1)}
                className={`bg-${item.content.color?.replace("#", "") || "emerald"}-500 self-start`}
              />
            </View>
          )}

          <Button text="View Mission" className="bg-emerald-500 w-full" onPress={() => onViewMission(mission.id)} />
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

export default ARMarkerInfo
