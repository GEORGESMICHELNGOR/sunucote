import type { Experience, Category } from '../types'

export const experiences: Experience[] = [
  {
    id: 1,
    title: "Découverte du Lac Rose & Dunes de Lompoul",
    location: "Lac Retba, Dakar",
    category: "Nature & Aventure",
    rating: 4.9,
    reviewCount: 127,
    duration: "Journée complète (8h)",
    maxPersons: 8,
    price: 45000,
    image: "/images/hero-bg.jpg",   // rocky coast (Lac Rose area)
  },
  {
    id: 2,
    title: "Visite Historique de l'Île de Gorée",
    location: "Île de Gorée, Dakar",
    category: "Culture & Histoire",
    rating: 4.8,
    reviewCount: 243,
    duration: "Demi-journée (4h)",
    maxPersons: 15,
    price: 25000,
    image: "/images/lac-rose.jpg",   // colorful boats (Île de Gorée)
  },
  {
    id: 3,
    title: "Safari au Parc National du Djoudj",
    location: "Saint-Louis, Nord Sénégal",
    category: "Nature & Aventure",
    rating: 5,
    reviewCount: 89,
    duration: "Journée complète (10h)",
    maxPersons: 6,
    price: 65000,
    image: "/images/ile-goree.jpg",  // giraffes (Safari)
  },
  {
    id: 4,
    title: "Cours de Cuisine Sénégalaise Traditionnelle",
    location: "Dakar - Almadies",
    category: "Gastronomie",
    rating: 4.9,
    reviewCount: 156,
    duration: "3 heures",
    maxPersons: 10,
    price: 18000,
    image: "/images/safari.jpg",     // red Dakar alleyway (Cuisine)
  },
  {
    id: 5,
    title: "Nuit sous les Étoiles & Tam-Tam au Village",
    location: "Toubab Dialaw",
    category: "Culture & Immersion",
    rating: 4.7,
    reviewCount: 78,
    duration: "2 jours / 1 nuit",
    maxPersons: 12,
    price: 35000,
    image: "/images/cuisine-dakar.jpg", // traditional dancers (Tam-Tam)
  },
  {
    id: 6,
    title: "Surf & Yoga à N'Gor Island",
    location: "Île de N'Gor, Dakar",
    category: "Sport & Détente",
    rating: 4.8,
    reviewCount: 134,
    duration: "Journée (6h)",
    maxPersons: 8,
    price: 28000,
    image: "/images/hero-bg.jpg",    // rocky coastline (N'Gor surf)
  },
]

export const categories: Category[] = [
  { id: 'all', emoji: '🌍', label: 'Toutes les expériences' },
  { id: 'nature', emoji: '🏔️', label: 'Nature & Aventure' },
  { id: 'culture', emoji: '🎭', label: 'Culture & Histoire' },
  { id: 'gastro', emoji: '🍲', label: 'Gastronomie' },
  { id: 'sport', emoji: '🏄', label: 'Sport & Détente' },
  { id: 'immersion', emoji: '🏘️', label: 'Immersion Locale' },
]
