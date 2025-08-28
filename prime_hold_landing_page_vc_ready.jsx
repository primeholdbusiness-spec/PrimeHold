import React from "react";

// PrimeHold Landing Page
// Single-file React component (Tailwind CSS required)
// - Use as a page in Next.js or any React app with Tailwind configured.
// - Replace placeholder images and form endpoints with real assets when ready.

export default function PrimeHoldLanding() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-sky-400 rounded flex items-center justify-center text-white font-bold">PH</div>
            <div>
              <h1 className="text-lg font-semibold">PrimeHold</h1>
              <p className="text-xs text-slate-500">AI-driven rent collection for letting agencies</p>
            </div>
          </div>
          <nav className="flex items-center gap-6">
            <a href="#product" className="text-sm hover:underline">Product</a>
            <a href="#pricing" className="text-sm hover:underline">Pricing</a>
            <a href="#kpis" className="text-sm hover:underline">KPIs</a>
            <a href="#pilot" className="text-sm hover:underline">Pilot</a>
            <a href="#contact" className="px-4 py-2 bg-slate-900 text-white rounded text-sm">Request Demo</a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-4xl font-extrabold leading-tight">Rent collection, automated.<span className="text-indigo-600"> </span></h2>
            <p className="mt-4 text-lg text-slate-600">PrimeHold is the UK’s AI-first rent collection platform built for letting agencies. Reduce arrears, cut admin time, and reconcile payments automatically.</p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a href="#pilot" className="inline-flex items-center justify-center px-6 py-3 bg-indigo-600 text-white rounded shadow-sm text-sm">Start a 14-day pilot</a>
              <a href="#pricing" className="inline-flex items-center justify-center px-6 py-3 border border-slate-300 rounded text-sm">View pricing</a>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="bg-white p-4 rounded shadow-sm">
                <p className="text-xs text-slate-400">On-time collections</p>
                <p className="mt-2 text-xl font-semibold">98.5%</p>
              </div>
              <div className="bg-white p-4 rounded shadow-sm">
                <p className="text-xs text-slate-400">Avg hours saved / branch</p>
                <p className="mt-2 text-xl font-semibold">12 hrs/mo</p>
              </div>
              <div className="bg-white p-4 rounded shadow-sm">
                <p className="text-xs text-slate-400">Pilot time-to-live</p>
                <p className="mt-2 text-xl font-semibold">24 hrs</p>
              </div>
              <div className="bg-white p-4 rounded shadow-sm">
                <p className="text-xs text-slate-400">Transparent pricing</p>
                <p className="mt-2 text-xl font-semibold">£1–£5 / property</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-white to-slate-50 p-6 rounded-lg shadow-lg">
            <div className="border border-slate-100 rounded-lg p-4 bg-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400">Portfolio</p>
                  <p className="text-2xl font-semibold">250 properties</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400">Monthly revenue</p>
                  <p className="text-2xl font-semibold">£625</p>
                </div>
              </div>

              <div className="mt-6">
                <div className="w-full h-2 bg-slate-100 rounded">
                  <div className="w-[78%] h-2 bg-indigo-600 rounded"></div>
                </div>
                <p className="mt-3 text-sm text-slate-500">98.5% collected within +5 days. Arrears Copilot active: 12 plans set.</p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <button className="px-3 py-2 text-sm border border-slate-200 rounded">Export report</button>
                <button className="px-3 py-2 text-sm bg-indigo-600 text-white rounded">View arrears</button>
              </div>
            </div>

            <div className="mt-6 text-sm text-slate-500">*Demo dashboard – data simulated</div>
          </div>
        </section>

        {/* Product Details */}
        <section id="product" className="border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded shadow-sm">
                <h3 className="text-lg font-semibold">Automated Payments</h3>
                <p className="mt-2 text-slate-600">Direct Debit and Open Banking integrations for instant payments and reliable recurring collections. Payments processed via FCA-authorised partners. We do not custody client funds.</p>
              </div>

              <div className="bg-white p-6 rounded shadow-sm">
                <h3 className="text-lg font-semibold">Smart Reconciliation</h3>
                <p className="mt-2 text-slate-600">Virtual tenancy references and intelligent matching remove manual ledger reconciliation. Exportable audit-ready ledgers for client money reconciliation and CMP.</p>
              </div>

              <div className="bg-white p-6 rounded shadow-sm">
                <h3 className="text-lg font-semibold">Arrears Copilot</h3>
                <p className="mt-2 text-slate-600">AI-assisted arrears workflows: affordability signals, suggested payment plans, timestamped communications, and evidence packs ready for legal hand-off if needed.</p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded shadow-sm">
                <h4 className="font-semibold">Compliance & Security</h4>
                <ul className="mt-3 text-slate-600 list-disc list-inside">
                  <li>FCA-regulated payment partners</li>
                  <li>UK GDPR & ICO-aligned data practices</li>
                  <li>PCI scope reduction via processors</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded shadow-sm">
                <h4 className="font-semibold">Integrations</h4>
                <p className="mt-2 text-slate-600">CSV imports, APIs for Alto / Jupix / Reapit, Xero export, and tenancy management platforms. Fast onboarding and minimal disruption to workflow.</p>
              </div>
            </div>
          </div>
        </section>

        {/* KPIs & Social Proof */}
        <section id="kpis" className="bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-semibold">Measured Impact</h3>
                <p className="mt-2 text-slate-600">We measure the metrics that matter to agencies: collection rate, arrears cure time, reconciliation effort, and agent hours saved.</p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-3xl font-bold">98.5%</p>
                  <p className="text-sm text-slate-500">On-time collections (+5 days)</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold">12 hrs</p>
                  <p className="text-sm text-slate-500">Saved per branch / month</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold">14 days</p>
                  <p className="text-sm text-slate-500">Median arrears cure time</p>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-50 p-6 rounded">
                <p className="text-sm text-slate-500">"PrimeHold reduced our chasing time and made month-end painless."</p>
                <p className="mt-3 font-semibold">– Independent Letting Agency, Manchester</p>
              </div>

              <div className="bg-slate-50 p-6 rounded">
                <p className="text-sm text-slate-500">"Migration was quick. We onboarded 300 units in a week with zero reconciliation errors."</p>
                <p className="mt-3 font-semibold">– Regional Chain, Midlands</p>
              </div>

              <div className="bg-slate-50 p-6 rounded">
                <p className="text-sm text-slate-500">"The arrears Copilot helped us formalise payment plans and reduced legal referrals."</p>
                <p className="mt-3 font-semibold">– London Portfolio Manager</p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="max-w-7xl mx-auto px-6 py-12">
          <h3 className="text-xl font-semibold">Pricing</h3>
          <p className="mt-2 text-slate-600">Transparent, value-based pricing for agencies of every size.</p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded shadow-sm">
              <h4 className="font-semibold">Starter</h4>
              <p className="text-slate-500">For small agencies & single-branch operations</p>
              <div className="mt-4">
                <p className="text-3xl font-bold">£99</p>
                <p className="text-sm text-slate-500">+ £1/property/month</p>
              </div>
              <ul className="mt-4 text-slate-600 list-disc list-inside">
                <li>Direct Debit & Open Banking</li>
                <li>Auto reconciliation</li>
                <li>Email & SMS reminders</li>
                <li>CSV import onboarding</li>
              </ul>
              <button className="mt-6 w-full px-4 py-2 bg-indigo-600 text-white rounded">Start Pilot</button>
            </div>

            <div className="bg-white p-6 rounded shadow-sm border-2 border-indigo-50">
              <h4 className="font-semibold">Growth</h4>
              <p className="text-slate-500">For multi-branch agencies</p>
              <div className="mt-4">
                <p className="text-3xl font-bold">£299</p>
                <p className="text-sm text-slate-500">+ £0.75/property/month</p>
              </div>
              <ul className="mt-4 text-slate-600 list-disc list-inside">
                <li>All Starter features</li>
                <li>Arrears Copilot</li>
                <li>Priority onboarding & support</li>
                <li>Xero export & API access</li>
              </ul>
              <button className="mt-6 w-full px-4 py-2 bg-indigo-600 text-white rounded">Start Pilot</button>
            </div>

            <div className="bg-white p-6 rounded shadow-sm">
              <h4 className="font-semibold">Enterprise</h4>
              <p className="text-slate-500">Custom pricing for large portfolios</p>
              <div className="mt-4">
                <p className="text-3xl font-bold">Custom</p>
                <p className="text-sm text-slate-500">Volume discounts & SLA</p>
              </div>
              <ul className="mt-4 text-slate-600 list-disc list-inside">
                <li>All Growth features</li>
                <li>SSO & dedicated account manager</li>
                <li>Data migrations & integration support</li>
              </ul>
              <button className="mt-6 w-full px-4 py-2 border border-slate-300 rounded">Contact Sales</button>
            </div>
          </div>
        </section>

        {/* Pilot CTA */}
        <section id="pilot" className="bg-slate-50 border-t border-slate-200">
          <div className="max-w-5xl mx-auto px-6 py-12 text-center">
            <h3 className="text-2xl font-semibold">Pilot with PrimeHold</h3>
            <p className="mt-3 text-slate-600">Fast onboarding. Measurable results. No custody of client funds. 14-day pilot with concierge migration and KPI reporting.</p>
            <div className="mt-6 flex justify-center gap-4">
              <a href="#contact" className="px-6 py-3 bg-indigo-600 text-white rounded">Request a pilot</a>
              <a href="#contact" className="px-6 py-3 border border-slate-300 rounded">Get investor pack</a>
            </div>
          </div>
        </section>

        {/* Contact / Footer */}
        <footer id="contact" className="bg-white border-t border-slate-200">
          <div className="max-w-5xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold">Contact</h4>
              <p className="mt-2 text-slate-600">Request a pilot, investor pack, or schedule a demo.</p>
              <p className="mt-4 text-sm text-slate-500">primehold.business@gmail.com · +44 20 8123 4567</p>
              <p className="mt-2 text-sm text-slate-500">Registered in England & Wales · Company no. 00000000</p>
            </div>

            <div>
              <form action="/api/contact" method="POST" className="space-y-4">
                <div>
                  <label className="text-sm text-slate-600">Name</label>
                  <input name="name" className="mt-1 w-full p-3 border border-slate-200 rounded" />
                </div>
                <div>
                  <label className="text-sm text-slate-600">Email</label>
                  <input name="email" className="mt-1 w-full p-3 border border-slate-200 rounded" />
                </div>
                <div>
                  <label className="text-sm text-slate-600">Message</label>
                  <textarea name="message" rows={4} className="mt-1 w-full p-3 border border-slate-200 rounded" />
                </div>
                <div className="text-right">
                  <button type="submit" className="px-5 py-2 bg-slate-900 text-white rounded">Send</button>
                </div>
              </form>
            </div>
          </div>

          <div className="border-t border-slate-100">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between text-sm text-slate-500">
              <div>© {new Date().getFullYear()} PrimeHold Ltd</div>
              <div>Privacy · Terms</div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
