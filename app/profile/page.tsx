import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  ArrowLeft,
  Award,
  Calendar,
  CheckCircle,
  Clock,
  Edit,
  MapPin,
  Settings,
  Share2,
  Star,
  Trophy,
} from "lucide-react"

export default function ProfilePage() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-green-50 to-emerald-100 dark:from-green-950 dark:to-emerald-900">
      <header className="sticky top-0 z-10 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b">
        <div className="container flex items-center justify-between h-16 px-4">
          <Link href="/" className="flex items-center">
            <ArrowLeft className="w-5 h-5 mr-2" />
            <span>Back</span>
          </Link>
          <Button variant="ghost" size="icon">
            <Settings className="w-5 h-5" />
          </Button>
        </div>
      </header>

      <main className="flex-1 container px-4 py-6">
        <div className="flex flex-col items-center mb-8">
          <div className="relative mb-4">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white dark:border-gray-800">
              <Image
                src="/placeholder.svg?height=100&width=100"
                alt="Profile"
                width={100}
                height={100}
                className="object-cover"
              />
            </div>
            <Button
              variant="outline"
              size="icon"
              className="absolute bottom-0 right-0 rounded-full bg-white dark:bg-gray-800 h-8 w-8"
            >
              <Edit className="w-4 h-4" />
            </Button>
          </div>

          <h1 className="text-2xl font-bold mb-1">John Doe</h1>
          <div className="flex items-center gap-2 mb-2">
            <Badge
              variant="outline"
              className="bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200 border-amber-200 dark:border-amber-800"
            >
              Level 12
            </Badge>
            <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
              <Star className="w-4 h-4 text-yellow-500" />
              <span>1,250 XP</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-4">
            <MapPin className="w-4 h-4" />
            <span>Yaoundé, Cameroon</span>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Edit className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
            <Button variant="outline" size="sm">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>

        <Card className="mb-6">
          <CardContent className="p-4">
            <h2 className="font-semibold mb-3">Progress to Level 13</h2>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 mb-1">
              <div className="bg-emerald-500 h-2.5 rounded-full" style={{ width: "65%" }}></div>
            </div>
            <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400">
              <span>1,250 XP</span>
              <span>750 XP needed</span>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="flex flex-col items-center">
                <Trophy className="w-6 h-6 text-emerald-500 mb-2" />
                <span className="text-2xl font-bold">24</span>
                <span className="text-xs text-gray-600 dark:text-gray-400">Missions</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <div className="flex flex-col items-center">
                <Award className="w-6 h-6 text-amber-500 mb-2" />
                <span className="text-2xl font-bold">12</span>
                <span className="text-xs text-gray-600 dark:text-gray-400">Badges</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <div className="flex flex-col items-center">
                <CheckCircle className="w-6 h-6 text-blue-500 mb-2" />
                <span className="text-2xl font-bold">8</span>
                <span className="text-xs text-gray-600 dark:text-gray-400">Rewards</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="badges" className="mb-6">
          <TabsList className="grid grid-cols-3 mb-4">
            <TabsTrigger value="badges">Badges</TabsTrigger>
            <TabsTrigger value="missions">Missions</TabsTrigger>
            <TabsTrigger value="rewards">Rewards</TabsTrigger>
          </TabsList>

          <TabsContent value="badges" className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center mb-2">
                  <Award className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
                </div>
                <span className="text-xs font-medium text-center">Environmental Guardian</span>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center mb-2">
                  <Award className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
                <span className="text-xs font-medium text-center">Traffic Safety Advocate</span>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center mb-2">
                  <Award className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                </div>
                <span className="text-xs font-medium text-center">Community Hero</span>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-amber-100 dark:bg-amber-900 flex items-center justify-center mb-2">
                  <Award className="w-8 h-8 text-amber-600 dark:text-amber-400" />
                </div>
                <span className="text-xs font-medium text-center">Cultural Ambassador</span>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-2 opacity-50">
                  <Award className="w-8 h-8 text-gray-400" />
                </div>
                <span className="text-xs font-medium text-center text-gray-500">Locked Badge</span>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-2 opacity-50">
                  <Award className="w-8 h-8 text-gray-400" />
                </div>
                <span className="text-xs font-medium text-center text-gray-500">Locked Badge</span>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="missions" className="space-y-4">
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-300 shrink-0">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">Clean Mokolo Market</h4>
                      <Badge className="bg-emerald-500">Completed</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                      <Calendar className="w-3 h-3" />
                      <span>May 12, 2025</span>
                      <Clock className="w-3 h-3 ml-2" />
                      <span>45 min</span>
                    </div>
                    <div className="flex items-center gap-1 mt-2">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm font-medium">50 XP earned</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-300 shrink-0">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">Traffic Rules Quiz</h4>
                      <Badge className="bg-emerald-500">Completed</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                      <Calendar className="w-3 h-3" />
                      <span>May 10, 2025</span>
                      <Clock className="w-3 h-3 ml-2" />
                      <span>15 min</span>
                    </div>
                    <div className="flex items-center gap-1 mt-2">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm font-medium">30 XP earned</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900 text-amber-600 dark:text-amber-300 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">Report Pothole</h4>
                      <Badge className="bg-amber-500">In Progress</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                      <Calendar className="w-3 h-3" />
                      <span>Started May 15, 2025</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mt-2">
                      <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: "50%" }}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rewards" className="space-y-4">
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-300 shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">Free Data Bundle</h4>
                      <Badge className="bg-emerald-500">Claimed</Badge>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">500MB data bundle from 1XBet</p>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                      <Calendar className="w-3 h-3" />
                      <span>Claimed on May 5, 2025</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300 shrink-0">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">Event Ticket</h4>
                      <Badge className="bg-blue-500">Available</Badge>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Cultural festival entry ticket</p>
                    <Button size="sm" className="mt-2 bg-emerald-500 hover:bg-emerald-600">
                      Claim Reward
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
