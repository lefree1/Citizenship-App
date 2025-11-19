import type React from "react"
import { TouchableOpacity, Text, ActivityIndicator, View } from "react-native"
import { cva } from "class-variance-authority"

const buttonVariants = cva("flex-row items-center justify-center rounded-md", {
  variants: {
    variant: {
      default: "bg-emerald-500",
      destructive: "bg-red-500",
      outline: "border border-gray-300 dark:border-gray-700",
      secondary: "bg-white dark:bg-gray-800",
      ghost: "bg-transparent",
      link: "bg-transparent underline-offset-4",
    },
    size: {
      default: "h-10 px-4 py-2",
      sm: "h-8 px-3 py-1 rounded-md text-sm",
      lg: "h-12 px-6 py-3 rounded-md text-lg",
      icon: "h-10 w-10",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
})

const textVariants = cva("font-medium", {
  variants: {
    variant: {
      default: "text-white",
      destructive: "text-white",
      outline: "text-gray-900 dark:text-gray-100",
      secondary: "text-gray-900 dark:text-gray-100",
      ghost: "text-gray-900 dark:text-gray-100",
      link: "text-emerald-500 underline",
    },
    size: {
      default: "text-sm",
      sm: "text-xs",
      lg: "text-base",
      icon: "text-sm",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
})

export interface ButtonProps {
  text?: string
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  size?: "default" | "sm" | "lg" | "icon"
  icon?: React.ReactNode
  iconPosition?: "left" | "right"
  disabled?: boolean
  loading?: boolean
  className?: string
  textClassName?: string
  onPress?: () => void
}

export const Button: React.FC<ButtonProps> = ({
  text,
  variant = "default",
  size = "default",
  icon,
  iconPosition = "left",
  disabled = false,
  loading = false,
  className = "",
  textClassName = "",
  onPress,
}) => {
  const buttonClasses = buttonVariants({ variant, size })
  const textClasses = textVariants({ variant, size })

  return (
    <TouchableOpacity
      className={`${buttonClasses} ${disabled || loading ? "opacity-50" : ""} ${className}`}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === "default" || variant === "destructive" ? "white" : "#10b981"}
        />
      ) : (
        <>
          {icon && iconPosition === "left" && <View className="mr-2">{icon}</View>}
          {text && <Text className={`${textClasses} ${textClassName}`}>{text}</Text>}
          {icon && iconPosition === "right" && <View className="ml-2">{icon}</View>}
        </>
      )}
    </TouchableOpacity>
  )
}
