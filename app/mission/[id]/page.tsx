import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ArrowLeft, Camera, Clock, MapPin, Star, Upload, Users } from "lucide-react"
import QRCode from "react-qr-code"

export default async function MissionPage({ params }: { params: { id: string } }) {
  // This would normally fetch mission data based on the ID
  const missions = [
    {
      id: "1",
      title: "Clean Mokolo Market",
      description: "Help clean up the Mokolo Market area by collecting trash and reporting illegal dumping sites.",
      xp: 50,
      location: "Mokolo Market, Yaoundé",
      distance: "300m away",
      participants: 12,
      timeEstimate: "30-45 min",
      steps: [
        "Find trash in the designated area",
        "Collect and properly dispose of waste",
        "Take a photo of the cleaned area",
        "Submit your photo as proof",
      ],
      partners: ["Hysacam", "Yaoundé City Council"],
    },
    {
      id: "2",
      title: "Plant Trees in Melen Park",
      description: "Join the community to plant trees and help reforest Melen Park in Yaoundé.",
      xp: 70,
      location: "Melen Park, Yaoundé",
      distance: "1.2km away",
      participants: 20,
      timeEstimate: "1-2 hours",
      steps: [
        "Collect young trees from the distribution point",
        "Plant trees in marked locations",
        "Water the newly planted trees",
        "Take a group photo and upload as proof",
      ],
      partners: ["Ministry of Environment", "Green Cameroon"],
    },
    {
      id: "3",
      title: "Blood Donation at Central Hospital",
      description: "Donate blood to save lives at the Yaoundé Central Hospital.",
      xp: 100,
      location: "Central Hospital, Yaoundé",
      distance: "2km away",
      participants: 8,
      timeEstimate: "30 min",
      steps: [
        "Register at the blood donation desk",
        "Complete the health screening",
        "Donate blood",
        "Collect your certificate and upload a photo as proof",
      ],
      partners: ["Red Cross Cameroon", "Central Hospital"],
    },
    {
      id: "4",
      title: "Beach Cleanup at Limbe",
      description: "Help remove plastic waste and debris from Limbe Beach.",
      xp: 80,
      location: "Limbe Beach, Limbe",
      distance: "5km away",
      participants: 30,
      timeEstimate: "2-3 hours",
      steps: [
        "Gather at the main entrance",
        "Collect trash bags and gloves",
        "Pick up plastic and other waste",
        "Sort and dispose of collected waste",
        "Upload a group photo as proof",
      ],
      partners: ["Limbe City Council", "Ocean Protectors"],
    },
    {
      id: "5",
      title: "Literacy Tutoring in Douala",
      description: "Volunteer to teach reading and writing to children in Douala.",
      xp: 120,
      location: "Bonaberi, Douala",
      distance: "3km away",
      participants: 15,
      timeEstimate: "2 hours",
      steps: [
        "Meet at the community center",
        "Receive teaching materials",
        "Tutor children in small groups",
        "Upload a photo of your group as proof",
      ],
      partners: ["Douala City Council", "Book for All"],
    },
  ]

  const mission = missions.find(m => m.id === params.id) || missions[0]

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-green-50 to-emerald-100 dark:from-green-950 dark:to-emerald-900">
      <header className="sticky top-0 z-10 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b">
        <div className="container flex items-center h-16 px-4">
          <Link href="/" className="flex items-center">
            <ArrowLeft className="w-5 h-5 mr-2" />
            <span>Back</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 container px-4 py-6">
        <div className="relative w-full h-48 rounded-lg overflow-hidden mb-6">
          <Image src="/placeholder.svg?height=400&width=800" alt={mission.title} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4">
            <Badge className="self-start mb-2 bg-emerald-500">Environmental</Badge>
            <h1 className="text-2xl font-bold text-white">{mission.title}</h1>
          </div>
        </div>

        <div className="grid gap-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-gray-500" />
              <span className="text-sm text-gray-600 dark:text-gray-400">{mission.distance}</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500" />
              <span className="font-medium">{mission.xp} XP</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <Card className="flex-1 min-w-[120px]">
              <CardContent className="p-4 text-center">
                <Clock className="w-5 h-5 mx-auto mb-2 text-gray-500" />
                <p className="text-sm font-medium">{mission.timeEstimate}</p>
                <p className="text-xs text-gray-500">Estimated time</p>
              </CardContent>
            </Card>

            <Card className="flex-1 min-w-[120px]">
              <CardContent className="p-4 text-center">
                <Users className="w-5 h-5 mx-auto mb-2 text-gray-500" />
                <p className="text-sm font-medium">{mission.participants} people</p>
                <p className="text-xs text-gray-500">Participating</p>
              </CardContent>
            </Card>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-2">Mission Description</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">{mission.description}</p>

            <h3 className="text-md font-semibold mb-2">Steps to Complete:</h3>
            <ol className="list-decimal pl-5 space-y-2 mb-4">
              {mission.steps.map((step, index) => (
                <li key={index} className="text-gray-700 dark:text-gray-300">
                  {step}
                </li>
              ))}
            </ol>

            <div className="text-sm text-gray-600 dark:text-gray-400">
              <p>In partnership with:</p>
              <div className="flex items-center gap-2 mt-1">
                {mission.partners.map((partner, index) => (
                  <Badge key={index} variant="outline" className="bg-white dark:bg-gray-800">
                    {partner}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Card className="mb-6">
          <CardContent className="p-4">
            <h3 className="font-semibold mb-3">Mission Progress</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium">Step 1: Find trash</span>
                  <Badge
                    variant="outline"
                    className="bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200"
                  >
                    Completed
                  </Badge>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                  <div className="bg-emerald-500 h-2.5 rounded-full w-full"></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium">Step 2: Collect waste</span>
                  <Badge
                    variant="outline"
                    className="bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200"
                  >
                    Completed
                  </Badge>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                  <div className="bg-emerald-500 h-2.5 rounded-full w-full"></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium">Step 3: Take photo</span>
                  <Badge
                    variant="outline"
                    className="bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200"
                  >
                    In Progress
                  </Badge>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                  <div className="bg-amber-500 h-2.5 rounded-full w-1/2"></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium">Step 4: Submit proof</span>
                  <Badge variant="outline" className="bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200">
                    Pending
                  </Badge>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                  <div className="bg-gray-500 h-2.5 rounded-full w-0"></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-900 mb-6">
          <CardContent className="p-4">
            <h3 className="font-semibold mb-3">Upload Proof</h3>
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-8 text-center">
              <Camera className="w-10 h-10 mx-auto mb-4 text-gray-400" />
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Take a photo of the cleaned area</p>
              <Button className="bg-emerald-500 hover:bg-emerald-600">
                <Camera className="w-4 h-4 mr-2" />
                Take Photo
              </Button>
            </div>
          </CardContent>
          <CardFooter className="px-4 pb-4 pt-0">
            <Button className="w-full bg-emerald-500 hover:bg-emerald-600" disabled>
              <Upload className="w-4 h-4 mr-2" />
              Submit Mission
            </Button>
          </CardFooter>
        </Card>

        <div>
          <h3 className="font-semibold mb-3">Other Citizens on this Mission</h3>
          <div className="flex -space-x-2 overflow-hidden">
            <Avatar className="border-2 border-white dark:border-gray-900">
              <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <Avatar className="border-2 border-white dark:border-gray-900">
              <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User" />
              <AvatarFallback>ST</AvatarFallback>
            </Avatar>
            <Avatar className="border-2 border-white dark:border-gray-900">
              <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User" />
              <AvatarFallback>RK</AvatarFallback>
            </Avatar>
            <Avatar className="border-2 border-white dark:border-gray-900">
              <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User" />
              <AvatarFallback>MT</AvatarFallback>
            </Avatar>
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-white dark:border-gray-900 bg-gray-200 dark:bg-gray-800 text-xs font-medium">
              +8
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-2">Scan this AR Code to access this mission</h3>
          <div className="flex justify-center mb-2">
            <QRCode value={JSON.stringify({ id: mission.id, title: mission.title })} size={320} />
          </div>
          <pre className="text-xs text-gray-500 bg-gray-100 dark:bg-gray-800 p-2 rounded overflow-x-auto max-w-full mb-2">{JSON.stringify(mission, null, 2)}</pre>
          <p className="text-center text-xs text-gray-500 dark:text-gray-400">
            Use the AR Scanner in this app to scan this code. The phone camera app will only show the code as text.
          </p>
        </div>
      </main>
    </div>
  )
}
