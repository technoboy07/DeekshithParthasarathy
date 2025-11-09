// Utility to safely import images with fallback
export const getImage = (imagePath, fallback = null) => {
  try {
    return imagePath
  } catch (error) {
    console.warn(`Image not found: ${imagePath}`)
    return fallback
  }
}

