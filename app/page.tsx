import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Award, Camera, ChevronRight, Compass, MapPin, QrCode, Star, Trophy, Users } from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-green-50 to-emerald-100 dark:from-green-950 dark:to-emerald-900">
      <header className="sticky top-0 z-10 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b">
        <div className="container flex items-center justify-between h-16 px-4">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-500 text-white">
              <Compass className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold">Citizenship App</h1>
          </div>
          <Link href="/profile">
            <Avatar>
              <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </Link>
        </div>
      </header>

      <main className="flex-1 container px-4 py-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-2">Welcome, Citizen!</h2>
          <div className="flex items-center gap-2 mb-4">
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

          <Card className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white mb-6">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold">Daily Challenge</h3>
                  <p className="text-sm opacity-90">Report 3 illegal dumping sites</p>
                </div>
                <Button variant="secondary" size="sm" className="text-emerald-700">
                  Start
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="nearby" className="mb-6">
          <TabsList className="grid grid-cols-3 mb-4">
            <TabsTrigger value="nearby">Nearby</TabsTrigger>
            <TabsTrigger value="missions">Missions</TabsTrigger>
            <TabsTrigger value="rewards">Rewards</TabsTrigger>
          </TabsList>

          <TabsContent value="nearby" className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold">Nearby Challenges</h3>
              <Button variant="ghost" size="sm" className="text-sm">
                View All
              </Button>
            </div>

            <Link href="/mission/1">
              <Card className="mb-3 hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">Clean Mokolo Market</h4>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">300m away • 50 XP</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/mission/2">
              <Card className="mb-3 hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300">
                      <QrCode className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">Traffic Rules Quiz</h4>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">500m away • 30 XP</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/mission/3">
              <Card className="mb-3 hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900 text-amber-600 dark:text-amber-300">
                      <Camera className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">Report Pothole</h4>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">1.2km away • 25 XP</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </TabsContent>

          <TabsContent value="missions" className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold">Active Missions</h3>
              <Button variant="ghost" size="sm" className="text-sm">
                Filter
              </Button>
            </div>

            <Card className="mb-3 border-l-4 border-l-emerald-500">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="flex-1">
                    <h4 className="font-medium">Environmental Guardian</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Complete 5 cleanup missions</p>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                      <div className="bg-emerald-500 h-2.5 rounded-full" style={{ width: "60%" }}></div>
                    </div>
                    <p className="text-xs text-right mt-1 text-gray-500">3/5 completed</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-3 border-l-4 border-l-blue-500">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="flex-1">
                    <h4 className="font-medium">Traffic Safety Advocate</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Answer 10 traffic rule quizzes</p>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                      <div className="bg-blue-500 h-2.5 rounded-full" style={{ width: "20%" }}></div>
                    </div>
                    <p className="text-xs text-right mt-1 text-gray-500">2/10 completed</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rewards" className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold">Available Rewards</h3>
              <Button variant="ghost" size="sm" className="text-sm">
                My Rewards
              </Button>
            </div>

            <Card className="mb-3 hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-300">
                    <Award className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">Free Data Bundle</h4>
                      <Badge className="bg-orange-500">500 points</Badge>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Sponsored by 1XBet</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-3 hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">Event Ticket</h4>
                      <Badge className="bg-green-500">750 points</Badge>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Cultural festival entry</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Leaderboard</h3>
            <Button variant="ghost" size="sm" className="text-sm">
              See All
            </Button>
          </div>

          <Card>
            <CardContent className="p-4">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-100 text-amber-800 font-bold">
                    1
                  </div>
                  <Avatar className="border-2 border-amber-500">
                    <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium">Sarah K.</p>
                    <p className="text-xs text-gray-500">Environmental Guardian</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span className="font-medium">2,450</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-gray-800 font-bold">
                    2
                  </div>
                  <Avatar>
                    <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium">Michael T.</p>
                    <p className="text-xs text-gray-500">Traffic Safety Advocate</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span className="font-medium">2,120</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-gray-800 font-bold">
                    3
                  </div>
                  <Avatar>
                    <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium">David L.</p>
                    <p className="text-xs text-gray-500">Community Hero</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span className="font-medium">1,890</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-emerald-50 dark:bg-emerald-900/30 p-2 rounded-md">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-800 text-emerald-800 dark:text-emerald-200 font-bold">
                    8
                  </div>
                  <Avatar className="border-2 border-emerald-500">
                    <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User" />
                    <AvatarFallback>YO</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium">You</p>
                    <p className="text-xs text-gray-500">Rising Star</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span className="font-medium">1,250</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <nav className="sticky bottom-0 z-10 bg-white dark:bg-gray-950 border-t">
        <div className="container flex items-center justify-around h-16">
          <Link href="/" className="flex flex-col items-center justify-center text-emerald-600 dark:text-emerald-500">
            <Compass className="w-6 h-6" />
            <span className="text-xs mt-1">Explore</span>
          </Link>
          <Link href="/scanner" className="flex flex-col items-center justify-center">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500 text-white -mt-6">
              <QrCode className="w-6 h-6" />
            </div>
            <span className="text-xs mt-1">Scan</span>
          </Link>
          <Link href="/community" className="flex flex-col items-center justify-center">
            <Users className="w-6 h-6" />
            <span className="text-xs mt-1">Community</span>
          </Link>
        </div>
      </nav>
    </div>
  )
}
