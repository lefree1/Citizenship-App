"use client"

/**
 * AROverlay.tsx
 *
 * A component that renders AR overlays on top of the camera feed
 */

import type React from "react"
import { useEffect, useState } from "react"
import { View, Text, StyleSheet, Animated, TouchableOpacity, Dimensions } from "react-native"
import type { AROverlayItem } from "../../utils/opencv/ARUtils"
import * as Haptics from "expo-haptics"
import { AlertTriangle, MapPin, QrCode, Target, Tree, Trash2, PenTool, Home, AlertCircle } from "lucide-react-native"

interface AROverlayProps {
  items: AROverlayItem[]
  onItemPress?: (item: AROverlayItem) => void
  showLabels?: boolean
}

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window")

const AROverlay: React.FC<AROverlayProps> = ({ items, onItemPress, showLabels = true }) => {
  const [animations, setAnimations] = useState<Record<string, Animated.Value>>({})

  useEffect(() => {
    // Create animations for new items
    const newAnimations: Record<string, Animated.Value> = {}

    items.forEach((item) => {
      if (!animations[item.id]) {
        newAnimations[item.id] = new Animated.Value(0)

        // Animate in
        Animated.spring(newAnimations[item.id], {
          toValue: 1,
          friction: 7,
          tension: 40,
          useNativeDriver: true,
        }).start()
      } else {
        newAnimations[item.id] = animations[item.id]
      }
    })

    setAnimations(newAnimations)
  }, [items])

  const handleItemPress = (item: AROverlayItem) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)

    // Animate the press
    Animated.sequence([
      Animated.timing(animations[item.id], {
        toValue: 0.8,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(animations[item.id], {
        toValue: 1,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start()

    if (onItemPress) {
      onItemPress(item)
    }
  }

  const renderIcon = (iconName: string, color: string, size: number) => {
    const iconProps = { size, color }

    switch (iconName) {
      case "map-pin":
        return <MapPin {...iconProps} />
      case "qr-code":
        return <QrCode {...iconProps} />
      case "target":
        return <Target {...iconProps} />
      case "tree":
        return <Tree {...iconProps} />
      case "trash-2":
        return <Trash2 {...iconProps} />
      case "alert-triangle":
        return <AlertTriangle {...iconProps} />
      case "pen-tool":
        return <PenTool {...iconProps} />
      case "home":
        return <Home {...iconProps} />
      case "alert-circle":
      default:
        return <AlertCircle {...iconProps} />
    }
  }

  return (
    <View style={styles.container}>
      {items.map((item) => {
        const animation = animations[item.id] || new Animated.Value(1)

        // Calculate absolute position based on relative coordinates
        const left = item.position.x * SCREEN_WIDTH - (item.size.width * SCREEN_WIDTH) / 2
        const top = item.position.y * SCREEN_HEIGHT - (item.size.height * SCREEN_HEIGHT) / 2

        // Determine icon size based on item size
        const iconSize = Math.max(Math.min(item.size.width * SCREEN_WIDTH, item.size.height * SCREEN_HEIGHT) * 0.5, 24)

        return (
          <Animated.View
            key={item.id}
            style={[
              styles.item,
              {
                left,
                top,
                width: item.size.width * SCREEN_WIDTH,
                height: item.size.height * SCREEN_HEIGHT,
                opacity: item.opacity,
                zIndex: item.zIndex,
                transform: [{ scale: animation }, { rotate: `${item.rotation}deg` }],
              },
            ]}
          >
            <TouchableOpacity style={styles.touchable} onPress={() => handleItemPress(item)} activeOpacity={0.7}>
              <View style={[styles.iconContainer, { backgroundColor: `${item.content.color}40` }]}>
                {renderIcon(item.content.iconName || "alert-circle", item.content.color || "#10b981", iconSize)}
              </View>

              {showLabels && (
                <View style={styles.labelContainer}>
                  <Text style={styles.title} numberOfLines={1}>
                    {item.content.title}
                  </Text>
                  {item.content.description && (
                    <Text style={styles.description} numberOfLines={2}>
                      {item.content.description}
                    </Text>
                  )}
                </View>
              )}
            </TouchableOpacity>
          </Animated.View>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    pointerEvents: "box-none",
  },
  item: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
  },
  touchable: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  iconContainer: {
    padding: 8,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  labelContainer: {
    position: "absolute",
    bottom: -40,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    borderRadius: 4,
    padding: 4,
    width: "120%",
  },
  title: {
    color: "white",
    fontWeight: "bold",
    fontSize: 12,
    textAlign: "center",
  },
  description: {
    color: "white",
    fontSize: 10,
    textAlign: "center",
  },
})

export default AROverlay
