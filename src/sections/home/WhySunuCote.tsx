import { Star, Shield, Headphones, Sparkles } from 'lucide-react'

const features = [
  {
    icon: Star,
    title: 'Guides Certifiés',
    description: 'Tous nos guides sont certifiés et passionnés par leur métier',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-500',
  },
  {
    icon: Shield,
    title: 'Réservation Sécurisée',
    description: 'Paiement 100% sécurisé et annulation flexible',
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-500',
  },
  {
    icon: Headphones,
    title: 'Support 24/7',
    description: 'Une équipe disponible pour vous accompagner à tout moment',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-500',
  },
  {
    icon: Sparkles,
    title: 'Expériences Uniques',
    description: 'Découvrez le Sénégal hors des sentiers battus',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-500',
  },
]

export default function WhySunuCote() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Pourquoi SunuCôte ?</h2>
          <p className="text-gray-500">La meilleure façon de découvrir le Sénégal</p>
        </div>

        <div className="grid grid-cols-4 gap-8">
          {features.map(({ icon: Icon, title, description, iconBg, iconColor }) => (
            <div key={title} className="flex flex-col items-center text-center">
              <div className={`w-16 h-16 rounded-full ${iconBg} flex items-center justify-center mb-5`}>
                <Icon className={`w-7 h-7 ${iconColor}`} />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
