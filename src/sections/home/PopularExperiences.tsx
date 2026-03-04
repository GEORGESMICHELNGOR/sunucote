import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ExperienceCard from '../../components/ExperienceCard'
import { experiences } from '../../data/experiences'

export default function PopularExperiences() {
  return (
    <section className="py-12 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-1">Expériences Populaires</h2>
            <p className="text-gray-500 text-sm">Les meilleures aventures recommandées par nos voyageurs</p>
          </div>
          <Link
            to="/rechercher"
            className="flex items-center gap-1.5 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg px-4 py-2 hover:bg-gray-100 transition-colors whitespace-nowrap mt-1 shrink-0"
          >
            Voir tout
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 3×2 grid */}
        <div className="grid grid-cols-3 gap-5">
          {experiences.map((exp) => (
            <ExperienceCard key={exp.id} experience={exp} />
          ))}
        </div>
      </div>
    </section>
  )
}
