import Link from "next/link";
import { Leaf, Camera, MessageCircle, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-hunter text-off-white py-12 border-t border-hunter/20 mt-auto">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand */}
        <div className="col-span-1 md:col-span-1">
          <Link href="/" className="flex items-center gap-3 group mb-4">
            {/* Inline SVG Logo */}
            <svg width="32" height="32" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
              <path d="M18 4 C12 4, 6 10, 6 18 C6 24, 10 30, 18 32 C26 30, 30 24, 30 18 C30 10, 24 4, 18 4 Z" fill="white" opacity="0.15" />
              <text x="8" y="25" fontFamily="Georgia, serif" fontSize="20" fontWeight="bold" fill="white">T</text>
              <text x="19" y="25" fontFamily="Georgia, serif" fontSize="20" fontWeight="bold" fill="#C4874A">D</text>
            </svg>
            <span className="font-serif text-2xl font-bold tracking-wide text-off-white group-hover:text-terracotta transition-colors">
              Tomáš Dolinský
            </span>
          </Link>
          <p className="text-sm text-off-white/80 leading-relaxed mb-6">
            Profesionálny návrh, realizácia a údržba záhrad. Vytváram priestor, v ktorom nájdete pokoj.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-off-white/80 hover:text-terracotta transition-colors">
              <Camera className="w-5 h-5" />
            </a>
            <a href="#" className="text-off-white/80 hover:text-terracotta transition-colors">
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-serif font-semibold text-lg mb-4 text-sage">Navigácia</h4>
          <ul className="space-y-3">
            <li><Link href="/" className="text-sm text-off-white/80 hover:text-terracotta transition-colors">Domov</Link></li>
            <li><Link href="/sluzby" className="text-sm text-off-white/80 hover:text-terracotta transition-colors">Služby</Link></li>
            <li><Link href="/realizacie" className="text-sm text-off-white/80 hover:text-terracotta transition-colors">Realizácie</Link></li>
            <li><Link href="/proces" className="text-sm text-off-white/80 hover:text-terracotta transition-colors">Proces</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-serif font-semibold text-lg mb-4 text-sage">Služby</h4>
          <ul className="space-y-3">
            <li className="text-sm text-off-white/80">Návrh záhrad</li>
            <li className="text-sm text-off-white/80">Realizácia na kľúč</li>
            <li className="text-sm text-off-white/80">Pravidelná údržba</li>
            <li className="text-sm text-off-white/80">Závlahové systémy</li>
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h4 className="font-serif font-semibold text-lg mb-4 text-sage">Kontakt</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-terracotta shrink-0" />
              <span className="text-sm text-off-white/80">Filipovo,<br/>Banskobystrický kraj</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-terracotta shrink-0" />
              <a href="tel:+421900000000" className="text-sm text-off-white/80 hover:text-terracotta transition-colors">+421 900 000 000</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-terracotta shrink-0" />
              <a href="mailto:info@tomaszahrady.sk" className="text-sm text-off-white/80 hover:text-terracotta transition-colors">info@tomaszahrady.sk</a>
            </li>
          </ul>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-12 pt-8 border-t border-off-white/10 text-center">
        <p className="text-xs text-off-white/60">
          © {new Date().getFullYear()} Tomáš Dolinský. Všetky práva vyhradené. Vytvorené s vášňou pre zeleň.
        </p>
      </div>
    </footer>
  );
}
