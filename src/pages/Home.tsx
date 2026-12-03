import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Phone,
  Mail,
  CheckCircle2,
  Ruler,
  Sparkles,
  ShieldCheck,
  Clock,
  Home as HomeIcon,
  Building2,
  Store,
  ImagePlus,
  X,
  MessageCircle,
} from 'lucide-react';
import Reviews from '@/components/Reviews';

const services = [
  {
    icon: HomeIcon,
    title: 'Gypsum Ceilings',
    text: 'Smooth, seamless boards shaped into trays, layers and drops — the cleanest finish for living rooms and bedrooms.',
  },
  {
    icon: Building2,
    title: 'PVC & Panel Ceilings',
    text: 'Durable, low-maintenance PVC panels for kitchens, bathrooms and commercial spaces with a neat, modern finish.',
  },
  {
    icon: Store,
    title: 'Grid Ceilings',
    text: 'Practical mineral-fibre grid ceilings with panel lights for offices, shops, clinics and showrooms.',
  },
  {
    icon: Sparkles,
    title: 'Cove & LED Lighting',
    text: 'Hidden cove strips, profile lights and spotlights planned alongside your ceiling for a glowing finish.',
  },
  {
    icon: Ruler,
    title: 'Design Consultation',
    text: 'Free site visit, measurement and 3D-style design suggestions matched to your room and budget.',
  },
];

const processSteps = [
  {
    step: '01',
    title: 'Free Site Visit',
    text: 'We measure your space, discuss styles and share design options with clear pricing.',
  },
  {
    step: '02',
    title: 'Design & Quote',
    text: 'You choose a design and lighting plan. We confirm materials, timeline and final quote.',
  },
  {
    step: '03',
    title: 'Clean Installation',
    text: 'Our crew completes framing, boarding, finishing and painting — on schedule and dust-managed.',
  },
  {
    step: '04',
    title: 'Final Walkthrough',
    text: 'We inspect every joint and light with you, then walk you through the finished space before handover.',
  },
];

// Keep only figures that are true for your business.
const stats = [
  { value: '500+', label: 'Ceilings Completed' },
  { value: '15 yrs', label: 'Experience' },
  { value: '4.8★', label: 'Customer Rating' },
  { value: 'FREE', label: 'Site Visit & Quote' },
];

const highlights = [
  { icon: ShieldCheck, label: 'Insured, trained crew' },
  { icon: Clock, label: 'On-time completion' },
  { icon: Sparkles, label: 'Premium finishes' },
];

const WHATSAPP_NUMBER = '919841404518';
const BUSINESS_EMAIL = 'cloudsdecorators@gmail.com';
const MAX_PHOTOS = 5;

const inputClass =
  'mt-1.5 w-full rounded-xl border border-brand-200 bg-brand-50/40 px-4 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-brand-500 focus:bg-white';
const labelClass = 'text-xs font-bold uppercase tracking-wide text-brand-800';
const headingClass = 'text-3xl font-extrabold tracking-tight text-brand-900 sm:text-4xl';
const eyebrowClass = 'text-xs font-bold uppercase tracking-widest text-brand-500';

type SelectedPhoto = { file: File; preview: string };

