import { MapPin, Calendar, Users, Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function HeroSection() {
  const navigate = useNavigate()
  const [destination, setDestination] = useState('')

  const handleSearch = () => {
    navigate('/rechercher')
  }

  return (
    <section
      className="relative flex items-center justify-center"
      style={{
        backgroundImage: "url('/images/hero-bg.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '580px',
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col items-center text-center py-20">
        <h1 className="text-white font-bold leading-tight mb-4" style={{ fontSize: 'clamp(2.5rem, 5vw, 3.75rem)' }}>
          Découvrez le<br />Sénégal<br />Authentique
        </h1>
        <p className="text-white/90 text-lg mb-10">
          Vivez des expériences uniques avec des guides locaux passionnés
        </p>

        {/* Search bar */}
        <div className="bg-white rounded-2xl px-4 py-3 w-full max-w-3xl flex items-center gap-2 shadow-lg">
          {/* Destination */}
          <div className="flex-1 flex items-start gap-2.5 px-3 border-r border-gray-200 py-1">
            <MapPin className="w-5 h-5 text-blue-500 mt-0.5 shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-gray-900 mb-0.5">Destination</p>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Où allez-vous ?"
                className="text-sm text-gray-600 bg-transparent outline-none w-full placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* Date */}
          <div className="flex-1 flex items-start gap-2.5 px-3 border-r border-gray-200 py-1">
            <Calendar className="w-5 h-5 text-blue-500 mt-0.5 shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-gray-900 mb-0.5">Date</p>
              <input
                type="date"
                className="text-sm text-gray-400 bg-transparent outline-none w-full"
              />
            </div>
          </div>

          {/* Voyageurs */}
          <div className="flex-1 flex items-start gap-2.5 px-3 py-1">
            <Users className="w-5 h-5 text-blue-500 mt-0.5 shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-gray-900 mb-0.5">Voyageurs</p>
              <input
                type="number"
                min={1}
                placeholder="Nombre"
                className="text-sm text-gray-600 bg-transparent outline-none w-full placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* Search button */}
          <button
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-xl flex items-center gap-2 transition-colors shrink-0"
          >
            <Search className="w-4 h-4" />
            Rechercher
          </button>
        </div>
      </div>
    </section>
  )
}
