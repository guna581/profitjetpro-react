import { Link } from 'react-router-dom'
import { CTA, Section, Card, Check, usePageTitle } from '../../ui.jsx'
import { PRODUCTS } from '../../products.js'

/**
 * Shared layout for a product overview page (Voice, Gym, Real Estate).
 * Each page supplies its own copy; the hero, feature grid, "how it works",
 * FAQ and CTA blocks are rendered here so every product looks like family.
 */
export default function ProductPage({
  product, badge, headline, intro, ctaText, ctaLabel,
  problem, features, steps, who, faq, extra,
}) {
  usePageTitle(product.short)
  const others = PRODUCTS.filter((p) => p.key !== product.key)
  return (
    <>
      {/* Hero */}
      <section className={`relative overflow-hidden bg-gradient-to-br ${product.tone.gradient}`}>
        <div className="mx-auto max-w-6xl px-5 py-20 text-white sm:py-24">
          <Link to="/" className="text-xs font-semibold text-white/70 hover:text-white">ProfitJet Pro</Link>
          <span className="mx-2 text-xs text-white/50">/</span>
          <span className="text-xs font-semibold text-white/90">{product.short}</span>
          <div className="mt-6 grid items-center gap-12 lg:grid-cols-5">
            <div className="lg:col-span-3">
              {badge && (
                <p className="mb-4 inline-block rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider">{badge}</p>
              )}
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">{headline}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">{intro}</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <CTA large light text={ctaText} label={ctaLabel} />
                {product.app && (
                  <a href={product.app} target="_blank" rel="noopener noreferrer"
                     className="text-sm font-semibold text-white underline-offset-4 hover:underline">
                    {product.appLabel} →
                  </a>
                )}
              </div>
            </div>
            <div className="lg:col-span-2">
              <div className="rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur">
                <div className="text-5xl">{product.icon}</div>
                <p className="mt-4 text-lg font-bold">{product.name}</p>
                <p className="mt-1 text-sm text-white/80">{product.tagline}</p>
                <ul className="mt-5 space-y-2.5">
                  {product.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm">
                      <svg className="mt-0.5 h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      {problem && (
        <Section eyebrow="The problem" title={problem.title} sub={problem.sub}>
          <div className="grid gap-6 sm:grid-cols-3">
            {problem.cards.map((c) => <Card key={c.title} icon={c.icon} title={c.title}>{c.body}</Card>)}
          </div>
        </Section>
      )}

      {/* Features */}
      <Section tint eyebrow="What it does" title={features.title} sub={features.sub}>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.cards.map((c) => <Card key={c.title} icon={c.icon} title={c.title}>{c.body}</Card>)}
        </div>
      </Section>

      {extra}

      {/* How it works */}
      {steps && (
        <Section eyebrow="How it works" title={steps.title} sub={steps.sub}>
          <ol className="mx-auto grid max-w-5xl gap-6 md:grid-cols-4">
            {steps.items.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-extrabold ${product.tone.bg} ${product.tone.text}`}>{i + 1}</div>
                <h3 className="mt-4 font-bold text-ink">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{s.body}</p>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {/* Who it's for */}
      {who && (
        <Section tint eyebrow="Who it's for" title={who.title} sub={who.sub}>
          <div className="mx-auto grid max-w-4xl gap-x-12 gap-y-4 sm:grid-cols-2">
            <ul className="space-y-3">{who.left.map((t) => <Check key={t}>{t}</Check>)}</ul>
            <ul className="space-y-3">{who.right.map((t) => <Check key={t}>{t}</Check>)}</ul>
          </div>
        </Section>
      )}

      {/* FAQ */}
      {faq && (
        <Section eyebrow="FAQ" title="Common questions">
          <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
            {faq.map((f) => (
              <div key={f.q} className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold text-ink">{f.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* CTA */}
      <section className={`bg-gradient-to-r ${product.tone.gradient}`}>
        <div className="mx-auto max-w-4xl px-5 py-16 text-center text-white">
          <h2 className="text-3xl font-extrabold sm:text-4xl">See {product.short} on your own business</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/85">
            Message us on WhatsApp. We'll understand your setup and show you a live demo — no technical knowledge needed.
          </p>
          <div className="mt-8"><CTA large light text={ctaText} label={ctaLabel} /></div>
        </div>
      </section>

      {/* Other products */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <p className="mb-5 text-center text-sm font-bold uppercase tracking-wider text-slate-400">More from ProfitJet Pro</p>
          <div className="grid gap-4 sm:grid-cols-3">
            {others.map((p) => (
              <Link key={p.key} to={p.path}
                className={`flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-md ${p.tone.ring}`}>
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-2xl ${p.tone.bg}`}>{p.icon}</div>
                <div>
                  <p className="text-sm font-bold text-ink">{p.name}</p>
                  <p className={`text-xs font-medium ${p.tone.text}`}>{p.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
