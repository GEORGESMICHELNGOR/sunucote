import { MapPin, Star, Clock, Users } from 'lucide-react'
import type { Experience } from '../types'

interface ExperienceCardProps {
  experience: Experience
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat('fr-FR').format(price)
}

export default function ExperienceCard({ experience }: ExperienceCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200 cursor-pointer flex flex-col">
      {/* Image */}
      <div className="relative shrink-0">
        <img
          src={experience.image}
          alt={experience.title}
          className="w-full h-48 object-cover"
        />
        <span className="absolute top-3 right-3 bg-white/90 text-gray-800 text-xs font-medium px-2.5 py-1 rounded-full">
          {experience.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Location */}
        <div className="flex items-center gap-1 text-gray-400 text-xs mb-1.5">
          <MapPin className="w-3.5 h-3.5 shrink-0" />
          <span>{experience.location}</span>
        </div>

        {/* Title */}
        <h3 className="font-bold text-gray-900 text-base leading-snug mb-2 line-clamp-2">
          {experience.title}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-2.5">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="font-semibold text-sm text-gray-900">{experience.rating}</span>
          <span className="text-gray-400 text-sm">({experience.reviewCount} avis)</span>
        </div>

        {/* Duration & Max persons */}
        <div className="flex items-center gap-4 text-gray-400 text-xs mb-3">
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 shrink-0" />
            <span>{experience.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5 shrink-0" />
            <span>Max {experience.maxPersons}</span>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-1 flex-wrap mt-auto">
          <span className="text-blue-600 font-bold text-xl leading-tight">
            {formatPrice(experience.price)} F CFA
          </span>
          <span className="text-gray-400 text-xs">/ personne</span>
        </div>
      </div>
    </div>
  )
}