export default function Home() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [photos, setPhotos] = useState<SelectedPhoto[]>([]);
  const [links, setLinks] = useState<{ whatsapp: string; gmail: string | null } | null>(null);

  const update =
    (field: keyof typeof form) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = e.target;
      setForm((f) => ({ ...f, [field]: value }));
    };

  function handlePhotos(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []).slice(0, MAX_PHOTOS - photos.length);
    const next = files.map((file) => ({ file, preview: URL.createObjectURL(file) }));
    setPhotos((prev) => [...prev, ...next]);
    e.target.value = '';
  }

  function removePhoto(index: number) {
    URL.revokeObjectURL(photos[index].preview);
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const name = form.name.trim();
    const phone = form.phone.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    const body = [
      'New Free Quote Request — Clouds Decorators',
      '',
      `Name: ${name}`,
      `Phone: ${phone}`,
      ...(email ? [`Email: ${email}`] : []),
      `Space Details: ${message}`,
      ...(photos.length ? ['', `I have ${photos.length} photo(s) to attach.`] : []),
    ].join('\n');

    const whatsapp = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(body)}`;
    const gmail = email
      ? `https://mail.google.com/mail/?view=cm&fs=1&to=${BUSINESS_EMAIL}&su=${encodeURIComponent(
          `Free Quote Request from ${name} (${phone})`,
        )}&body=${encodeURIComponent(body)}`
      : null;

    window.open(whatsapp, '_blank', 'noopener,noreferrer');
    setLinks({ whatsapp, gmail });
  }

  function resetForm() {
    photos.forEach((p) => URL.revokeObjectURL(p.preview));
    setPhotos([]);
    setForm({ name: '', phone: '', email: '', message: '' });
    setLinks(null);
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-700 to-brand-500 pb-20 pt-32 text-white lg:pb-28 lg:pt-40">
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="anim-fade-up inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-100">
              <Sparkles size={13} />
              False Ceiling Specialists
            </span>
            <h1 className="anim-fade-up delay-1 mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Ceilings that lift the whole room.
            </h1>
            <p className="anim-fade-up delay-2 mt-5 max-w-lg text-lg leading-relaxed text-brand-100">
              Clouds Decorators designs and installs gypsum, PVC, panel and grid false ceilings
              with designer lighting — for homes, offices and shops.
            </p>
            <div className="anim-fade-up delay-3 mt-8 flex flex-wrap gap-4">
              <Link
                to="/gallery"
                className="flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-brand-700 hover:bg-brand-50"
              >
                View Our Designs
                <ArrowRight size={16} />
              </Link>
              <a
                href="#get-quote"
                className="rounded-full border border-white/40 px-7 py-3.5 text-sm font-bold text-white hover:bg-white/10"
              >
                Get a Free Quote
              </a>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3">
              {highlights.map((h) => (
                <li key={h.label} className="flex items-center gap-2 text-sm text-brand-100">
                  <h.icon size={16} />
                  {h.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-white/10 p-3 shadow-2xl ring-1 ring-white/20">
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src="/WhatsApp_Image_2026-12-02_at_10.45.53_PM_(1).jpeg"
                alt="Layered false ceiling with cove lighting in a finished living room"
                className="h-[340px] w-full object-cover sm:h-[390px]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-900/85 to-transparent px-5 pb-5 pt-16">
                <p className="text-sm font-bold">Layered tray ceiling with cove lighting</p>
                <p className="mt-1 text-xs text-brand-100">A Clouds Decorators project</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-brand-100 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 py-12 text-center md:grid-cols-4 lg:px-8">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-3xl font-extrabold text-brand-600">{s.value}</p>
              <p className="mt-1 text-sm text-slate-600">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className={eyebrowClass}>What We Do</span>
            <h2 className={`mt-3 ${headingClass}`}>Every type of false ceiling, done right</h2>
            <p className="mt-4 text-slate-600">
              From a single bedroom to a full office floor — one team, one clean finish.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="rounded-2xl border border-brand-100 p-7">
                <s.icon size={22} className="text-brand-600" />
                <h3 className="mt-4 text-lg font-bold text-brand-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-brand-50/50 py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-center">
            <span className={eyebrowClass}>How It Works</span>
            <h2 className={`mt-3 ${headingClass}`}>Simple from first call to final coat</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {processSteps.map((p) => (
              <div key={p.step} className="rounded-2xl bg-white p-6">
                <p className="text-3xl font-extrabold text-brand-500">{p.step}</p>
                <h3 className="mt-3 font-bold text-brand-900">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-700"
            >
              Browse Ceiling Designs
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <Reviews />

      {/* Contact / Quote */}
      <section id="get-quote" className="scroll-mt-20 bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <div>
            <span className={eyebrowClass}>Free Quote</span>
            <h2 className={`mt-3 ${headingClass}`}>Tell us about your space</h2>
            <p className="mt-4 text-slate-600">
              Fill in your details, then press Send in WhatsApp (or Gmail). We'll connect with you
              soon.
            </p>
            <div className="mt-6 space-y-3 text-sm font-semibold text-brand-800">
              <a href="tel:+919841404518" className="flex items-center gap-2">
                <Phone size={16} />
                +91 98414 04518
              </a>
              <a href={`mailto:${BUSINESS_EMAIL}`} className="flex items-center gap-2">
                <Mail size={16} />
                {BUSINESS_EMAIL}
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-brand-100 p-6 sm:p-8">
            {links ? (
              <div className="text-center">
                <CheckCircle2 size={48} className="mx-auto text-green-500" />
                <h3 className="mt-4 text-lg font-bold text-brand-900">Almost done!</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Your message is not sent until you press Send in WhatsApp or Gmail.
                  {photos.length > 0 && ' Attach your room photos there first.'}
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <a
                    href={links.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-green-600 px-5 py-2.5 text-sm font-bold text-white"
                  >
                    <MessageCircle size={16} />
                    Open WhatsApp
                  </a>
                  {links.gmail && (
                    <a
                      href={links.gmail}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white"
                    >
                      <Mail size={16} />
                      Open Gmail
                    </a>
                  )}
                </div>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-5 text-sm font-semibold text-brand-600 underline"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelClass}>Name *</label>
                    <input id="name" required value={form.name} onChange={update('name')} className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="phone" className={labelClass}>Phone *</label>
                    <input id="phone" type="tel" required value={form.phone} onChange={update('phone')} className={inputClass} />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className={labelClass}>Email (optional)</label>
                  <input id="email" type="email" value={form.email} onChange={update('email')} placeholder="you@gmail.com" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="message" className={labelClass}>About your space *</label>
                  <textarea
                    id="message"
                    required
                    rows={3}
                    value={form.message}
                    onChange={update('message')}
                    placeholder="e.g. 14x12 ft living room, tray ceiling with cove lighting"
                    className={inputClass}
                  />
                </div>

                <div>
                  <p className={labelClass}>Room / ceiling photos (optional, up to 5)</p>
                  {photos.length < MAX_PHOTOS && (
                    <label className="mt-1.5 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-brand-200 px-4 py-3 text-sm text-brand-700">
                      <ImagePlus size={16} />
                      Choose photos
                      <input type="file" accept="image/*" multiple onChange={handlePhotos} className="sr-only" />
                    </label>
                  )}
                  {photos.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {photos.map((p, idx) => (
                        <div key={p.preview} className="relative h-16 w-16">
                          <img src={p.preview} alt={p.file.name} className="h-full w-full rounded-lg object-cover" />
                          <button
                            type="button"
                            onClick={() => removePhoto(idx)}
                            aria-label="Remove photo"
                            className="absolute right-0.5 top-0.5 rounded-full bg-black/70 p-0.5 text-white"
                          >
                            <X size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  <p className="mt-2 text-xs text-slate-500">
                    Photos are not sent automatically. Please attach them in WhatsApp or Gmail.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-brand-600 py-3 text-sm font-bold text-white hover:bg-brand-700"
                >
                  Request Free Quote
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}