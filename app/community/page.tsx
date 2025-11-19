import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ArrowLeft, Calendar, Heart, MapPin, MessageCircle, Search, Share2, Star, ThumbsUp, Users } from "lucide-react"

export default function CommunityPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-green-50 to-emerald-100 dark:from-green-950 dark:to-emerald-900">
      <header className="sticky top-0 z-10 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b">
        <div className="container flex items-center justify-between h-16 px-4">
          <Link href="/" className="flex items-center">
            <ArrowLeft className="w-5 h-5 mr-2" />
            <span>Back</span>
          </Link>
          <h1 className="text-xl font-bold">Community</h1>
          <div className="w-8"></div>
        </div>
      </header>

      <main className="flex-1 container px-4 py-6">
        <div className="relative w-full mb-6">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-500 dark:text-gray-400" />
          <Input
            type="search"
            placeholder="Search community posts..."
            className="w-full bg-white dark:bg-gray-900 pl-9"
          />
        </div>

        <Tabs defaultValue="feed" className="mb-6">
          <TabsList className="grid grid-cols-3 mb-4">
            <TabsTrigger value="feed">Feed</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="groups">Groups</TabsTrigger>
          </TabsList>

          <TabsContent value="feed" className="space-y-6">
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div className="p-4 border-b">
                  <div className="flex items-center gap-3 mb-3">
                    <Avatar>
                      <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User" />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">Sarah K.</p>
                      <div className="flex items-center text-xs text-gray-500">
                        <Calendar className="w-3 h-3 mr-1" />
                        <span>2 hours ago</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm mb-3">
                    Just completed the "Clean Mokolo Market" mission! It feels great to make a difference in our
                    community. #CleanCity #CitizenshipApp
                  </p>
                  <div className="relative w-full h-48 rounded-md overflow-hidden">
                    <Image
                      src="/placeholder.svg?height=400&width=800"
                      alt="Clean market"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between p-3">
                  <div className="flex items-center gap-4">
                    <Button variant="ghost" size="sm" className="flex items-center gap-1">
                      <ThumbsUp className="w-4 h-4" />
                      <span>24</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="flex items-center gap-1">
                      <MessageCircle className="w-4 h-4" />
                      <span>8</span>
                    </Button>
                  </div>
                  <Button variant="ghost" size="sm" className="flex items-center gap-1">
                    <Share2 className="w-4 h-4" />
                    <span>Share</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div className="p-4 border-b">
                  <div className="flex items-center gap-3 mb-3">
                    <Avatar>
                      <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User" />
                      <AvatarFallback>MT</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">Michael T.</p>
                      <div className="flex items-center text-xs text-gray-500">
                        <Calendar className="w-3 h-3 mr-1" />
                        <span>Yesterday</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm mb-3">
                    I earned the "Traffic Safety Advocate" badge today! The AR quiz at Central Avenue was both fun and
                    educational. #RoadSafety #CitizenshipApp
                  </p>
                  <div className="flex items-center gap-2 p-3 bg-blue-50 dark:bg-blue-900/30 rounded-md">
                    <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                      <Star className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="font-medium">Badge Earned: Traffic Safety Advocate</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Complete 5 traffic safety missions</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3">
                  <div className="flex items-center gap-4">
                    <Button variant="ghost" size="sm" className="flex items-center gap-1">
                      <ThumbsUp className="w-4 h-4" />
                      <span>42</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="flex items-center gap-1">
                      <MessageCircle className="w-4 h-4" />
                      <span>12</span>
                    </Button>
                  </div>
                  <Button variant="ghost" size="sm" className="flex items-center gap-1">
                    <Share2 className="w-4 h-4" />
                    <span>Share</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="events" className="space-y-4">
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex gap-4">
                  <div className="flex flex-col items-center justify-center w-16 h-16 bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 rounded-md">
                    <span className="text-xl font-bold">18</span>
                    <span className="text-xs">May</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">Community Cleanup Day</h3>
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-2">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span>Mokolo Market, Yaoundé</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                      <Users className="w-4 h-4 mr-1" />
                      <span>56 participants</span>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <Button size="sm" className="bg-emerald-500 hover:bg-emerald-600">
                        Join Event
                      </Button>
                      <Button size="sm" variant="outline">
                        <Share2 className="w-4 h-4 mr-1" />
                        Share
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex gap-4">
                  <div className="flex flex-col items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-md">
                    <span className="text-xl font-bold">25</span>
                    <span className="text-xs">May</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">Road Safety Workshop</h3>
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-2">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span>Central Avenue, Yaoundé</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                      <Users className="w-4 h-4 mr-1" />
                      <span>32 participants</span>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <Button size="sm" className="bg-emerald-500 hover:bg-emerald-600">
                        Join Event
                      </Button>
                      <Button size="sm" variant="outline">
                        <Share2 className="w-4 h-4 mr-1" />
                        Share
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="groups" className="space-y-4">
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-md bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center">
                    <Users className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">Environmental Guardians</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      A group dedicated to environmental cleanup and awareness missions.
                    </p>
                    <div className="flex items-center text-xs text-gray-500 mb-3">
                      <Users className="w-3 h-3 mr-1" />
                      <span>128 members</span>
                    </div>
                    <Button size="sm" className="bg-emerald-500 hover:bg-emerald-600">
                      Join Group
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-md bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">Traffic Safety Advocates</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      Promoting road safety and traffic awareness in our community.
                    </p>
                    <div className="flex items-center text-xs text-gray-500 mb-3">
                      <Users className="w-3 h-3 mr-1" />
                      <span>96 members</span>
                    </div>
                    <Button size="sm" className="bg-emerald-500 hover:bg-emerald-600">
                      Join Group
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-md bg-purple-100 dark:bg-purple-900 flex items-center justify-center">
                    <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">Cultural Ambassadors</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      Celebrating and preserving our cultural heritage through civic engagement.
                    </p>
                    <div className="flex items-center text-xs text-gray-500 mb-3">
                      <Users className="w-3 h-3 mr-1" />
                      <span>64 members</span>
                    </div>
                    <Button size="sm" className="bg-emerald-500 hover:bg-emerald-600">
                      Join Group
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <nav className="sticky bottom-0 z-10 bg-white dark:bg-gray-950 border-t">
        <div className="container flex items-center justify-around h-16">
          <Link href="/" className="flex flex-col items-center justify-center">
            <MapPin className="w-6 h-6" />
            <span className="text-xs mt-1">Explore</span>
          </Link>
          <Link href="/scanner" className="flex flex-col items-center justify-center">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500 text-white -mt-6">
              <Heart className="w-6 h-6" />
            </div>
            <span className="text-xs mt-1">Post</span>
          </Link>
          <Link
            href="/community"
            className="flex flex-col items-center justify-center text-emerald-600 dark:text-emerald-500"
          >
            <Users className="w-6 h-6" />
            <span className="text-xs mt-1">Community</span>
          </Link>
        </div>
      </nav>
    </div>
  )
}
