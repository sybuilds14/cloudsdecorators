import { useEffect, useState } from 'react';
import { Star, Quote, PenLine, X, CheckCircle2, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export interface ReviewItem {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  created_at?: string;
}

const DEFAULT_REVIEWS: ReviewItem[] = [
  {
    id: 'priya-s',
    name: 'Priya S',
    role: 'Homeowner, Chennai',
    rating: 5,
    text: 'The team understood exactly what we wanted and the cove lighting made our living room feel completely new.',
  },
  {
    id: 'arun-k',
    name: 'Arun K',
    role: 'Residential project',
    rating: 5,
    text: 'Clean work, clear communication and a beautiful finish. They helped us choose a ceiling that suited the room perfectly.',
  },
  {
    id: 'meena-r',
    name: 'Meena R',
    role: 'Homeowner, Saligramam',
    rating: 5,
    text: 'From measurement to installation, everything felt organised. The final ceiling looks elegant in both day and night lighting.',
  },
];

export default function Reviews() {
  const [liveReviews, setLiveReviews] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function loadReviews() {
    const { data, error } = await supabase
      .from('reviews')
      .select('id, name, role, rating, text, created_at')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setLiveReviews(data);
    }
    setLoading(false);
  }

  useEffect(() => {
    loadReviews();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);

    const cleanName = name.trim();
    const cleanRole = role.trim() || 'Homeowner, Chennai';
    const cleanText = text.trim();

    const { error } = await supabase.from('reviews').insert({
      name: cleanName,
      role: cleanRole,
      rating,
      text: cleanText,
    });

    setSubmitting(false);

    if (error) {
      setSubmitError('Could not publish your review. Please try again.');
      return;
    }

    await loadReviews();
    setSubmitted(true);
  }

  function closeAndReset() {
    setModalOpen(false);
    setSubmitted(false);
    setSubmitError(null);
    setName('');
    setRole('');
    setText('');
    setRating(5);
    setHoveredRating(0);
  }

  const allReviews = [...liveReviews, ...DEFAULT_REVIEWS];

  return (
    <section id="reviews" className="scroll-mt-20 bg-brand-50/50 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-500">
            Customer Reviews
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-900 sm:text-4xl">
            Designed carefully. Finished beautifully.
          </h2>
          <p className="mt-4 text-slate-600">
            Homeowners choose us for thoughtful designs, clean installation and lighting that feels
            right in the room.
          </p>
        </div>

        {loading ? (
          <div className="mt-12 flex justify-center">
            <Loader2 size={28} className="animate-spin text-brand-600" />
          </div>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {allReviews.map((review) => (
              <div
                key={review.id}
                className="card-lift flex flex-col justify-between rounded-2xl border border-brand-100 bg-white p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-amber-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className={
                            i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                          }
                        />
                      ))}
                    </div>
                    <Quote size={24} className="text-brand-100" />
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-slate-600">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-brand-50 pt-4">
                  <p className="text-sm font-bold text-brand-900">{review.name}</p>
                  <p className="mt-0.5 text-xs font-medium text-brand-600">{review.role}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-6 py-3 text-sm font-bold text-brand-700 shadow-sm transition-all hover:border-brand-400 hover:bg-brand-50"
          >
            <PenLine size={16} />
            Add your review
          </button>
        </div>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={closeAndReset}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-white p-6 text-slate-900 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-brand-900">Share Your Experience</h3>
              <button
                type="button"
                onClick={closeAndReset}
                aria-label="Close review modal"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
              >
                <X size={16} />
              </button>
            </div>

            {submitted ? (
              <div className="py-6 text-center">
                <CheckCircle2 size={48} className="mx-auto text-green-500" />
                <h4 className="mt-4 text-lg font-bold text-brand-900">
                  Thank you for your feedback!
                </h4>
                <p className="mt-2 text-sm text-slate-600">
                  Your review is now live on our website!
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={closeAndReset}
                    className="w-full rounded-full bg-brand-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-700"
                  >
                    Back to website
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wide text-brand-800">
                    Your Rating *
                  </label>
                  <div className="mt-2 flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoveredRating(star)}
                        onMouseLeave={() => setHoveredRating(0)}
                        className="p-0.5 transition-transform hover:scale-110"
                      >
                        <Star
                          size={26}
                          className={
                            star <= (hoveredRating || rating)
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-300'
                          }
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="review-name"
                    className="text-xs font-bold uppercase tracking-wide text-brand-800"
                  >
                    Your Name *
                  </label>
                  <input
                    id="review-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Karthik M."
                    className="mt-1.5 w-full rounded-xl border border-brand-200 bg-brand-50/40 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="review-role"
                    className="text-xs font-bold uppercase tracking-wide text-brand-800"
                  >
                    Location or Project Type
                  </label>
                  <input
                    id="review-role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="e.g. Homeowner, Anna Nagar"
                    className="mt-1.5 w-full rounded-xl border border-brand-200 bg-brand-50/40 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="review-text"
                    className="text-xs font-bold uppercase tracking-wide text-brand-800"
                  >
                    Your Review *
                  </label>
                  <textarea
                    id="review-text"
                    required
                    rows={3}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Tell others about our ceiling design, finish, and team..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-brand-200 bg-brand-50/40 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:bg-white"
                  />
                </div>

                {submitError && (
                  <p className="text-xs font-semibold text-red-600">{submitError}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-700 disabled:opacity-60"
                >
                  {submitting && <Loader2 size={16} className="animate-spin" />}
                  {submitting ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}