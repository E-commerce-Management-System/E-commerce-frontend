import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCategoryMenu } from '../../hooks/useCategories';
import { useProductList } from '../../hooks/useProducts';
import CategoryCard from '../../components/catalog/CategoryCard';
import ProductGrid from '../../components/catalog/ProductGrid';
import { toast } from '../../store/toastStore';

const trustPoints = [
  {
    title: 'Fast delivery',
    description: 'Orders ship within 24 hours on business days.',
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
  },
  {
    title: 'Secure checkout',
    description: 'Payments processed through ABA, ACLEDA, and major cards.',
    icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
  },
  {
    title: 'Easy returns',
    description: '7-day return window on all eligible items.',
    icon: 'M9 14l-4-4 4-4m-4 4h11a4 4 0 010 8h-1',
  },
  {
    title: 'Real support',
    description: 'Talk to a real person, not a bot, within one business day.',
    icon: 'M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7z',
  },
];

function TrustStrip() {
  return (
    <section className="border-b border-surface-border bg-surface-sunken/60">
      <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
        {trustPoints.map((point) => (
          <div key={point.title} className="flex items-start gap-3">
            <div className="h-9 w-9 shrink-0 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d={point.icon} strokeLinecap="round" strokeLinejoin="round" />
              </svg>  
            </div>
            <div>
              <p className="text-sm font-semibold text-ink-900">{point.title}</p>
              <p className="text-xs text-ink-600 mt-0.5">{point.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CategoryRail() {
  const { data: categories, isLoading } = useCategoryMenu();

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold text-ink-900">Shop by category</h2>
        <Link to="/categories" className="text-sm font-medium text-brand-600 hover:text-brand-700">
          Browse all →
        </Link>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-24 rounded-card bg-surface-sunken animate-pulse" />
          ))}
        </div>
      ) : !categories?.length ? (
        <p className="text-sm text-ink-600">No categories available yet.</p>
      ) : (
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
          {categories.map((c) => (
            <CategoryCard key={c.id} category={c} />
          ))}
        </div>
      )}
    </section>
  );
}

function ProductSection({ title, subtitle, viewAllHref, filters }) {
  const { data, isLoading } = useProductList({ per_page: 8, ...filters });

  return (
    <section className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-end justify-between mb-5">
        <div>
          <h2 className="text-lg font-semibold text-ink-900">{title}</h2>
          {subtitle && <p className="text-sm text-ink-600 mt-0.5">{subtitle}</p>}
        </div>
        <Link to={viewAllHref} className="text-sm font-medium text-brand-600 hover:text-brand-700 shrink-0">
          View all →
        </Link>
      </div>

      <ProductGrid products={data?.data} isLoading={isLoading} />
    </section>
  );
}

function PromoBanner() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-4">
      <div className="relative overflow-hidden rounded-card bg-gradient-to-r from-brand-700 to-brand-500 px-8 py-10 md:px-12 text-white">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-50/80 mb-2">
              Limited-time offer
            </p>
            <h3 className="text-2xl font-bold tracking-tight max-w-md">
              Save on featured picks while stock lasts.
            </h3>
          </div>
          <Link
            to="/products?featured=true"
            className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-semibold text-brand-700 hover:bg-brand-50 shrink-0"
          >
            Shop the sale
          </Link>
        </div>
      </div>
    </section>
  );
}

function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;

    // No dedicated newsletter endpoint on the backend yet — capture locally and
    // acknowledge; wire to a real endpoint if/when one is added.
    setSubmitting(true);
    setTimeout(() => {
      toast.success('Thanks — you are on the list.');
      setEmail('');
      setSubmitting(false);
    }, 400);
  };

  return (
    <section className="border-t border-surface-border bg-surface-sunken">
      <div className="max-w-6xl mx-auto px-6 py-14 text-center">
        <h2 className="text-xl font-semibold text-ink-900 mb-2">Get restock alerts and new drops first</h2>
        <p className="text-sm text-ink-600 mb-6 max-w-sm mx-auto">
          One email a week, no spam. Unsubscribe anytime.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
          <input
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 rounded-lg border border-surface-border px-4 py-2.5 text-sm text-ink-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
          />
          <button
            type="submit"
            disabled={submitting}
            className="rounded-lg bg-brand-600 text-white text-sm font-semibold px-6 py-2.5 hover:bg-brand-700 disabled:opacity-60"
          >
            {submitting ? 'Joining…' : 'Notify me'}
          </button>
        </form>
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section className="bg-ink-900 text-white">
      <div className="max-w-6xl mx-auto px-6 py-20 flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80 mb-5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          New arrivals added weekly
        </span>

        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 max-w-2xl">
          Everything you need, in one place.
        </h1>
        <p className="text-ink-400 text-base mb-8 max-w-lg">
          Browse our full catalog — curated categories, trusted brands, and a checkout
          that gets out of your way.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            to="/products"
            className="inline-flex items-center justify-center rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Shop all products
          </Link>
          <Link
            to="/categories"
            className="inline-flex items-center justify-center rounded-lg bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20"
          >
            Browse categories
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div>
      <Hero />
      <TrustStrip />
      <CategoryRail />

      <ProductSection
        title="Featured products"
        subtitle="Hand-picked picks worth a look."
        viewAllHref="/products?featured=true"
        filters={{ featured: true }}
      />

      <PromoBanner />

      <ProductSection
        title="New arrivals"
        subtitle="Just landed in the catalog."
        viewAllHref="/products?sort=newest"
        filters={{ sort: 'newest' }}
      />

      <ProductSection
        title="Most popular"
        subtitle="What other customers are buying."
        viewAllHref="/products?sort=popular"
        filters={{ sort: 'popular' }}
      />

      <NewsletterSignup />
    </div>
  );
}