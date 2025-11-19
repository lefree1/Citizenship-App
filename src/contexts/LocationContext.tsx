"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import * as Location from "expo-location"

interface LocationContextType {
  location: Location.LocationObject | null
  errorMsg: string | null
  requestLocationPermission: () => Promise<void>
}

const LocationContext = createContext<LocationContextType | undefined>(undefined)

export const useLocation = () => {
  const context = useContext(LocationContext)
  if (context === undefined) {
    throw new Error("useLocation must be used within a LocationProvider")
  }
  return context
}

export const LocationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [location, setLocation] = useState<Location.LocationObject | null>(null)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const requestLocationPermission = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync()
      if (status !== "granted") {
        setErrorMsg("Permission to access location was denied")
        return
      }

      const currentLocation = await Location.getCurrentPositionAsync({})
      setLocation(currentLocation)
    } catch (error) {
      console.error("Error getting location:", error)
      setErrorMsg("Could not get your location")
    }
  }

  useEffect(() => {
    requestLocationPermission()

    // Set up location updates
    let locationSubscription: Location.LocationSubscription

    const startLocationUpdates = async () => {
      locationSubscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.Balanced,
          distanceInterval: 10, // Update every 10 meters
        },
        (newLocation) => {
          setLocation(newLocation)
        },
      )
    }

    startLocationUpdates()

    return () => {
      if (locationSubscription) {
        locationSubscription.remove()
      }
    }
  }, [])

  return (
    <LocationContext.Provider value={{ location, errorMsg, requestLocationPermission }}>
      {children}
    </LocationContext.Provider>
  )
}
