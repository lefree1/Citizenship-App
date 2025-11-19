import type React from "react"
import { View, Text } from "react-native"

export interface BadgeProps {
  text: string
  variant?: "default" | "outline"
  className?: string
}

export const Badge: React.FC<BadgeProps> = ({ text, variant = "default", className = "" }) => {
  return (
    <View
      className={`px-2.5 py-0.5 rounded-full ${variant === "outline" ? "border border-gray-200 dark:border-gray-800" : ""} ${className}`}
    >
      <Text className="text-xs font-semibold text-white">{text}</Text>
    </View>
  )
}
