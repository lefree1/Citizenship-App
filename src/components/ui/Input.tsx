import type React from "react"
import { TextInput, type TextInputProps } from "react-native"

export interface InputProps extends TextInputProps {
  className?: string
}

export const Input: React.FC<InputProps> = ({ className = "", ...props }) => {
  return (
    <TextInput
      className={`h-10 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-gray-900 dark:text-gray-100 ${className}`}
      placeholderTextColor="#9ca3af"
      {...props}
    />
  )
}
