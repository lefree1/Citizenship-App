/**
 * MarkerDetector.ts
 *
 * This utility provides high-level functions for marker detection
 * using the OpenCVModule.
 */

import OpenCVModule, {
  type MarkerDetectionResult,
  type EnvironmentalFeatureResult,
  MarkerType,
  EnvironmentalFeatureType,
  type ProcessingOptions,
} from "./OpenCVModule"

class MarkerDetector {
  private isInitialized = false

  /**
   * Initialize the marker detector by loading OpenCV
   */
  async initialize(): Promise<boolean> {
    try {
      const result = await OpenCVModule.loadOpenCV()
      this.isInitialized = result
      return result
    } catch (error) {
      console.error("Failed to initialize OpenCV:", error)
      return false
    }
  }

  /**
   * Detect markers in an image
   * @param imageUri URI of the image to process
   * @param types Optional array of marker types to detect
   */
  async detectMarkers(
    imageUri: string,
    types: MarkerType[] = [MarkerType.ARUCO, MarkerType.QR, MarkerType.CUSTOM],
  ): Promise<MarkerDetectionResult> {
    if (!this.isInitialized) {
      await this.initialize()
    }

    try {
      return await OpenCVModule.detectMarkers(imageUri)
    } catch (error) {
      console.error("Error detecting markers:", error)
      return {
        markers: [],
        processingTimeMs: 0,
        success: false,
        errorMessage: error instanceof Error ? error.message : "Unknown error",
      }
    }
  }

  /**
   * Detect environmental features in an image
   * @param imageUri URI of the image to process
   * @param types Optional array of feature types to detect
   */
  async detectEnvironmentalFeatures(
    imageUri: string,
    types: EnvironmentalFeatureType[] = Object.values(EnvironmentalFeatureType),
  ): Promise<EnvironmentalFeatureResult> {
    if (!this.isInitialized) {
      await this.initialize()
    }

    try {
      return await OpenCVModule.detectEnvironmentalFeatures(imageUri)
    } catch (error) {
      console.error("Error detecting environmental features:", error)
      return {
        features: [],
        processingTimeMs: 0,
        success: false,
        errorMessage: error instanceof Error ? error.message : "Unknown error",
      }
    }
  }

  /**
   * Process an image for AR visualization
   * @param imageUri URI of the image to process
   * @param options Processing options
   */
  async processImageForAR(imageUri: string, options: ProcessingOptions = {}) {
    if (!this.isInitialized) {
      await this.initialize()
    }

    try {
      return await OpenCVModule.processImageForAR(imageUri, options)
    } catch (error) {
      console.error("Error processing image for AR:", error)
      return {
        processedImageUri: imageUri,
        detectedObjects: [],
        processingTimeMs: 0,
        success: false,
        errorMessage: error instanceof Error ? error.message : "Unknown error",
      }
    }
  }

  /**
   * Check if a marker is associated with a mission
   * @param markerId The ID of the marker
   */
  async getMissionForMarker(markerId: string) {
    // In a real implementation, this would query the backend
    // For now, we'll return mock data
    const mockMissions = {
      marker_001: {
        id: "1",
        title: "Clean Mokolo Market",
        type: "environmental",
        xp: 50,
      },
      marker_002: {
        id: "2",
        title: "Traffic Rules Quiz",
        type: "education",
        xp: 30,
      },
    }

    return mockMissions[markerId] || null
  }
}

// Export a singleton instance
export default new MarkerDetector()
