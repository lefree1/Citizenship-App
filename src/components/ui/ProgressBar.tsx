import type React from "react"
import { View } from "react-native"

export interface ProgressBarProps {
  progress: number
  color?: string
  backgroundColor?: string
  height?: number
  className?: string
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  color = "#10b981",
  backgroundColor = "#e5e7eb",
  height = 8,
  className = "",
}) => {
  // Ensure progress is between 0 and 1
  const clampedProgress = Math.min(Math.max(progress, 0), 1)

  return (
    <View className={`w-full rounded-full overflow-hidden ${className}`} style={{ height, backgroundColor }}>
      <View
        className="rounded-full"
        style={{
          width: `${clampedProgress * 100}%`,
          height: "100%",
          backgroundColor: color,
        }}
      />
    </View>
  )
}
