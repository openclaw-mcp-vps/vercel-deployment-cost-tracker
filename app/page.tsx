export default function Home() {
  const faqs = [
    {
      q: 'How does it connect to Vercel?',
      a: 'You provide a Vercel API token and we securely fetch your usage and billing data to calculate per-project costs and trends.'
    },
    {
      q: 'What counts as an "expensive function"?',
      a: 'We analyze invocation counts, execution duration, and GB-seconds to surface the serverless functions driving the most cost.'
    },
    {
      q: 'Can I cancel anytime?',
      a: 'Yes. Cancel anytime from your billing portal — no questions asked, no lock-in.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Cloud Cost Optimization
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Guessing Your{' '}
          <span className="text-[#58a6ff]">Vercel Bill</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Connect your Vercel account and instantly see which projects and functions are costing you the most — with actionable tips to cut your bill.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Tracking — $7/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">Cancel anytime &middot; 7-day free trial</p>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: '📊', title: 'Per-Project Costs', desc: 'Break down spending by project, function, and region.' },
            { icon: '🔍', title: 'Expensive Functions', desc: 'Pinpoint the serverless functions burning your budget.' },
            { icon: '💡', title: 'Optimization Tips', desc: 'Get concrete suggestions to reduce invocations and duration.' }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-2">{f.icon}</div>
              <h3 className="font-semibold text-white mb-1">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-xs uppercase tracking-widest text-[#58a6ff] mb-2">Pro Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$7</div>
          <p className="text-[#8b949e] text-sm mb-6">per month &middot; billed monthly</p>
          <ul className="text-sm text-left space-y-3 mb-8">
            {[
              'Unlimited Vercel projects',
              'Daily cost snapshots & trends',
              'Function-level cost breakdown',
              'Optimization recommendations',
              'Email cost alerts',
              '7-day free trial'
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get Started Free
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
              <p className="text-sm text-[#8b949e]">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#6e7681]">
        &copy; {new Date().getFullYear()} Vercel Cost Tracker &middot; Not affiliated with Vercel, Inc.
      </footer>
    </main>
  )
}
