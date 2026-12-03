import { useEffect, useState } from 'react';
import { Lock, LogOut, Trash2, Star, Loader2, ShieldCheck } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { ReviewItem } from '@/components/Reviews';

export default function Admin() {
  const [session, setSession] = useState<unknown>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [email, setEmail] = useState('cloudsdecorators@gmail.com');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setCheckingAuth(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  async function fetchReviews() {
    setLoadingReviews(true);
    const { data } = await supabase
      .from('reviews')
      .select('id, name, role, rating, text, created_at')
      .order('created_at', { ascending: false });
    if (data) setReviews(data);
    setLoadingReviews(false);
  }

  useEffect(() => {
    if (session) fetchReviews();
  }, [session]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoggingIn(true);
    setAuthError('');

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    setLoggingIn(false);
    if (error) {
      setAuthError('Invalid admin email or password.');
    }
  }

  async function handleDelete(id: string) {
    const { error } = await supabase.from('reviews').delete().eq('id', id);
    if (!error) {
      setReviews((prev) => prev.filter((r) => r.id !== id));
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setPassword('');
  }

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-brand-50 pt-20">
        <Loader2 size={28} className="animate-spin text-brand-600" />
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-brand-900 px-5 pt-20">
        <div className="w-full max-w-sm rounded-3xl bg-white p-7 shadow-2xl">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
            <Lock size={22} />
          </div>
          <h1 className="mt-4 text-center text-xl font-bold text-brand-900">
            Clouds Decorators Admin
          </h1>
          <p className="mt-1 text-center text-xs text-slate-500">
            Private review moderation dashboard
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="text-xs font-bold uppercase tracking-wide text-brand-800">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-brand-200 bg-brand-50/40 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wide text-brand-800">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="mt-1.5 w-full rounded-xl border border-brand-200 bg-brand-50/40 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:bg-white"
              />
            </div>

            {authError && (
              <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 py-3 text-sm font-bold text-white hover:bg-brand-700 disabled:opacity-60"
            >
              {loggingIn && <Loader2 size={16} className="animate-spin" />}
              {loggingIn ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-50/50 pb-20 pt-28">
      <div className="mx-auto max-w-4xl px-5">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-brand-900 p-6 text-white shadow-lg">
          <div className="flex items-center gap-3">
            <ShieldCheck size={24} className="text-brand-300" />
            <div>
              <h1 className="text-lg font-bold">Manage Customer Reviews</h1>
              <p className="text-xs text-brand-200">
                Deleting a review here removes it permanently for all visitors.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white/20"
          >
            <LogOut size={14} />
            Log Out
          </button>
        </div>

        <div className="mt-8 space-y-4">
          {loadingReviews ? (
            <div className="flex justify-center py-12">
              <Loader2 size={28} className="animate-spin text-brand-600" />
            </div>
          ) : reviews.length === 0 ? (
            <div className="rounded-2xl border border-brand-100 bg-white p-8 text-center text-sm text-slate-500">
              No customer-submitted reviews in the database yet.
            </div>
          ) : (
            reviews.map((review) => (
              <div
                key={review.id}
                className="flex items-start justify-between gap-4 rounded-2xl border border-brand-100 bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={15}
                        className={
                          i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                        }
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-slate-700">&ldquo;{review.text}&rdquo;</p>
                  <p className="mt-3 text-xs font-bold text-brand-900">
                    {review.name} <span className="font-normal text-brand-600">• {review.role}</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleDelete(review.id)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-red-50 px-3.5 py-2 text-xs font-bold text-red-600 transition-colors hover:bg-red-600 hover:text-white"
                >
                  <Trash2 size={14} />
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
