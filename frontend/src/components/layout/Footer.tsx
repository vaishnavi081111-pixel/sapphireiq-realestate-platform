
import { Link } from 'react-router-dom'
import { Building2, Mail, MapPin, Phone } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="mb-4 flex items-center gap-2 text-white">
            <Building2 className="h-8 w-8 text-blue-400" />
            <span className="text-xl font-bold">
              Sapphire<span className="text-blue-400">IQ</span>
            </span>
          </div>
          <p className="max-w-xs text-sm leading-7 text-slate-400">
            Discover properties, explore opportunities and find a place
            that feels like home with SapphireIQ RealEstate.
          </p>
        </div>

        <div>
          <h3 className="mb-5 font-semibold text-white">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/properties" className="hover:text-white">Properties</Link></li>
            <li><Link to="/about" className="hover:text-white">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 font-semibold text-white">Account</h3>
          <ul className="space-y-3 text-sm">
            <li><Link to="/login" className="hover:text-white">Login</Link></li>
            <li><Link to="/register" className="hover:text-white">Create Account</Link></li>
            <li><Link to="/dashboard" className="hover:text-white">Dashboard</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 font-semibold text-white">Contact Information</h3>
          <ul className="space-y-4 text-sm text-slate-400">
            <li className="flex items-center gap-3">
              <MapPin size={18} className="shrink-0 text-blue-400" />
              Nagpur, Maharashtra, India
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="shrink-0 text-blue-400" />
              <span>Contact us through our website</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="shrink-0 text-blue-400" />
              <span>Contact details coming soon</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 px-5 py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} SapphireIQ RealEstate. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
