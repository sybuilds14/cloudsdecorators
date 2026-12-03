import { Link } from 'react-router-dom';
import { Layers, Phone, Mail, MapPin, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-900 text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                <Layers size={20} />
              </span>
              <span className="text-lg font-bold">Clouds Decorators</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-brand-200">
              Designer false ceilings and lighting for homes, offices and shops.
              Crafted with clean finishes and honest timelines.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-300">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-brand-100 transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-brand-100 transition-colors hover:text-white">
                  Ceiling Gallery
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-300">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-brand-100">
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="text-brand-300" />
                <a href="tel:+919841404518" className="hover:text-white">+91 98414 04518</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="text-brand-300" />
                <a
                  href="https://google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  cloudsdecorators@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="mt-0.5 shrink-0 text-brand-300" />
                <span>No: 1, Kulasekran Street, Devaraj Nagar, Saligramam, Chennai - 600093</span>
              </li>
            </ul>
            <div className="mt-5 flex gap-3">
              <a
                href="https://www.facebook.com/cloudsdecorators.in/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://google.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Gmail"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-brand-300">
          © {new Date().getFullYear()} Clouds Decorators. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
