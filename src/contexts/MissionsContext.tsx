"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { useLocation } from "./LocationContext"

interface MissionCategory {
  id: string
  name: string
  icon: string
  color: string
}

interface MissionCoordinates {
  latitude: number
  longitude: number
}

interface MissionProgress {
  status: "not-started" | "in-progress" | "completed"
  completedSteps: number
  progress: number
  proofImage?: string
}

interface Mission {
  id: string
  title: string
  description: string
  category: MissionCategory
  xp: number
  distance: number
  coordinates: MissionCoordinates
  participants: number
  timeEstimate: string
  steps: string[]
  partners: string[]
  imageUrl?: string
  userProgress?: MissionProgress
  badge?: {
    id: string
    name: string
    imageUrl?: string
  }
}

interface MissionsContextType {
  missions: Mission[]
  isLoading: boolean
  fetchMissions: () => Promise<void>
  updateMissionProgress: (missionId: string, progress: Partial<MissionProgress>) => Promise<void>
}

const MissionsContext = createContext<MissionsContextType | undefined>(undefined)

export const useMissions = () => {
  const context = useContext(MissionsContext)
  if (context === undefined) {
    throw new Error("useMissions must be used within a MissionsProvider")
  }
  return context
}

export const MissionsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [missions, setMissions] = useState<Mission[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { location } = useLocation()

  const fetchMissions = async () => {
    setIsLoading(true)
    try {
      // In a real app, you would fetch missions from your API
      // For demo purposes, we'll use mock data
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Try to get missions from AsyncStorage first
      const storedMissions = await AsyncStorage.getItem("missions")

      if (storedMissions) {
        setMissions(JSON.parse(storedMissions))
      } else {
        // If no stored missions, use mock data
        const mockMissions: Mission[] = [
          {
            id: "1",
            title: "Clean Mokolo Market",
            description:
              "Help clean up the Mokolo Market area by collecting trash and reporting illegal dumping sites.",
            category: {
              id: "1",
              name: "Environmental",
              icon: "map-pin",
              color: "emerald",
            },
            xp: 50,
            distance: 300,
            coordinates: {
              latitude: location?.coords.latitude ? location.coords.latitude + 0.002 : 3.8687,
              longitude: location?.coords.longitude ? location.coords.longitude + 0.001 : 11.5177,
            },
            participants: 12,
            timeEstimate: "30-45 min",
            steps: [
              "Find trash in the designated area",
              "Collect and properly dispose of waste",
              "Take a photo of the cleaned area",
              "Submit your photo as proof",
            ],
            partners: ["Hysacam", "Yaoundé City Council"],
            imageUrl: "https://via.placeholder.com/800x400",
            userProgress: {
              status: "in-progress",
              completedSteps: 2,
              progress: 0.5,
            },
            badge: {
              id: "1",
              name: "Environmental Guardian",
            },
          },
          {
            id: "2",
            title: "Traffic Rules Quiz",
            description: "Test your knowledge of traffic rules and regulations through an interactive AR quiz.",
            category: {
              id: "2",
              name: "Traffic Safety",
              icon: "map-pin",
              color: "blue",
            },
            xp: 30,
            distance: 500,
            coordinates: {
              latitude: location?.coords.latitude ? location.coords.latitude - 0.001 : 3.8657,
              longitude: location?.coords.longitude ? location.coords.longitude - 0.002 : 11.5147,
            },
            participants: 24,
            timeEstimate: "15-20 min",
            steps: [
              "Scan the AR code at Central Avenue",
              "Answer 10 multiple-choice questions",
              "Review your answers",
              "Submit your quiz",
            ],
            partners: ["DGSN", "Ministry of Transport"],
            imageUrl: "https://via.placeholder.com/800x400",
          },
          {
            id: "3",
            title: "Report Pothole",
            description: "Help improve road infrastructure by reporting potholes and road damage.",
            category: {
              id: "3",
              name: "Infrastructure",
              icon: "map-pin",
              color: "purple",
            },
            xp: 25,
            distance: 1200,
            coordinates: {
              latitude: location?.coords.latitude ? location.coords.latitude + 0.003 : 3.8697,
              longitude: location?.coords.longitude ? location.coords.longitude - 0.001 : 11.5157,
            },
            participants: 8,
            timeEstimate: "10-15 min",
            steps: [
              "Locate a pothole or road damage",
              "Take a clear photo of the issue",
              "Mark the exact location on the map",
              "Submit your report",
            ],
            partners: ["Ministry of Public Works", "Yaoundé City Council"],
            imageUrl: "https://via.placeholder.com/800x400",
            userProgress: {
              status: "in-progress",
              completedSteps: 1,
              progress: 0.25,
            },
          },
        ]

        setMissions(mockMissions)
        await AsyncStorage.setItem("missions", JSON.stringify(mockMissions))
      }
    } catch (error) {
      console.error("Error fetching missions:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const updateMissionProgress = async (missionId: string, progress: Partial<MissionProgress>) => {
    try {
      const updatedMissions = missions.map((mission) => {
        if (mission.id === missionId) {
          const currentProgress = mission.userProgress || {
            status: "not-started",
            completedSteps: 0,
            progress: 0,
          }

          return {
            ...mission,
            userProgress: {
              ...currentProgress,
              ...progress,
            },
          }
        }
        return mission
      })

      setMissions(updatedMissions)
      await AsyncStorage.setItem("missions", JSON.stringify(updatedMissions))
    } catch (error) {
      console.error("Error updating mission progress:", error)
      throw error
    }
  }

  useEffect(() => {
    fetchMissions()
  }, [])

  return (
    <MissionsContext.Provider value={{ missions, isLoading, fetchMissions, updateMissionProgress }}>
      {children}
    </MissionsContext.Provider>
  )
}
