import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';

type Design = {
  title: string;
  description: string;
  image: string;
  alt: string;
};

const designs: Design[] = [
  {
    title: 'Circular Cove with Soft Lighting',
    description:
      'A rounded centre feature with warm concealed lighting and neatly placed spotlights, bringing a polished finish to this kitchen ceiling.',
    image: '/WhatsApp_Image_2026-12-02_at_10.20.40_PM_(1).jpeg',
    alt: 'Circular false ceiling with warm cove lighting and spotlights above a kitchen',
  },
  {
    title: 'Layered Living Room Tray',
    description:
      'A generous double-layer tray ceiling with a soft perimeter glow and recessed lights, designed to frame the living room beautifully.',
    image: '/WhatsApp_Image_2026-12-02_at_10.45.53_PM_(1).jpeg',
    alt: 'Layered white false ceiling with cove lighting in a living room',
  },
  {
    title: 'Sculpted Feature Ceiling',
    description:
      'A bold layered centrepiece with a warm illuminated border, showing how colour, depth and lighting can create a memorable focal point.',
    image: '/WhatsApp_Image_2026-12-02_at_10.45.53_PM_(2).jpeg',
    alt: 'Sculpted layered false ceiling with warm lighting and a coloured centre feature',
  },
  {
    title: 'Bedroom Tray with Fan Lighting',
    description:
      'A clean recessed tray around the fan with evenly spaced spotlights and a soft hidden glow for a calm, finished bedroom.',
    image: '/WhatsApp_Image_2026-12-02_at_10.45.54_PM.jpeg',
    alt: 'Recessed tray false ceiling with fan and spotlights in a bedroom',
  },
  {
    title: 'Luxury Cove with Feature Light',
    description:
      'A deep ceiling recess outlined with warm cove lighting and a statement centre light, adding a premium feel to the room.',
    image: '/WhatsApp_Image_2026-12-02_at_10.45.54_PM_(1).jpeg',
    alt: 'Dark layered false ceiling with warm cove lighting and a crystal feature light',
  },
];

export default function Gallery() {
  return (
    <div>
      {/* Page header */}
      <section className="bg-brand-900 pt-32 pb-16 text-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-300">
            Our Work
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Project Gallery
          </h1>
          <p className="mt-4 max-w-2xl text-base text-brand-100 sm:text-lg">
            Real false ceiling installations completed by Clouds Decorators.
          </p>
        </div>
      </section>

      {/* Real photos & captions */}
      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {designs.map((item) => (
              <div
                key={item.title}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h2 className="text-lg font-bold text-brand-900">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-3xl bg-brand-900 p-8 text-center text-white sm:p-12">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Want a ceiling like this for your space?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-brand-100 sm:text-base">
              Book a free site visit and quote with Clouds Decorators today.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <a
                href="tel:+919841404518"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-900 transition-colors hover:bg-brand-50"
              >
                <Phone size={16} />
                Call Now
              </a>
              <Link
                to="/"
                className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
