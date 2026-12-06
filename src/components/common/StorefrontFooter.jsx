export default function StorefrontFooter() {
  return (
    <footer className="border-t border-surface-border bg-surface mt-20">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-6 w-6 rounded-md bg-brand-600 flex items-center justify-center text-[10px] font-bold text-white">EC</div>
            <span className="font-semibold text-ink-900 text-sm">Ecommerce</span>
          </div>
          <p className="text-sm text-ink-600">Built for people who ship.</p>
        </div>

        {[
          { title: 'Shop', links: ['Products', 'Categories', 'Brands'] },
          { title: 'Account', links: ['Orders', 'Wishlist', 'Profile'] },
          { title: 'Support', links: ['Contact', 'Shipping', 'Returns'] },
        ].map((col) => (
          <div key={col.title}>
            <p className="text-sm font-semibold text-ink-900 mb-3">{col.title}</p>
            <ul className="space-y-2">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-ink-600 hover:text-ink-900">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-surface-border py-5 text-center text-xs text-ink-400">
        © {new Date().getFullYear()} Ecommerce. All rights reserved.
      </div>
    </footer>
  );
}