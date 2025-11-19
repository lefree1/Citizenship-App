/**
 * ARUtils.ts
 *
 * Utility functions for AR visualization and interaction
 */

import { Dimensions } from "react-native"
import { MarkerType, type Marker, type EnvironmentalFeature } from "./OpenCVModule"

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window")

export interface AROverlayItem {
  id: string
  type: "marker" | "feature" | "information"
  position: {
    x: number
    y: number
  }
  size: {
    width: number
    height: number
  }
  content: {
    title: string
    description?: string
    iconName?: string
    color?: string
    data?: any
  }
  opacity: number
  rotation: number
  scale: number
  zIndex: number
}

/**
 * Convert detected markers to AR overlay items
 */
export function markersToOverlayItems(markers: Marker[]): AROverlayItem[] {
  return markers.map((marker, index) => {
    // Determine icon and color based on marker type
    let iconName = "map-pin"
    let color = "#10b981" // emerald-500

    if (marker.type === MarkerType.ARUCO) {
      iconName = "target"
    } else if (marker.type === MarkerType.QR) {
      iconName = "qr-code"
    } else if (marker.type === MarkerType.ENVIRONMENTAL) {
      iconName = "tree"
      color = "#3b82f6" // blue-500
    }

    // Calculate size based on marker corners
    const width = Math.max(
      Math.abs(marker.corners[0].x - marker.corners[2].x),
      Math.abs(marker.corners[1].x - marker.corners[3].x),
    )
    const height = Math.max(
      Math.abs(marker.corners[0].y - marker.corners[2].y),
      Math.abs(marker.corners[1].y - marker.corners[3].y),
    )

    return {
      id: marker.id,
      type: "marker",
      position: {
        x: marker.center.x / SCREEN_WIDTH,
        y: marker.center.y / SCREEN_HEIGHT,
      },
      size: {
        width: width / SCREEN_WIDTH,
        height: height / SCREEN_HEIGHT,
      },
      content: {
        title: marker.metadata?.title || `Marker ${index + 1}`,
        description: marker.metadata?.description || "",
        iconName,
        color,
        data: marker.metadata,
      },
      opacity: marker.confidence,
      rotation: 0,
      scale: 1,
      zIndex: 10 + index,
    }
  })
}

/**
 * Convert detected environmental features to AR overlay items
 */
export function featuresToOverlayItems(features: EnvironmentalFeature[]): AROverlayItem[] {
  return features.map((feature, index) => {
    // Determine icon and color based on feature type
    let iconName = "alert-circle"
    let color = "#f59e0b" // amber-500

    switch (feature.type) {
      case "trash":
        iconName = "trash-2"
        color = "#ef4444" // red-500
        break
      case "pothole":
        iconName = "alert-triangle"
        color = "#f59e0b" // amber-500
        break
      case "graffiti":
        iconName = "pen-tool"
        color = "#8b5cf6" // violet-500
        break
      case "greenspace":
        iconName = "tree"
        color = "#10b981" // emerald-500
        break
      case "building":
        iconName = "home"
        color = "#6b7280" // gray-500
        break
    }

    const { x, y, width, height } = feature.boundingBox
    const centerX = x + width / 2
    const centerY = y + height / 2

    return {
      id: `feature_${index}`,
      type: "feature",
      position: {
        x: centerX / SCREEN_WIDTH,
        y: centerY / SCREEN_HEIGHT,
      },
      size: {
        width: width / SCREEN_WIDTH,
        height: height / SCREEN_HEIGHT,
      },
      content: {
        title: feature.type.charAt(0).toUpperCase() + feature.type.slice(1),
        description: feature.metadata?.severity ? `Severity: ${feature.metadata.severity}` : "",
        iconName,
        color,
        data: feature.metadata,
      },
      opacity: feature.confidence,
      rotation: 0,
      scale: 1,
      zIndex: index,
    }
  })
}

/**
 * Calculate the distance between two points
 */
export function calculateDistance(point1: { x: number; y: number }, point2: { x: number; y: number }): number {
  const dx = point2.x - point1.x
  const dy = point2.y - point1.y
  return Math.sqrt(dx * dx + dy * dy)
}

/**
 * Check if a point is inside a polygon defined by corners
 */
export function isPointInPolygon(point: { x: number; y: number }, corners: { x: number; y: number }[]): boolean {
  let inside = false
  for (let i = 0, j = corners.length - 1; i < corners.length; j = i++) {
    const xi = corners[i].x
    const yi = corners[i].y
    const xj = corners[j].x
    const yj = corners[j].y

    const intersect = yi > point.y !== yj > point.y && point.x < ((xj - xi) * (point.y - yi)) / (yj - yi) + xi
    if (intersect) inside = !inside
  }
  return inside
}
