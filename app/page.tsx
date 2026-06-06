export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6">
          For Freelancers &amp; Agencies
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Auto-generate invoices from{' '}
          <span className="text-[#58a6ff]">GitHub commits</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Connect GitHub or GitLab, set your hourly rates, and let us generate
          professional PDF invoices from your commit activity — automatically.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start for $15/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required to try. Cancel anytime.</p>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-3">🔗</div>
            <h3 className="font-semibold text-white mb-1">Connect your repos</h3>
            <p className="text-sm text-[#8b949e]">Link GitHub or GitLab repos and map them to clients and projects in seconds.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-3">⏱️</div>
            <h3 className="font-semibold text-white mb-1">Set hourly rates</h3>
            <p className="text-sm text-[#8b949e]">Define per-project or per-client rates. We calculate billable hours from commit timestamps.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-3">📄</div>
            <h3 className="font-semibold text-white mb-1">Generate PDF invoices</h3>
            <p className="text-sm text-[#8b949e]">One click to produce a professional, branded PDF invoice ready to send to your client.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$15</p>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-3 text-left mb-8">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Unlimited repos &amp; commits</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> GitHub &amp; GitLab integration</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> PDF invoice generation</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Client &amp; project dashboard</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Invoice history &amp; export</li>
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-5">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does commit-to-hours calculation work?</h3>
            <p className="text-sm text-[#8b949e]">We analyze commit timestamps within a session window (configurable, default 2 hours). Consecutive commits within the window are grouped into a work session and billed at your set hourly rate.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Which Git platforms are supported?</h3>
            <p className="text-sm text-[#8b949e]">GitHub and GitLab are fully supported via OAuth. Support for Bitbucket is on the roadmap.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel my subscription anytime?</h3>
            <p className="text-sm text-[#8b949e]">Yes. Cancel anytime from your billing portal with no questions asked. You keep access until the end of your billing period.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-sm text-[#6e7681]">
        &copy; {new Date().getFullYear()} Contractor Invoice Automator. All rights reserved.
      </footer>
    </main>
  )
}
