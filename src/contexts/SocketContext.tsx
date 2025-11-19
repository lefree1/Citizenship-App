"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import type { Socket } from "socket.io-client"
import { useAuth } from "./AuthContext"

interface SocketContextType {
  socket: Socket | null
  isConnected: boolean
}

const SocketContext = createContext<SocketContextType | undefined>(undefined)

export const useSocket = () => {
  const context = useContext(SocketContext)
  if (context === undefined) {
    throw new Error("useSocket must be used within a SocketProvider")
  }
  return context
}

export const SocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [socket, setSocket] = useState<Socket | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const { user } = useAuth()

  useEffect(() => {
    // In a real app, you would connect to your actual Socket.IO server
    // For demo purposes, we'll just create a socket instance without connecting
    if (user) {
      // Mock socket connection
      const mockSocket = {
        on: (event: string, callback: Function) => {
          // Mock socket events
          if (event === "connect") {
            setTimeout(() => {
              setIsConnected(true)
              callback()
            }, 500)
          }
          return mockSocket
        },
        emit: (event: string, data: any) => {
          console.log(`Socket emitted ${event} with data:`, data)
          return mockSocket
        },
        disconnect: () => {
          setIsConnected(false)
          console.log("Socket disconnected")
        },
      } as unknown as Socket

      setSocket(mockSocket as Socket)
      mockSocket.on("connect", () => {})

      return () => {
        if (mockSocket) {
          mockSocket.disconnect()
        }
      }
    }
  }, [user])

  return <SocketContext.Provider value={{ socket, isConnected }}>{children}</SocketContext.Provider>
}
