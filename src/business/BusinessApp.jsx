import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Check, Pause, Play } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Eyebrow from '../components/ui/Eyebrow'
import Button from '../components/ui/Button'
import Phone, { Tilt } from '../components/ui/Phone'
import { Reveal } from '../components/ui/Reveal'
import { DetailsScreen, LogoScreen, WebsiteScreen, PackagesScreen, DoneScreen, PLANS } from './screens'

const STEPS = [
  { t: 'Create your business account', d: 'Name, category, city, phone, address and timing. One simple form fills your whole business profile.' },
  { t: 'Add your logo', d: 'Already have a logo? Upload it. No logo? Our AI designs options for you to pick from.' },
  { t: 'Build your website', d: 'AI Website: we design it and hand it over ready. Custom Website: you decide the look, step by step.' },
  { t: 'Choose a growth package', d: 'Starter, Growth or Pro. Each package raises your reach and your monthly posting limit.' },
  { t: 'Go live and grow', d: 'Profile, logo, website and plan are active. Start sharing festival posters right away.' },
]
const STEP_MS = 7000

export default function BusinessApp() {
  const [step, setStep] = useState(0)
  const [auto, setAuto] = useState(true)

  useEffect(() => {
    if (!auto) return
    const t = setTimeout(() => setStep((s) => (s + 1) % STEPS.length), STEP_MS)
    return () => clearTimeout(t)
  }, [auto, step])

  const go = (i) => { setAuto(false); setStep(i) }
  const screens = [
    <DetailsScreen />,
    <LogoScreen active={step === 1} auto={auto} />,
    <WebsiteScreen active={step === 2} auto={auto} />,
    <PackagesScreen />,
    <DoneScreen />,
  ]

  return (
    <div className="min-h-screen bg-pale text-ink">
      <style>{`
        @keyframes biz-in { from { opacity: 0; transform: translateY(8px) } to { opacity: 1; transform: none } }
        @keyframes biz-pop { from { transform: scale(.3); opacity: 0 } to { transform: scale(1); opacity: 1 } }
        @keyframes biz-bar { from { transform: scaleX(0) } to { transform: scaleX(1) } }
      `}</style>

      <Header base="/" />

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-pale pt-[72px]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_85%_30%,rgba(182,107,200,0.28),transparent),radial-gradient(40%_40%_at_0%_100%,rgba(238,221,245,0.9),transparent)]" />
          <div className="relative mx-auto max-w-4xl px-5 pb-6 pt-12 text-center md:pt-16">
            <Reveal>
              <Eyebrow className="justify-center">Glovion for Business</Eyebrow>
              <h1 className="festive-animated-text mt-6 inline-block pb-1 pr-2 font-serif text-[clamp(2.2rem,6vw,4.4rem)] font-semibold leading-[1.06] tracking-tight">
                From business details to a live website, in minutes
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                Create a business account, add your logo (or let AI design one), get an AI or fully custom website, and pick a package to grow your reach.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button href="#demo">See how it works <ArrowRight size={18} aria-hidden="true" /></Button>
                <Button href="#packages" variant="secondary">View packages</Button>
              </div>
            </Reveal>
          </div>
        </section>

        {/* SHOWCASE */}
        <section id="demo" className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 pt-12 md:px-8 lg:grid-cols-[1fr_auto] lg:gap-16">
          <div className="order-2 lg:order-1">
            <ol className="space-y-3">
              {STEPS.map((s, i) => {
                const on = i === step
                return (
                  <li key={s.t}>
                    <button type="button" onClick={() => go(i)} aria-current={on ? 'step' : undefined}
                      className={`relative w-full overflow-hidden rounded-2xl border p-4 text-left transition-all md:p-5 ${on ? 'border-brand/30 bg-white shadow-[0_20px_40px_-24px_rgba(10,42,143,0.5)]' : 'border-transparent hover:bg-white/60'}`}>
                      <div className="flex items-start gap-4">
                        <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold ${i < step ? 'bg-emerald-500 text-white' : on ? 'bg-brand text-white' : 'bg-mist text-plum'}`}>
                          {i < step ? <Check size={16} aria-hidden="true" /> : i + 1}
                        </span>
                        <div>
                          <p className={`font-bold ${on ? 'text-plum' : 'text-ink/70'}`}>{s.t}</p>
                          {on && <p className="mt-1 text-sm leading-relaxed text-muted">{s.d}</p>}
                        </div>
                      </div>
                      {on && auto && <span key={step} className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-brand" style={{ animation: `biz-bar ${STEP_MS}ms linear both` }} />}
                    </button>
                  </li>
                )
              })}
            </ol>
            <div className="mt-5 flex items-center gap-3">
              <button type="button" onClick={() => setAuto((a) => !a)}
                className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-brand/25 bg-white px-4 text-sm font-semibold text-plum hover:border-brand">
                {auto ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}{auto ? 'Pause demo' : 'Play demo'}
              </button>
              <button type="button" onClick={() => go((step + 1) % STEPS.length)}
                className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-brand px-4 text-sm font-semibold text-white hover:bg-grape">
                Next step<ArrowRight size={14} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="order-1 flex justify-center lg:order-2" style={{ '--ps': 1.18 }}>
            <Tilt>
              <Phone label="Business account demo: the five steps of creating a business on Glovion">
                <AnimatePresence mode="wait">
                  <motion.div key={step} className="absolute inset-0" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.3 }}>
                    {screens[step]}
                  </motion.div>
                </AnimatePresence>
              </Phone>
            </Tilt>
          </div>
        </section>

        {/* TWO CHOICES */}
        <section className="mx-auto max-w-6xl px-5 pb-20 md:px-8">
          <Reveal className="text-center">
            <h2 className="festive-animated-text inline-block pb-1 font-serif text-3xl font-semibold md:text-4xl">Two simple choices, your way</h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {[
              ['Logo', ['I have a logo: upload it', 'No logo: AI generates options for you']],
              ['Website', ['AI Website: design ready for you', 'Custom Website: built exactly how you want']],
            ].map(([h, list]) => (
              <Reveal key={h}>
                <div className="h-full rounded-2xl border border-brand/15 bg-white p-6 shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand">{h}</p>
                  <ul className="mt-4 space-y-3">
                    {list.map((x) => (
                      <li key={x} className="flex items-start gap-3 font-semibold text-ink"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-mist text-brand"><Check size={12} aria-hidden="true" /></span>{x}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* PACKAGES */}
        <section id="packages" className="bg-gradient-to-b from-pale to-mist/50 py-20">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <Reveal className="text-center">
              <Eyebrow className="justify-center">Growth packages</Eyebrow>
              <h2 className="festive-animated-text mt-3 inline-block pb-1 font-serif text-3xl font-semibold md:text-4xl">Grow your business, raise your limits</h2>
              <p className="mt-3 text-sm text-muted">Sample pricing for the demo. Final plans will be confirmed.</p>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-3 md:items-stretch">
              {PLANS.map((p, i) => (
                <Reveal key={p.name} delay={i * 0.08}>
                  <div className={`relative flex h-full flex-col rounded-3xl p-7 ${p.hot ? 'bg-gradient-to-br from-plum to-brand text-white shadow-[0_40px_70px_-30px_rgba(10,42,143,0.8)] md:-my-3' : 'border border-brand/15 bg-white'}`}>
                    {p.hot && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-amber-400 px-3 py-1 text-[11px] font-bold text-ink">Most popular</span>}
                    <p className="text-lg font-bold">{p.name}</p>
                    <p className={`text-sm ${p.hot ? 'text-mist' : 'text-muted'}`}>{p.tag}</p>
                    <p className="mt-5 font-serif text-4xl font-bold">{p.price}<span className="text-base font-medium opacity-70"> /month</span></p>
                    <ul className="mt-6 flex-1 space-y-3 text-sm">
                      {p.feats.map((f) => (
                        <li key={f} className="flex items-start gap-2.5"><Check size={16} className={`mt-0.5 shrink-0 ${p.hot ? 'text-lav' : 'text-brand'}`} aria-hidden="true" />{f}</li>
                      ))}
                    </ul>
                    <Button href="#" variant={p.hot ? 'light' : 'primary'} className="mt-8 w-full">Choose {p.name}</Button>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer base="/" />
    </div>
  )
}
