"use client"

import { useState, useRef } from "react"
import { View, Text, Image, Dimensions, FlatList, TouchableOpacity } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useNavigation } from "@react-navigation/native"
import { Button } from "../../components/ui/Button"

const { width } = Dimensions.get("window")

const slides = [
  {
    id: "1",
    title: "Discover Civic Missions",
    description:
      "Find and participate in missions that make your community better through our interactive AR experience.",
    image: require("../../../assets/onboarding-1.png"),
  },
]

const { height } = Dimensions.get("window")

const OnboardingScreen = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0)
  const ref = useRef<FlatList>(null)
  const navigation = useNavigation()

  const Footer = () => {
    return (
      <View
        style={{
          height: height * 0.25,
          justifyContent: "space-between",
          paddingHorizontal: 20,
        }}
      >
        {/* Indicator container */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            marginTop: 20,
          }}
        >
          {/* Render indicator */}
          {slides.map((_, index) => (
            <View
              key={index}
              style={[
                styles.indicator,
                currentSlideIndex == index && {
                  backgroundColor: "#007BFF",
                  width: 25,
                },
              ]}
            />
          ))}
        </View>

        {/* Render buttons */}
        {currentSlideIndex == slides.length - 1 ? (
          <View style={{ marginBottom: 20 }}>
            <Button title="Get Started" onPress={() => navigation.navigate("Register")} />
          </View>
        ) : (
          <View style={{ flexDirection: "row" }}>
            <TouchableOpacity
              activeOpacity={0.8}
              style={[
                styles.btn,
                {
                  borderColor: "#007BFF",
                  borderWidth: 1,
                  backgroundColor: "transparent",
                },
              ]}
              onPress={() => skip()}
            >
              <Text
                style={{
                  fontWeight: "bold",
                  fontSize: 15,
                  color: "#007BFF",
                }}
              >
                SKIP
              </Text>
            </TouchableOpacity>
            <View style={{ width: 15 }} />
            <TouchableOpacity activeOpacity={0.8} style={styles.btn} onPress={() => goToNextSlide()}>
              <Text
                style={{
                  fontWeight: "bold",
                  fontSize: 15,
                  color: "white",
                }}
              >
                NEXT
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    )
  }

  const updateCurrentSlideIndex = (e: any) => {
    const contentOffsetX = e.nativeEvent.contentOffset.x
    const currentIndex = Math.round(contentOffsetX / width)
    setCurrentSlideIndex(currentIndex)
  }

  const goToNextSlide = () => {
    if (ref.current) {
      setCurrentSlideIndex(currentSlideIndex + 1)
      ref.current.scrollToOffset({
        offset: (currentSlideIndex + 1) * width,
      })
    }
  }

  const skip = () => {
    if (ref.current) {
      setCurrentSlideIndex(slides.length - 1)
      ref.current.scrollToOffset({
        offset: (slides.length - 1) * width,
      })
    }
  }

  const Slide = ({ item }: any) => {
    return (
      <View style={{ alignItems: "center" }}>
        <Image source={item?.image} style={{ height: "75%", width, resizeMode: "contain" }} />
        <View>
          <Text style={styles.title}>{item?.title}</Text>
          <Text style={styles.subtitle}>{item?.description}</Text>
        </View>
      </View>
    )
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <FlatList
        ref={ref}
        onMomentumScrollEnd={updateCurrentSlideIndex}
        contentContainerStyle={{ height: height * 0.75 }}
        pagingEnabled
        data={slides}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => <Slide item={item} />}
      />
      <Footer />
    </SafeAreaView>
  )
}

const styles = {
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#007BFF",
    textAlign: "center",
  },
  image: {
    height: "75%",
    width,
    resizeMode: "contain",
  },
  indicator: {
    height: 2.5,
    width: 10,
    backgroundColor: "grey",
    marginHorizontal: 3,
    borderRadius: 2,
  },
  btn: {
    flex: 1,
    height: 50,
    borderRadius: 5,
    backgroundColor: "#007BFF",
    justifyContent: "center",
    alignItems: "center",
  },
  subtitle: {
    color: "grey",
    fontSize: 13,
    marginTop: 10,
    maxWidth: "70%",
    textAlign: "center",
    lineHeight: 23,
  },
}
export default OnboardingScreen
