"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, QrCode, RefreshCw } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Html5Qrcode } from "html5-qrcode"
import { useRouter } from "next/navigation"
import QRCode from "react-qr-code"
import { useParams } from "next/navigation"

export default function ScannerPage() {
  const { toast } = useToast()
  const router = useRouter()
  const [scanning, setScanning] = useState(true)
  const [detected, setDetected] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isClient, setIsClient] = useState(false)
  const html5QrCodeRef = useRef<Html5Qrcode | null>(null)
  const params = useParams()
  const [cameraStatus, setCameraStatus] = useState<string>("unknown")
  const [lastScanError, setLastScanError] = useState<string | null>(null)
  const [lastMissionId, setLastMissionId] = useState<string | null>(null)

  useEffect(() => {
    setIsClient(true)
    // Check camera permissions
    if (navigator && navigator.permissions) {
      navigator.permissions.query({ name: "camera" as PermissionName })
        .then((result) => {
          setCameraStatus(result.state)
          console.log("Camera permission state:", result.state)
        })
        .catch((err) => {
          setCameraStatus("unknown")
          console.warn("Could not query camera permission:", err)
        })
    }
  }, [])

  useEffect(() => {
    if (scanning && !html5QrCodeRef.current && isClient) {
      try {
        html5QrCodeRef.current = new Html5Qrcode("qr-reader")
        console.log("Html5Qrcode instance created")
        const startScanner = async () => {
          try {
            const devices = await Html5Qrcode.getCameras()
            console.log("Camera devices:", devices)
            if (devices && devices.length) {
              // Try to find a back camera
              let backCamera = devices.find(d =>
                d.label.toLowerCase().includes("back") ||
                d.label.toLowerCase().includes("rear")
              )
              if (!backCamera && devices.length > 1) {
                // Fallback: use the second camera if available
                backCamera = devices[1]
              }
              const cameraId = (backCamera || devices[0]).id
              console.log("Using cameraId:", cameraId)
              await html5QrCodeRef.current?.start(
                cameraId,
                {
                  fps: 10,
                  qrbox: { width: 300, height: 300 },
                  aspectRatio: 1.0,
                },
                onScanSuccess,
                onScanFailure
              )
              console.log("Scanner started")
            } else {
              setError("No camera found. Please check your camera permissions.")
              setLastScanError("No camera found.")
              console.error("No camera found.")
            }
          } catch (err) {
            console.error("Error starting scanner:", err)
            setError("Failed to start camera. Please check your camera permissions.")
            setLastScanError(String(err))
          }
        }
        startScanner()
      } catch (err) {
        console.error("Scanner initialization error:", err)
        setError("Failed to initialize scanner. Please check your camera permissions.")
        setLastScanError(String(err))
      }
    }
    return () => {
      if (html5QrCodeRef.current) {
        html5QrCodeRef.current.stop().catch(console.error)
        html5QrCodeRef.current = null
        console.log("Scanner stopped and cleaned up")
      }
    }
  }, [scanning, isClient])

  const onScanSuccess = (decodedText: string) => {
    setScanning(false)
    setDetected(true)
    setLastScanError(null)
    let missionId: string | null = null
    try {
      const missionData = JSON.parse(decodedText)
      missionId = missionData.id
    } catch (error) {
      const arMatch = decodedText.match(/^ar:\/\/(\w+)$/i) || decodedText.match(/^ae:\/\/(\w+)$/i)
      if (arMatch) {
        missionId = arMatch[1]
      }
    }
    if (missionId) {
      setLastMissionId(missionId)
      toast({
        title: "AR Code Detected!",
        description: `Redirecting to mission ${missionId}...`,
      })
      setTimeout(() => {
        router.push(`/mission/${missionId}`)
      }, 1000)
    } else {
      toast({
        title: "Code Detected",
        description: decodedText,
      })
    }
  }

  const onScanFailure = (error: string) => {
    setLastScanError(error)
    console.warn(`Scan failed: ${error}`)
    // Don't show error to user, just keep scanning
  }

  const handleRescan = async () => {
    if (html5QrCodeRef.current) {
      await html5QrCodeRef.current.stop()
      html5QrCodeRef.current = null
    }
    setScanning(true)
    setDetected(false)
    setError(null)
  }

  if (!isClient) {
    return null
  }

  if (error) {
    return (
      <div className="flex flex-col min-h-screen bg-gray-950 items-center justify-center p-4">
        <div className="text-center">
          <p className="text-red-500 mb-4">{error}</p>
          <Button onClick={handleRescan} variant="outline" className="text-white border-gray-700">
            <RefreshCw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-950">
      <header className="sticky top-0 z-10 bg-gray-950/80 backdrop-blur-md">
        <div className="container flex items-center h-16 px-4">
          <Link href="/" className="flex items-center text-white">
            <ArrowLeft className="w-5 h-5 mr-2" />
            <span>Back</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 container px-4 py-6 flex flex-col items-center justify-center">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-white mb-2">AR Scanner</h1>
          <p className="text-gray-400">Point your camera at an AR code to scan</p>
          <div className="mt-2 text-xs text-gray-400">
            <div>Camera permission: {cameraStatus}</div>
            <div>Scanner state: {scanning ? "scanning" : detected ? "detected" : "idle"}</div>
            {lastScanError && <div className="text-red-400">Last scan error: {lastScanError}</div>}
          </div>
        </div>

        <div className="relative w-full max-w-md aspect-square rounded-lg overflow-hidden mb-6">
          {scanning ? (
            <div id="qr-reader" className="w-full h-full" />
          ) : (
            <div className="absolute inset-0 bg-black">
              <div className="w-full h-full relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <QrCode className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-white font-bold text-xl mb-2">AR Code Detected!</h3>
                    <p className="text-gray-400 mb-4">Code scanned successfully</p>
                    {lastMissionId && (
                      <Link href={`/mission/${lastMissionId}`}>
                        <Button className="bg-emerald-500 hover:bg-emerald-600">View Mission</Button>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {scanning ? (
          <div className="text-center text-gray-400">
            <p className="mb-2">Scanning for AR codes...</p>
            <p className="text-sm">Make sure the code is clearly visible</p>
          </div>
        ) : (
          <Button
            variant="outline"
            className="text-white border-gray-700"
            onClick={handleRescan}
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Scan Again
          </Button>
        )}
      </main>
    </div>
  )
}
