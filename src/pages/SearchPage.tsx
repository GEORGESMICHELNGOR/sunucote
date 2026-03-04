import { useState, useMemo } from 'react'
import { Search } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import FilterSidebar from '../sections/search/FilterSidebar'
import ExperienceCard from '../components/ExperienceCard'
import { experiences } from '../data/experiences'

const CATEGORY_MAP: Record<string, string> = {
  all: '',
  nature: 'Nature & Aventure',
  culture: 'Culture & Histoire',
  gastro: 'Gastronomie',
  sport: 'Sport & Détente',
  immersion: 'Immersion Locale',
}

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [maxPrice, setMaxPrice] = useState(100000)

  const filteredExperiences = useMemo(() => {
    return experiences.filter((exp) => {
      const q = searchQuery.toLowerCase()
      const matchesSearch =
        q === '' ||
        exp.title.toLowerCase().includes(q) ||
        exp.location.toLowerCase().includes(q) ||
        exp.category.toLowerCase().includes(q)

      const matchesCategory =
        selectedCategory === 'all' ||
        exp.category === CATEGORY_MAP[selectedCategory]

      const matchesPrice = exp.price <= maxPrice

      return matchesSearch && matchesCategory && matchesPrice
    })
  }, [searchQuery, selectedCategory, maxPrice])

  const handleReset = () => {
    setSearchQuery('')
    setSelectedCategory('all')
    setMaxPrice(100000)
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* Page title */}
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Rechercher une expérience</h1>

        {/* Search bar */}
        <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 mb-8 bg-white shadow-sm">
          <Search className="w-5 h-5 text-gray-400 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher par titre, lieu, description..."
            className="flex-1 outline-none text-sm text-gray-700 placeholder:text-gray-400 bg-transparent"
          />
        </div>

        {/* Content area */}
        <div className="flex gap-6 items-start">
          {/* Sidebar */}
          <FilterSidebar
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            maxPrice={maxPrice}
            onMaxPriceChange={setMaxPrice}
            onReset={handleReset}
          />

          {/* Results */}
          <div className="flex-1 min-w-0">
            <p className="text-gray-500 text-sm mb-5">
              {filteredExperiences.length} expérience{filteredExperiences.length !== 1 ? 's' : ''} trouvée{filteredExperiences.length !== 1 ? 's' : ''}
            </p>

            {filteredExperiences.length > 0 ? (
              <div className="grid grid-cols-3 gap-5">
                {filteredExperiences.map((exp) => (
                  <ExperienceCard key={exp.id} experience={exp} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-24 text-gray-400">
                <p className="text-lg font-medium">Aucune expérience trouvée</p>
                <p className="text-sm mt-1">Essayez de modifier vos filtres</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
