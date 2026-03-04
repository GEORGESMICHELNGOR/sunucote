export interface Experience {
  id: number
  title: string
  location: string
  category: string
  rating: number
  reviewCount: number
  duration: string
  maxPersons: number
  price: number
  image: string
}

export interface Category {
  id: string
  emoji: string
  label: string
}
