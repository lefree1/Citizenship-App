export const formatDistance = (meters: number): string => {
  if (meters < 1000) {
    return `${meters}m away`
  } else {
    const km = (meters / 1000).toFixed(1)
    return `${km}km away`
  }
}
