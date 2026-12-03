import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Phone, Share2, Copy, Check } from 'lucide-react';

const SITE_URL = `https://${'cloudsdecorators'}.pages.dev`;
const SHARE_TEXT =
  'Check out Clouds Decorators — False Ceiling & Designer Lighting Specialists in Chennai!';

const encodedUrl = encodeURIComponent(SITE_URL);
const encodedText = encodeURIComponent(`${SHARE_TEXT} ${SITE_URL}`);

const sharePlatforms = [
  { name: 'WhatsApp', href: `https://wa.me/?text=${encodedText}`, color: 'bg-green-600' },
  {
    name: 'Facebook',
    href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    color: 'bg-blue-600',
  },
  {
    name: 'X (Twitter)',
    href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(SHARE_TEXT)}&url=${encodedUrl}`,
    color: 'bg-slate-800',
  },
  {
    name: 'Email',
    href: `mailto:?subject=${encodeURIComponent('Clouds Decorators')}&body=${encodedText}`,
    color: 'bg-brand-600',
  },
];

async function copyText(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    return false;
  }
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [status, setStatus] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const solid = scrolled || open;

  function goToReviews() {
    setOpen(false);
    const scroll = () =>
      document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' });
    if (location.pathname === '/') {
      scroll();
    } else {
      navigate('/');
      setTimeout(scroll, 150);
    }
  }

  async function handleCopy() {
    const ok = await copyText(SITE_URL);
    setStatus(ok ? 'Link copied!' : `Copy this link: ${SITE_URL}`);
  }

  async function handleInstagram() {
    window.open('https://www.instagram.com/', '_blank', 'noopener,noreferrer');
    const ok = await copyText(SITE_URL);
    setStatus(ok ? 'Link copied! Paste it in Instagram.' : `Copy this link: ${SITE_URL}`);
  }

  function openShare() {
    setOpen(false);
    setStatus('');
    setShareOpen(true);
  }

  const desktopLink = (active: boolean) =>
    `text-sm font-semibold ${
      solid
        ? active
          ? 'text-brand-600'
          : 'text-brand-900 hover:text-brand-600'
        : active
          ? 'text-white underline underline-offset-8'
          : 'text-white/85 hover:text-white'
    }`;

  const mobileLink = (active: boolean) =>
    `block w-full rounded-lg px-3 py-3 text-left text-base font-semibold ${
      active ? 'bg-brand-50 text-brand-600' : 'text-brand-900 hover:bg-brand-50'
    }`;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          solid ? 'bg-white/95 shadow-soft backdrop-blur' : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <img
              src="/logo.jpeg"
              alt="Clouds Decorators logo"
              className="h-10 w-10 rounded-xl object-contain"
            />
            <span
              className={`text-lg font-bold tracking-tight ${solid ? 'text-brand-900' : 'text-white'}`}
            >
              Clouds Decorators
            </span>
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            <Link to="/" className={desktopLink(location.pathname === '/')}>
              Home
            </Link>
            <Link to="/gallery" className={desktopLink(location.pathname === '/gallery')}>
              Gallery
            </Link>
            <button type="button" onClick={goToReviews} className={desktopLink(false)}>
              Reviews
            </button>
            <a
              href="tel:+919841404518"
              className="flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
            >
              <Phone size={15} />
              Call Now
            </a>
            <button
              type="button"
              onClick={openShare}
              className="flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-2.5 text-sm font-semibold text-brand-800 hover:bg-brand-100"
            >
              <Share2 size={15} />
              Share
            </button>
          </div>

          <button
            type="button"
            className={`rounded-lg p-2 md:hidden ${solid ? 'text-brand-900' : 'text-white'}`}
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {open && (
          <div className="border-t border-brand-100 bg-white px-5 pb-5 pt-2 md:hidden">
            <Link to="/" className={mobileLink(location.pathname === '/')}>
              Home
            </Link>
            <Link to="/gallery" className={mobileLink(location.pathname === '/gallery')}>
              Gallery
            </Link>
            <button type="button" onClick={goToReviews} className={mobileLink(false)}>
              Reviews
            </button>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <a
                href="tel:+919841404518"
                className="flex items-center justify-center gap-2 rounded-full bg-brand-600 px-4 py-3 text-sm font-semibold text-white"
              >
                <Phone size={15} />
                Call Now
              </a>
              <button
                type="button"
                onClick={openShare}
                className="flex items-center justify-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-800"
              >
                <Share2 size={15} />
                Share
              </button>
            </div>
          </div>
        )}
      </header>

      {shareOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4"
          onClick={() => setShareOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-white p-6 text-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-brand-900">Share Clouds Decorators</h3>
              <button
                type="button"
                onClick={() => setShareOpen(false)}
                aria-label="Close"
                className="rounded-full bg-slate-100 p-2 text-slate-600"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {sharePlatforms.map((platform) => (
                <a
                  key={platform.name}
                  href={platform.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`rounded-xl px-4 py-3 text-center text-xs font-bold text-white ${platform.color}`}
                >
                  {platform.name}
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={handleInstagram}
              className="mt-3 w-full rounded-xl bg-pink-600 px-4 py-3 text-xs font-bold text-white"
            >
              Instagram (copy link and open)
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-brand-200 px-4 py-3 text-xs font-bold text-brand-800"
            >
              {status === 'Link copied!' ? <Check size={16} /> : <Copy size={16} />}
              Copy Link
            </button>
            {status && (
              <p role="status" className="mt-3 break-all text-center text-xs text-brand-700">
                {status}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}