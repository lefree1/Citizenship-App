"use client"

import { useState, useEffect } from "react"
import { View, Text, ScrollView, TouchableOpacity, RefreshControl } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useNavigation } from "@react-navigation/native"
import { Star, MapPin, Award, Trophy, ChevronRight } from "lucide-react-native"
import { useMissions } from "../../contexts/MissionsContext"
import { useLocation } from "../../contexts/LocationContext"
import { useAuth } from "../../contexts/AuthContext"
import { Card } from "../../components/ui/Card"
import { Badge } from "../../components/ui/Badge"
import { Avatar } from "../../components/ui/Avatar"
import { Button } from "../../components/ui/Button"
import { Tabs } from "../../components/ui/Tabs"
import { ProgressBar } from "../../components/ui/ProgressBar"
import { formatDistance } from "../../utils/formatters"

const HomeScreen = () => {
  const navigation = useNavigation()
  const { user } = useAuth()
  const { missions, fetchMissions, isLoading } = useMissions()
  const { location } = useLocation()
  const [activeTab, setActiveTab] = useState("nearby")
  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    fetchMissions()
  }, [location])

  const onRefresh = async () => {
    setRefreshing(true)
    await fetchMissions()
    setRefreshing(false)
  }

  const nearbyMissions = missions
    .filter((mission) => mission.status === "active")
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 5)

  const activeMissions = missions.filter(
    (mission) => mission.userProgress && mission.userProgress.status === "in-progress",
  )

  const availableRewards = [
    {
      id: "1",
      title: "Free Data Bundle",
      description: "Sponsored by 1XBet",
      points: 500,
      icon: "award",
      color: "orange",
    },
    {
      id: "2",
      title: "Event Ticket",
      description: "Cultural festival entry",
      points: 750,
      icon: "trophy",
      color: "green",
    },
  ]

  const leaderboard = [
    {
      id: "1",
      name: "Sarah K.",
      avatar: null,
      title: "Environmental Guardian",
      points: 2450,
      position: 1,
    },
    {
      id: "2",
      name: "Michael T.",
      avatar: null,
      title: "Traffic Safety Advocate",
      points: 2120,
      position: 2,
    },
    {
      id: "3",
      name: "David L.",
      avatar: null,
      title: "Community Hero",
      points: 1890,
      position: 3,
    },
    {
      id: "8",
      name: "You",
      avatar: user?.photoURL,
      title: "Rising Star",
      points: 1250,
      position: 8,
      isCurrentUser: true,
    },
  ]

  const renderIcon = (iconName, color) => {
    const iconProps = { size: 20, color: color }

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
      <ScrollView className="flex-1" refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
        <View className="px-4 py-6">
          {/* Header */}
          <View className="mb-6">
            <Text className="text-2xl font-bold mb-2">Welcome, {user?.displayName?.split(" ")[0] || "Citizen"}!</Text>
            <View className="flex-row items-center gap-2 mb-4">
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

            <Card className="bg-gradient-to-r from-emerald-500 to-teal-500 mb-6">
              <View className="p-4">
                <View className="flex-row items-center justify-between">
                  <View>
                    <Text className="font-bold text-white">Daily Challenge</Text>
                    <Text className="text-sm text-white opacity-90">Report 3 illegal dumping sites</Text>
                  </View>
                  <Button
                    text="Start"
                    variant="secondary"
                    size="sm"
                    className="text-emerald-700"
                    onPress={() => navigation.navigate("Map")}
                  />
                </View>
              </View>
            </Card>
          </View>

          {/* Tabs */}
          <Tabs
            tabs={[
              { key: "nearby", title: "Nearby" },
              { key: "missions", title: "Missions" },
              { key: "rewards", title: "Rewards" },
            ]}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            className="mb-6"
          />

          {/* Tab Content */}
          {activeTab === "nearby" && (
            <View className="space-y-4">
              <View className="flex-row items-center justify-between mb-2">
                <Text className="font-semibold">Nearby Challenges</Text>
                <Button text="View All" variant="ghost" size="sm" onPress={() => navigation.navigate("Map")} />
              </View>

              {nearbyMissions.map((mission) => (
                <TouchableOpacity
                  key={mission.id}
                  onPress={() => navigation.navigate("MissionDetail", { missionId: mission.id })}
                >
                  <Card className="mb-3">
                    <View className="p-4">
                      <View className="flex-row items-start gap-3">
                        <View
                          className={`flex items-center justify-center w-10 h-10 rounded-full bg-${mission.category.color}-100 dark:bg-${mission.category.color}-900 text-${mission.category.color}-600 dark:text-${mission.category.color}-300`}
                        >
                          {mission.category.icon === "map-pin" ? (
                            <MapPin
                              size={20}
                              color={`#${mission.category.color === "blue" ? "3b82f6" : mission.category.color === "purple" ? "9333ea" : "f59e0b"}`}
                            />
                          ) : (
                            <MapPin size={20} color="#3b82f6" />
                          )}
                        </View>
                        <View className="flex-1">
                          <View className="flex-row items-center justify-between">
                            <Text className="font-medium">{mission.title}</Text>
                            <ChevronRight size={20} color="#9ca3af" />
                          </View>
                          <Text className="text-sm text-gray-600 dark:text-gray-400">
                            {formatDistance(mission.distance)} • {mission.xp} XP
                          </Text>
                        </View>
                      </View>
                    </View>
                  </Card>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {activeTab === "missions" && (
            <View className="space-y-4">
              <View className="flex-row items-center justify-between mb-2">
                <Text className="font-semibold">Active Missions</Text>
                <Button text="Filter" variant="ghost" size="sm" />
              </View>

              {activeMissions.map((mission) => (
                <Card key={mission.id} className={`mb-3 border-l-4 border-l-${mission.category.color}-500`}>
                  <View className="p-4">
                    <View className="flex-row items-start gap-3">
                      <View className="flex-1">
                        <Text className="font-medium">{mission.title}</Text>
                        <Text className="text-sm text-gray-600 dark:text-gray-400 mb-2">{mission.description}</Text>
                        <ProgressBar
                          progress={mission.userProgress.progress}
                          color={
                            mission.category.color === "blue"
                              ? "#3b82f6"
                              : mission.category.color === "emerald"
                                ? "#10b981"
                                : "#f59e0b"
                          }
                        />
                        <Text className="text-xs text-right mt-1 text-gray-500">
                          {mission.userProgress.completedSteps}/{mission.steps.length} completed
                        </Text>
                      </View>
                    </View>
                  </View>
                </Card>
              ))}

              {activeMissions.length === 0 && (
                <View className="items-center justify-center py-8">
                  <Text className="text-gray-500 mb-4">No active missions</Text>
                  <Button text="Find Missions" onPress={() => setActiveTab("nearby")} />
                </View>
              )}
            </View>
          )}

          {activeTab === "rewards" && (
            <View className="space-y-4">
              <View className="flex-row items-center justify-between mb-2">
                <Text className="font-semibold">Available Rewards</Text>
                <Button
                  text="My Rewards"
                  variant="ghost"
                  size="sm"
                  onPress={() => navigation.navigate("ProfileMain", { initialTab: "rewards" })}
                />
              </View>

              {availableRewards.map((reward) => (
                <TouchableOpacity
                  key={reward.id}
                  onPress={() => navigation.navigate("RewardDetail", { rewardId: reward.id })}
                >
                  <Card className="mb-3">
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
                            <Badge text={`${reward.points} points`} className={`bg-${reward.color}-500`} />
                          </View>
                          <Text className="text-sm text-gray-600 dark:text-gray-400">{reward.description}</Text>
                        </View>
                      </View>
                    </View>
                  </Card>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Leaderboard */}
          <View className="mb-6 mt-6">
            <View className="flex-row items-center justify-between mb-4">
              <Text className="font-semibold">Leaderboard</Text>
              <Button text="See All" variant="ghost" size="sm" />
            </View>

            <Card>
              <View className="p-4">
                <View className="space-y-4">
                  {leaderboard.map((user) => (
                    <View
                      key={user.id}
                      className={`flex-row items-center gap-3 ${user.isCurrentUser ? "bg-emerald-50 dark:bg-emerald-900/30 p-2 rounded-md" : ""}`}
                    >
                      <View
                        className={`flex items-center justify-center w-8 h-8 rounded-full ${
                          user.position === 1
                            ? "bg-amber-100 text-amber-800"
                            : user.isCurrentUser
                              ? "bg-emerald-100 dark:bg-emerald-800 text-emerald-800 dark:text-emerald-200"
                              : "bg-gray-100 text-gray-800"
                        } font-bold`}
                      >
                        <Text className="font-bold">{user.position}</Text>
                      </View>
                      <Avatar
                        source={user.avatar ? { uri: user.avatar } : require("../../../assets/avatar-placeholder.png")}
                        className={user.position === 1 || user.isCurrentUser ? "border-2 border-amber-500" : ""}
                      />
                      <View className="flex-1">
                        <Text className="font-medium">{user.name}</Text>
                        <Text className="text-xs text-gray-500">{user.title}</Text>
                      </View>
                      <View className="flex-row items-center gap-1">
                        <Star size={16} color="#eab308" />
                        <Text className="font-medium">{user.points}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              </View>
            </Card>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default HomeScreen
