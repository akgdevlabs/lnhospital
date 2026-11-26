import Link from "next/link";
import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 mt-auto">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white">LN Hospital</h2>
            <p className="text-sm">
              Advance Care. Trusted Hands. Modern healthcare with compassion.
            </p>
            {/* Social Links */}
            <div className="flex gap-3 pt-2">
              <a
                href="https://www.instagram.com/laxminarayanhospital"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-800 rounded-full hover:bg-primary hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.facebook.com/laxminarayanhospital"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-800 rounded-full hover:bg-primary hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/departments" className="hover:text-primary transition-colors">Departments</Link></li>
              <li><Link href="/doctors" className="hover:text-primary transition-colors">Our Doctors</Link></li>
              <li><Link href="/news" className="hover:text-primary transition-colors">Health News</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Contact Info</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>Khare Complex, Sangam Gali Gudri Chowk, Ambikapur - 497001</span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>+91 83059 60517</span>
              </li>
              <li className="flex gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span>care@lnhospital.com</span>
              </li>
            </ul>
          </div>

          {/* Emergency */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Emergency</h3>
            <div className="bg-primary/20 p-4 rounded-xl border border-primary/30">
              <p className="text-sm mb-2">Available 24/7 for emergencies</p>
              <p className="text-xl font-bold text-white">+91 83059 60517</p>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-12 pt-6 text-center text-sm">
          <p>© {new Date().getFullYear()} Lakshmi Narayan Hospital. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}