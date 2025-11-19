"use client"

import { useState } from "react"
import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useNavigation } from "@react-navigation/native"
import { Search, Calendar, ThumbsUp, MessageCircle, Share2, MapPin, Users, Star } from "lucide-react-native"
import { Card } from "../../components/ui/Card"
import { Button } from "../../components/ui/Button"
import { Input } from "../../components/ui/Input"
import { Tabs } from "../../components/ui/Tabs"
import { Avatar } from "../../components/ui/Avatar"

const CommunityScreen = () => {
  const navigation = useNavigation()
  const [activeTab, setActiveTab] = useState("feed")

  const posts = [
    {
      id: "1",
      user: {
        name: "Sarah K.",
        avatar: null,
      },
      timeAgo: "2 hours ago",
      content:
        'Just completed the "Clean Mokolo Market" mission! It feels great to make a difference in our community. #CleanCity #CitizenshipApp',
      image: "https://via.placeholder.com/800x400",
      likes: 24,
      comments: 8,
    },
    {
      id: "2",
      user: {
        name: "Michael T.",
        avatar: null,
      },
      timeAgo: "Yesterday",
      content:
        'I earned the "Traffic Safety Advocate" badge today! The AR quiz at Central Avenue was both fun and educational. #RoadSafety #CitizenshipApp',
      badge: {
        name: "Traffic Safety Advocate",
        description: "Complete 5 traffic safety missions",
      },
      likes: 42,
      comments: 12,
    },
  ]

  const events = [
    {
      id: "1",
      title: "Community Cleanup Day",
      date: {
        day: 18,
        month: "May",
      },
      location: "Mokolo Market, Yaoundé",
      participants: 56,
      color: "emerald",
    },
    {
      id: "2",
      title: "Road Safety Workshop",
      date: {
        day: 25,
        month: "May",
      },
      location: "Central Avenue, Yaoundé",
      participants: 32,
      color: "blue",
    },
  ]

  const groups = [
    {
      id: "1",
      name: "Environmental Guardians",
      description: "A group dedicated to environmental cleanup and awareness missions.",
      members: 128,
      color: "emerald",
    },
    {
      id: "2",
      name: "Traffic Safety Advocates",
      description: "Promoting road safety and traffic awareness in our community.",
      members: 96,
      color: "blue",
    },
    {
      id: "3",
      name: "Cultural Ambassadors",
      description: "Celebrating and preserving our cultural heritage through civic engagement.",
      members: 64,
      color: "purple",
    },
  ]

  return (
    <SafeAreaView className="flex-1 bg-emerald-50 dark:bg-emerald-950">
      <View className="flex-row items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-gray-800">
        <View className="w-10" />
        <Text className="font-bold text-lg">Community</Text>
        <View className="w-10" />
      </View>

      <ScrollView className="flex-1">
        <View className="px-4 py-6">
          <View className="relative w-full mb-6">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-500 dark:text-gray-400" />
            <Input placeholder="Search community posts..." className="w-full bg-white dark:bg-gray-900 pl-9" />
          </View>

          <Tabs
            tabs={[
              { key: "feed", title: "Feed" },
              { key: "events", title: "Events" },
              { key: "groups", title: "Groups" },
            ]}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            className="mb-6"
          />

          {activeTab === "feed" && (
            <View className="space-y-6">
              {posts.map((post) => (
                <TouchableOpacity
                  key={post.id}
                  onPress={() => navigation.navigate("CommunityPost", { postId: post.id })}
                >
                  <Card className="overflow-hidden">
                    <View className="p-0">
                      <View className="p-4 border-b border-gray-200 dark:border-gray-800">
                        <View className="flex-row items-center gap-3 mb-3">
                          <Avatar
                            source={
                              post.user.avatar
                                ? { uri: post.user.avatar }
                                : require("../../../assets/avatar-placeholder.png")
                            }
                          />
                          <View>
                            <Text className="font-medium">{post.user.name}</Text>
                            <View className="flex-row items-center">
                              <Calendar size={12} color="#6b7280" className="mr-1" />
                              <Text className="text-xs text-gray-500">{post.timeAgo}</Text>
                            </View>
                          </View>
                        </View>
                        <Text className="text-sm mb-3">{post.content}</Text>
                        {post.image && (
                          <View className="relative w-full h-48 rounded-md overflow-hidden">
                            <Image
                              source={{ uri: post.image }}
                              style={{ width: "100%", height: "100%" }}
                              resizeMode="cover"
                            />
                          </View>
                        )}
                        {post.badge && (
                          <View className="flex-row items-center gap-2 p-3 bg-blue-50 dark:bg-blue-900/30 rounded-md">
                            <View className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900 items-center justify-center">
                              <Star size={24} color="#3b82f6" />
                            </View>
                            <View>
                              <Text className="font-medium">Badge Earned: {post.badge.name}</Text>
                              <Text className="text-xs text-gray-600 dark:text-gray-400">{post.badge.description}</Text>
                            </View>
                          </View>
                        )}
                      </View>
                      <View className="flex-row items-center justify-between p-3">
                        <View className="flex-row items-center gap-4">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="flex-row items-center gap-1"
                            icon={<ThumbsUp size={16} color="#6b7280" />}
                            text={post.likes.toString()}
                          />
                          <Button
                            variant="ghost"
                            size="sm"
                            className="flex-row items-center gap-1"
                            icon={<MessageCircle size={16} color="#6b7280" />}
                            text={post.comments.toString()}
                          />
                        </View>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="flex-row items-center gap-1"
                          icon={<Share2 size={16} color="#6b7280" />}
                          text="Share"
                        />
                      </View>
                    </View>
                  </Card>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {activeTab === "events" && (
            <View className="space-y-4">
              {events.map((event) => (
                <TouchableOpacity
                  key={event.id}
                  onPress={() => navigation.navigate("CommunityEvent", { eventId: event.id })}
                >
                  <Card className="hover:shadow-md">
                    <View className="p-4">
                      <View className="flex-row gap-4">
                        <View
                          className={`flex-col items-center justify-center w-16 h-16 bg-${event.color}-100 dark:bg-${event.color}-900 text-${event.color}-800 dark:text-${event.color}-200 rounded-md`}
                        >
                          <Text className="text-xl font-bold">{event.date.day}</Text>
                          <Text className="text-xs">{event.date.month}</Text>
                        </View>
                        <View className="flex-1">
                          <Text className="font-semibold mb-1">{event.title}</Text>
                          <View className="flex-row items-center text-sm text-gray-600 dark:text-gray-400 mb-2">
                            <MapPin size={16} color="#6b7280" className="mr-1" />
                            <Text>{event.location}</Text>
                          </View>
                          <View className="flex-row items-center text-sm text-gray-600 dark:text-gray-400">
                            <Users size={16} color="#6b7280" className="mr-1" />
                            <Text>{event.participants} participants</Text>
                          </View>
                          <View className="flex-row items-center gap-2 mt-3">
                            <Button size="sm" className={`bg-${event.color}-500`} text="Join Event" />
                            <Button
                              size="sm"
                              variant="outline"
                              icon={<Share2 size={16} color="#6b7280" />}
                              text="Share"
                            />
                          </View>
                        </View>
                      </View>
                    </View>
                  </Card>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {activeTab === "groups" && (
            <View className="space-y-4">
              {groups.map((group) => (
                <TouchableOpacity
                  key={group.id}
                  onPress={() => navigation.navigate("CommunityGroup", { groupId: group.id })}
                >
                  <Card className="hover:shadow-md">
                    <View className="p-4">
                      <View className="flex-row items-start gap-3">
                        <View
                          className={`w-12 h-12 rounded-md bg-${group.color}-100 dark:bg-${group.color}-900 items-center justify-center`}
                        >
                          <Users
                            size={24}
                            color={
                              group.color === "emerald" ? "#10b981" : group.color === "blue" ? "#3b82f6" : "#9333ea"
                            }
                          />
                        </View>
                        <View className="flex-1">
                          <Text className="font-semibold mb-1">{group.name}</Text>
                          <Text className="text-sm text-gray-600 dark:text-gray-400 mb-2">{group.description}</Text>
                          <View className="flex-row items-center text-xs text-gray-500 mb-3">
                            <Users size={12} color="#6b7280" className="mr-1" />
                            <Text>{group.members} members</Text>
                          </View>
                          <Button size="sm" className={`bg-${group.color}-500`} text="Join Group" />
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

export default CommunityScreen
