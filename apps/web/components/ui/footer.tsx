import Link from 'next/link'
import { Instagram, Facebook, Linkedin, Youtube, Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Business Info */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">EG Sound and Lighting</h3>
            <p className="text-gray-400 mb-4">Premium Audio/Visual Solutions</p>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>123 Professional Drive, Audio City, AC 12345</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>info@egsoundlighting.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links - Company */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/about" className="hover:text-neon-green transition">About Us</Link></li>
              <li><Link href="/equipment-services" className="hover:text-neon-green transition">Services</Link></li>
              <li><Link href="/equipment" className="hover:text-neon-green transition">Equipment</Link></li>
              <li><Link href="/contact" className="hover:text-neon-green transition">Contact</Link></li>
            </ul>
          </div>

          {/* Quick Links - Support */}
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/faq" className="hover:text-neon-green transition">FAQ</Link></li>
              <li><Link href="/rental-terms" className="hover:text-neon-green transition">Rental Terms</Link></li>
              <li><Link href="/shipping" className="hover:text-neon-green transition">Shipping</Link></li>
              <li><Link href="/returns" className="hover:text-neon-green transition">Returns</Link></li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-white font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/egsoundlighting"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-neon-cyan transition"
                aria-label="Instagram"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a
                href="https://facebook.com/egsoundlighting"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-neon-cyan transition"
                aria-label="Facebook"
              >
                <Facebook className="w-6 h-6" />
              </a>
              <a
                href="https://linkedin.com/company/egsoundlighting"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-neon-cyan transition"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="https://youtube.com/@egsoundlighting"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-neon-cyan transition"
                aria-label="YouTube"
              >
                <Youtube className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} EG Sound and Lighting. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/privacy" className="hover:text-neon-green transition">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-neon-green transition">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
