import { Facebook, Instagram, Twitter, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand column */}
          <div className="col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-3">
              <img
                src="/images/sunucote-logo.png"
                alt="SunuCôte"
                className="h-8 w-8 object-contain"
              />
              <span className="text-lg font-bold text-blue-600">SunuCôte</span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-4">
              Découvrez le Sénégal authentique à travers des expériences uniques et inoubliables.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="text-gray-500 hover:text-gray-800 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-gray-800 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-gray-800 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-gray-800 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Expériences */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Expériences</h4>
            <ul className="space-y-2">
              {['Nature & Aventure', 'Culture & Histoire', 'Gastronomie', 'Sport & Détente'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-500 hover:text-gray-800 text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Support</h4>
            <ul className="space-y-2">
              {["Centre d'aide", 'Conditions générales', 'Politique de confidentialité', 'Devenir guide'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-500 hover:text-gray-800 text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>Dakar, Sénégal</li>
              <li>+221 33 XXX XX XX</li>
              <li>contact@sunucote.sn</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-200 mt-10 pt-6 text-center">
          <p className="text-gray-500 text-sm">© 2026 SunuCôte. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
