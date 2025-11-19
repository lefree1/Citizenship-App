"use client"

import { useState } from "react"
import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useNavigation, useRoute } from "@react-navigation/native"
import { Edit, MapPin, Share2, Settings, Star, Trophy, Award, CheckCircle, Calendar, Clock } from "lucide-react-native"
import { useAuth } from "../../contexts/AuthContext"
import { Card } from "../../components/ui/Card"
import { Badge } from "../../components/ui/Badge"
import { Button } from "../../components/ui/Button"
import { Tabs } from "../../components/ui/Tabs"
import { ProgressBar } from "../../components/ui/ProgressBar"

const ProfileScreen = () => {
  const navigation = useNavigation()
  const route = useRoute()
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState(route.params?.initialTab || "badges")

  const badges = [
    {
      id: "1",
      name: "Environmental Guardian",
      icon: "award",
      color: "emerald",
      unlocked: true,
    },
    {
      id: "2",
      name: "Traffic Safety Advocate",
      icon: "award",
      color: "blue",
      unlocked: true,
    },
    {
      id: "3",
      name: "Community Hero",
      icon: "award",
      color: "purple",
      unlocked: true,
    },
    {
      id: "4",
      name: "Cultural Ambassador",
      icon: "award",
      color: "amber",
      unlocked: true,
    },
    {
      id: "5",
      name: "Locked Badge",
      icon: "award",
      color: "gray",
      unlocked: false,
    },
    {
      id: "6",
      name: "Locked Badge",
      icon: "award",
      color: "gray",
      unlocked: false,
    },
  ]

  const completedMissions = [
    {
      id: "1",
      title: "Clean Mokolo Market",
      date: "May 12, 2025",
      duration: "45 min",
      xp: 50,
      status: "completed",
    },
    {
      id: "2",
      title: "Traffic Rules Quiz",
      date: "May 10, 2025",
      duration: "15 min",
      xp: 30,
      status: "completed",
    },
  ]

  const activeMissions = [
    {
      id: "3",
      title: "Report Pothole",
      date: "Started May 15, 2025",
      progress: 0.5,
      status: "in-progress",
    },
  ]

  const rewards = [
    {
      id: "1",
      title: "Free Data Bundle",
      description: "500MB data bundle from 1XBet",
      date: "Claimed on May 5, 2025",
      status: "claimed",
      icon: "award",
      color: "orange",
    },
    {
      id: "2",
      title: "Event Ticket",
      description: "Cultural festival entry ticket",
      status: "available",
      icon: "trophy",
      color: "green",
    },
  ]

  const renderIcon = (iconName, color, size = 20) => {
    const iconProps = { size, color }

    switch (iconName) {
      case "award":
        return <Award {...iconProps} />
      case "trophy":
        return <Trophy {...iconProps} />
      default:
        return <Award {...iconProps} />
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-emerald-50 dark:bg-emerald-950">
      <View className="flex-row items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-gray-800">
        <View className="w-10" />
        <Text className="font-bold text-lg">Profile</Text>
        <TouchableOpacity onPress={() => navigation.navigate("Settings")}>
          <Settings size={20} color="black" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1">
        <View className="px-4 py-6">
          <View className="items-center mb-8">
            <View className="relative mb-4">
              <View className="w-24 h-24 rounded-full overflow-hidden border-4 border-white dark:border-gray-800">
                <Image
                  source={user?.photoURL ? { uri: user.photoURL } : require("../../../assets/avatar-placeholder.png")}
                  style={{ width: "100%", height: "100%" }}
                  resizeMode="cover"
                />
              </View>
              <TouchableOpacity className="absolute bottom-0 right-0 rounded-full bg-white dark:bg-gray-800 h-8 w-8 items-center justify-center border border-gray-200 dark:border-gray-700">
                <Edit size={16} color="#6b7280" />
              </TouchableOpacity>
            </View>

            <Text className="text-2xl font-bold mb-1">{user?.displayName || "John Doe"}</Text>
            <View className="flex-row items-center gap-2 mb-2">
              <Badge
                text="Level 12"
                variant="outline"
                className="bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200 border-amber-200 dark:border-amber-800"
              />
              <View className="flex-row items-center gap-1">
                <Star size={16} color="#eab308" />
                <Text className="text-sm text-gray-600 dark:text-gray-400">1,250 XP</Text>
              </View>
            </View>

            <View className="flex-row items-center gap-2 mb-4">
              <MapPin size={16} color="#6b7280" />
              <Text className="text-sm text-gray-600 dark:text-gray-400">Yaoundé, Cameroon</Text>
            </View>

            <View className="flex-row gap-2">
              <Button text="Edit Profile" variant="outline" size="sm" icon={<Edit size={16} color="#6b7280" />} />
              <Button text="Share" variant="outline" size="sm" icon={<Share2 size={16} color="#6b7280" />} />
            </View>
          </View>

          <Card className="mb-6">
            <View className="p-4">
              <Text className="font-semibold mb-3">Progress to Level 13</Text>
              <ProgressBar progress={0.65} color="#10b981" />
              <View className="flex-row justify-between mt-1">
                <Text className="text-xs text-gray-600 dark:text-gray-400">1,250 XP</Text>
                <Text className="text-xs text-gray-600 dark:text-gray-400">750 XP needed</Text>
              </View>
            </View>
          </Card>

          <View className="flex-row gap-4 mb-6">
            <Card className="flex-1">
              <View className="p-4 items-center">
                <Trophy size={24} color="#10b981" className="mb-2" />
                <Text className="text-2xl font-bold">24</Text>
                <Text className="text-xs text-gray-600 dark:text-gray-400">Missions</Text>
              </View>
            </Card>

            <Card className="flex-1">
              <View className="p-4 items-center">
                <Award size={24} color="#f59e0b" className="mb-2" />
                <Text className="text-2xl font-bold">12</Text>
                <Text className="text-xs text-gray-600 dark:text-gray-400">Badges</Text>
              </View>
            </Card>

            <Card className="flex-1">
              <View className="p-4 items-center">
                <CheckCircle size={24} color="#3b82f6" className="mb-2" />
                <Text className="text-2xl font-bold">8</Text>
                <Text className="text-xs text-gray-600 dark:text-gray-400">Rewards</Text>
              </View>
            </Card>
          </View>

          <Tabs
            tabs={[
              { key: "badges", title: "Badges" },
              { key: "missions", title: "Missions" },
              { key: "rewards", title: "Rewards" },
            ]}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            className="mb-6"
          />

          {activeTab === "badges" && (
            <View className="flex-row flex-wrap gap-4">
              {badges.map((badge) => (
                <TouchableOpacity
                  key={badge.id}
                  className="w-[30%]"
                  onPress={() => badge.unlocked && navigation.navigate("BadgeDetail", { badgeId: badge.id })}
                >
                  <View className="items-center">
                    <View
                      className={`w-16 h-16 rounded-full bg-${badge.color}-100 dark:bg-${badge.color}-900 items-center justify-center mb-2 ${!badge.unlocked ? "opacity-50" : ""}`}
                    >
                      {renderIcon(
                        badge.icon,
                        badge.color === "gray"
                          ? "#9ca3af"
                          : badge.color === "emerald"
                            ? "#10b981"
                            : badge.color === "blue"
                              ? "#3b82f6"
                              : badge.color === "purple"
                                ? "#9333ea"
                                : "#f59e0b",
                        32,
                      )}
                    </View>
                    <Text className={`text-xs font-medium text-center ${!badge.unlocked ? "text-gray-500" : ""}`}>
                      {badge.name}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {activeTab === "missions" && (
            <View className="space-y-4">
              {completedMissions.map((mission) => (
                <TouchableOpacity
                  key={mission.id}
                  onPress={() => navigation.navigate("MissionDetail", { missionId: mission.id })}
                >
                  <Card className="hover:shadow-md">
                    <View className="p-4">
                      <View className="flex-row items-start gap-3">
                        <View className="flex items-center justify-center w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-300">
                          <CheckCircle size={20} color="#10b981" />
                        </View>
                        <View className="flex-1">
                          <View className="flex-row items-center justify-between">
                            <Text className="font-medium">{mission.title}</Text>
                            <Badge text="Completed" className="bg-emerald-500" />
                          </View>
                          <View className="flex-row items-center gap-2 mt-1">
                            <Calendar size={12} color="#6b7280" />
                            <Text className="text-xs text-gray-500">{mission.date}</Text>
                            <Clock size={12} color="#6b7280" />
                            <Text className="text-xs text-gray-500">{mission.duration}</Text>
                          </View>
                          <View className="flex-row items-center gap-1 mt-2">
                            <Star size={16} color="#eab308" />
                            <Text className="text-sm font-medium">{mission.xp} XP earned</Text>
                          </View>
                        </View>
                      </View>
                    </View>
                  </Card>
                </TouchableOpacity>
              ))}

              {activeMissions.map((mission) => (
                <TouchableOpacity
                  key={mission.id}
                  onPress={() => navigation.navigate("MissionDetail", { missionId: mission.id })}
                >
                  <Card className="hover:shadow-md">
                    <View className="p-4">
                      <View className="flex-row items-start gap-3">
                        <View className="flex items-center justify-center w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900 text-amber-600 dark:text-amber-300">
                          <Clock size={20} color="#f59e0b" />
                        </View>
                        <View className="flex-1">
                          <View className="flex-row items-center justify-between">
                            <Text className="font-medium">{mission.title}</Text>
                            <Badge text="In Progress" className="bg-amber-500" />
                          </View>
                          <View className="flex-row items-center gap-2 mt-1">
                            <Calendar size={12} color="#6b7280" />
                            <Text className="text-xs text-gray-500">{mission.date}</Text>
                          </View>
                          <ProgressBar progress={mission.progress} color="#f59e0b" className="mt-2" />
                        </View>
                      </View>
                    </View>
                  </Card>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {activeTab === "rewards" && (
            <View className="space-y-4">
              {rewards.map((reward) => (
                <TouchableOpacity
                  key={reward.id}
                  onPress={() => navigation.navigate("RewardDetail", { rewardId: reward.id })}
                >
                  <Card className="hover:shadow-md">
                    <View className="p-4">
                      <View className="flex-row items-start gap-3">
                        <View
                          className={`flex items-center justify-center w-10 h-10 rounded-full bg-${reward.color}-100 dark:bg-${reward.color}-900 text-${reward.color}-600 dark:text-${reward.color}-300`}
                        >
                          {renderIcon(reward.icon, reward.color === "orange" ? "#f97316" : "#10b981")}
                        </View>
                        <View className="flex-1">
                          <View className="flex-row items-center justify-between">
                            <Text className="font-medium">{reward.title}</Text>
                            <Badge
                              text={reward.status === "claimed" ? "Claimed" : "Available"}
                              className={`bg-${reward.status === "claimed" ? "emerald" : "blue"}-500`}
                            />
                          </View>
                          <Text className="text-sm text-gray-600 dark:text-gray-400">{reward.description}</Text>
                          {reward.date && (
                            <View className="flex-row items-center gap-2 mt-1">
                              <Calendar size={12} color="#6b7280" />
                              <Text className="text-xs text-gray-500">{reward.date}</Text>
                            </View>
                          )}
                          {reward.status === "available" && (
                            <Button text="Claim Reward" size="sm" className="mt-2 bg-emerald-500" />
                          )}
                        </View>
                      </View>
                    </View>
                  </Card>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default ProfileScreen
