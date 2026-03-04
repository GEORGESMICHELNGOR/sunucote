import { Link } from 'react-router-dom'

const categories = [
  { emoji: '🏔️', label: 'Nature & Aventure' },
  { emoji: '🎭', label: 'Culture & Histoire' },
  { emoji: '🍲', label: 'Gastronomie' },
  { emoji: '🏄', label: 'Sport & Détente' },
  { emoji: '🏘️', label: 'Immersion Locale' },
]

export default function CategorySection() {
  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Explorer par Catégorie</h2>
          <p className="text-gray-500">Choisissez votre style d'aventure</p>
        </div>

        <div className="grid grid-cols-5 gap-4">
          {categories.map(({ emoji, label }) => (
            <Link
              to="/rechercher"
              key={label}
              className="flex flex-col items-center justify-center gap-3 bg-white border border-gray-200 rounded-xl p-6 hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer text-center"
            >
              <span className="text-3xl">{emoji}</span>
              <span className="text-sm font-semibold text-gray-800">{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
