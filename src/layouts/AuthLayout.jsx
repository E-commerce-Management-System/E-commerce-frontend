export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex bg-slate-50 font-sans">
      {/* Brand panel */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div className="relative z-10 flex flex-col justify-between p-12 text-white">
          <div className="text-xl font-bold tracking-tight">Ecommerce Console</div>

          <div>
            <h2 className="text-3xl font-bold leading-tight mb-6">
              One system for catalog, orders, and revenue.
            </h2>
            <ul className="space-y-3 text-brand-50/90 text-sm">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                Real-time inventory and order tracking
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                Role-based access for your whole team
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                Reports built for daily decisions
              </li>
            </ul>
          </div>

          <div className="text-xs text-brand-50/60">© {new Date().getFullYear()} Ecommerce Console</div>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </div>
  );
}