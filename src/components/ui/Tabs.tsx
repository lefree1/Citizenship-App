import type React from "react"
import { View, Text, TouchableOpacity, ScrollView } from "react-native"

interface Tab {
  key: string
  title: string
}

export interface TabsProps {
  tabs: Tab[]
  activeTab: string
  onTabChange: (key: string) => void
  className?: string
}

export const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, onTabChange, className = "" }) => {
  return (
    <View className={`mb-4 ${className}`}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 4 }}>
        <View className="flex-row bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.key}
              onPress={() => onTabChange(tab.key)}
              className={`flex-1 px-4 py-2 rounded-md ${
                activeTab === tab.key ? "bg-white dark:bg-gray-700 shadow-sm" : "bg-transparent"
              }`}
              style={{ minWidth: 80 }}
            >
              <Text
                className={`text-sm text-center font-medium ${
                  activeTab === tab.key ? "text-gray-900 dark:text-gray-100" : "text-gray-500 dark:text-gray-400"
                }`}
              >
                {tab.title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  )
}
