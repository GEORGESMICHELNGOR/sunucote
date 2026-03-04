import { X } from 'lucide-react'

const filterCategories = [
  { emoji: '🌍', label: 'Toutes les expériences', id: 'all' },
  { emoji: '🏔️', label: 'Nature & Aventure', id: 'nature' },
  { emoji: '🎭', label: 'Culture & Histoire', id: 'culture' },
  { emoji: '🍲', label: 'Gastronomie', id: 'gastro' },
  { emoji: '🏄', label: 'Sport & Détente', id: 'sport' },
  { emoji: '🏘️', label: 'Immersion Locale', id: 'immersion' },
]

interface FilterSidebarProps {
  selectedCategory: string
  onCategoryChange: (id: string) => void
  maxPrice: number
  onMaxPriceChange: (price: number) => void
  onReset: () => void
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat('fr-FR').format(price)
}

export default function FilterSidebar({
  selectedCategory,
  onCategoryChange,
  maxPrice,
  onMaxPriceChange,
  onReset,
}: FilterSidebarProps) {
  return (
    <aside className="w-72 shrink-0">
      <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900 mb-5">Filtres</h2>

        {/* Categories */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Catégories</h3>
          <div className="flex flex-wrap gap-2">
            {filterCategories.map(({ emoji, label, id }) => (
              <button
                key={id}
                onClick={() => onCategoryChange(id)}
                className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full transition-colors ${
                  selectedCategory === id
                    ? 'bg-gray-900 text-white'
                    : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                <span>{emoji}</span>
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Price range */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Fourchette de prix</h3>
          <input
            type="range"
            min={0}
            max={100000}
            step={1000}
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(Number(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-2.5">
            <span>0 F CFA</span>
            <span>{formatPrice(maxPrice)} F CFA</span>
          </div>
        </div>

        {/* Reset */}
        <button
          onClick={onReset}
          className="w-full flex items-center justify-center gap-2 text-sm text-gray-600 border border-gray-200 rounded-lg py-2.5 hover:bg-gray-50 transition-colors"
        >
          <X className="w-4 h-4" />
          Réinitialiser les filtres
        </button>
      </div>
    </aside>
  )
}
