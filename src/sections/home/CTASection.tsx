import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function CTASection() {
  return (
    <section
      className="py-24 px-6"
      style={{
        background: 'linear-gradient(135deg, #0EA5E9 0%, #2563EB 55%, #D97706 100%)',
      }}
    >
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-white mb-5">
          Prêt pour l'aventure ?
        </h2>
        <p className="text-white/85 text-lg mb-10 leading-relaxed">
          Réservez dès maintenant votre prochaine expérience au Sénégal et<br />
          créez des souvenirs inoubliables
        </p>
        <Link
          to="/rechercher"
          className="inline-flex items-center gap-2 bg-white text-blue-600 font-semibold px-8 py-4 rounded-xl hover:bg-blue-50 transition-colors"
        >
          Explorer les expériences
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  )
}
