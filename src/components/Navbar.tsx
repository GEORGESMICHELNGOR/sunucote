import { Search, Heart, User } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/images/sunucote-logo.png"
            alt="SunuCôte"
            className="h-10 w-10 object-contain"
          />
          <span className="text-xl font-bold text-blue-600">SunuCôte</span>
        </Link>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            to="/rechercher"
            className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors"
          >
            Expériences
          </Link>
          <a href="#" className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors">
            Culture
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors">
            Aventures
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors">
            Gastronomie
          </a>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-4">
          <button className="text-gray-600 hover:text-gray-900 transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button className="text-gray-600 hover:text-gray-900 transition-colors">
            <Heart className="w-5 h-5" />
          </button>
          <button className="text-gray-600 hover:text-gray-900 transition-colors">
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </nav>
  )
}
