import type React from "react"
import { View, Image, Text, type ImageSourcePropType } from "react-native"

export interface AvatarProps {
  source: ImageSourcePropType
  size?: "sm" | "md" | "lg"
  className?: string
  fallback?: string
}

export const Avatar: React.FC<AvatarProps> = ({ source, size = "md", className = "", fallback }) => {
  const sizeClass = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  }[size]

  const fallbackSizeClass = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
  }[size]

  return (
    <View className={`rounded-full overflow-hidden ${sizeClass} ${className}`}>
      <Image source={source} style={{ width: "100%", height: "100%" }} resizeMode="cover" />
      {fallback && (
        <View className="absolute inset-0 bg-gray-300 dark:bg-gray-700 items-center justify-center">
          <Text className={`font-medium text-gray-800 dark:text-gray-200 ${fallbackSizeClass}`}>{fallback}</Text>
        </View>
      )}
    </View>
  )
}
