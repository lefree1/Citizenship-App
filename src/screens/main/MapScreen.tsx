"use client"

import { useState, useRef } from "react"
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useNavigation } from "@react-navigation/native"
import { ArrowLeft, MapPin, List, Layers } from "lucide-react-native"
import { useMissions } from "../../contexts/MissionsContext"
import { useLocation } from "../../contexts/LocationContext"
import { Card } from "../../components/ui/Card"
import { Badge } from "../../components/ui/Badge"
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps"
import * as Location from "expo-location"

const { width, height } = Dimensions.get("window")

const MapScreen = () => {
  const navigation = useNavigation()
  const { missions } = useMissions()
  const { location } = useLocation()
  const [selectedMission, setSelectedMission] = useState(null)
  const [mapType, setMapType] = useState("standard")
  const mapRef = useRef(null)

  const initialRegion = {
    latitude: location?.coords.latitude || 3.8667,
    longitude: location?.coords.longitude || 11.5167,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  }

  const handleMarkerPress = (mission) => {
    setSelectedMission(mission)

    mapRef.current?.animateToRegion(
      {
        latitude: mission.coordinates.latitude,
        longitude: mission.coordinates.longitude,
        latitudeDelta: 0.005,
        longitudeDelta: 0.005,
      },
      500,
    )
  }

  const toggleMapType = () => {
    setMapType(mapType === "standard" ? "satellite" : "standard")
  }

  const centerOnUserLocation = async () => {
    if (location) {
      mapRef.current?.animateToRegion(
        {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        },
        500,
      )
    } else {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync()
        if (status !== "granted") {
          return
        }

        const currentLocation = await Location.getCurrentPositionAsync({})
        mapRef.current?.animateToRegion(
          {
            latitude: currentLocation.coords.latitude,
            longitude: currentLocation.coords.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          },
          500,
        )
      } catch (error) {
        console.error("Error getting location:", error)
      }
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-gray-950">
      <View className="flex-row items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-gray-800">
        <TouchableOpacity onPress={() => navigation.goBack()} className="flex-row items-center">
          <ArrowLeft size={20} color="black" />
          <Text className="ml-2">Back</Text>
        </TouchableOpacity>
        <Text className="font-bold text-lg">Nearby Missions</Text>
        <TouchableOpacity onPress={() => navigation.navigate("HomeMain")}>
          <List size={20} color="black" />
        </TouchableOpacity>
      </View>

      <View className="flex-1 relative">
        <MapView
          ref={mapRef}
          style={StyleSheet.absoluteFillObject}
          provider={PROVIDER_GOOGLE}
          initialRegion={initialRegion}
          showsUserLocation
          showsMyLocationButton={false}
          mapType={mapType}
        >
          {missions.map((mission) => (
            <Marker
              key={mission.id}
              coordinate={mission.coordinates}
              title={mission.title}
              description={mission.description}
              onPress={() => handleMarkerPress(mission)}
              pinColor={
                mission.category.color === "blue"
                  ? "#3b82f6"
                  : mission.category.color === "purple"
                    ? "#9333ea"
                    : "#10b981"
              }
            />
          ))}
        </MapView>

        {/* Map controls */}
        <View className="absolute top-4 right-4 flex-col space-y-2">
          <TouchableOpacity
            onPress={toggleMapType}
            className="w-10 h-10 bg-white dark:bg-gray-800 rounded-full items-center justify-center shadow-md"
          >
            <Layers size={20} color="#10b981" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={centerOnUserLocation}
            className="w-10 h-10 bg-white dark:bg-gray-800 rounded-full items-center justify-center shadow-md"
          >
            <MapPin size={20} color="#10b981" />
          </TouchableOpacity>
        </View>

        {/* Selected mission card */}
        {selectedMission && (
          <View className="absolute bottom-6 left-4 right-4">
            <TouchableOpacity onPress={() => navigation.navigate("MissionDetail", { missionId: selectedMission.id })}>
              <Card className="p-4 flex-row items-center">
                <View
                  className={`w-10 h-10 rounded-full bg-${selectedMission.category.color}-100 dark:bg-${selectedMission.category.color}-900 items-center justify-center mr-3`}
                >
                  <MapPin
                    size={20}
                    color={
                      selectedMission.category.color === "blue"
                        ? "#3b82f6"
                        : selectedMission.category.color === "purple"
                          ? "#9333ea"
                          : "#10b981"
                    }
                  />
                </View>
                <View className="flex-1">
                  <View className="flex-row items-center justify-between">
                    <Text className="font-bold">{selectedMission.title}</Text>
                    <Badge text={`${selectedMission.xp} XP`} className="bg-emerald-500" />
                  </View>
                  <Text className="text-sm text-gray-600 dark:text-gray-400 mt-1" numberOfLines={1}>
                    {selectedMission.description}
                  </Text>
                </View>
              </Card>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  )
}

export default MapScreen
