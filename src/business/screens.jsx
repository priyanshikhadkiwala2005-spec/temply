import { useEffect, useState } from 'react'
import { Check, Upload, Sparkles, SlidersHorizontal, Crown, MapPin, Phone as PhoneIcon, Clock, Store, Wand2, Palette } from 'lucide-react'

export const PLANS = [
  {
    name: 'Starter', price: '₹499', tag: 'Start online',
    feats: ['Business profile page', '5 festival posters / month', 'Basic listing in your city', 'Email support'],
  },
  {
    name: 'Growth', price: '₹1,499', tag: 'Most popular', hot: true,
    feats: ['Everything in Starter', 'AI website included', '25 posters / month + auto branding', 'Priority listing & 2x reach', 'Points and referral rewards'],
  },
  {
    name: 'Pro', price: '₹3,999', tag: 'Scale up',
    feats: ['Everything in Growth', 'Custom website design', 'Unlimited posters', 'Top listing across cities', 'Dedicated growth manager'],
  },
]

// Flips between two modes while the demo auto-plays, so both options get seen.
function useAlt(active, auto, a, b, ms = 2800) {
  const [mode, setMode] = useState(a)
  useEffect(() => {
    if (!active) { setMode(a); return }
    if (!auto) return
    const t = setTimeout(() => setMode(b), ms)
    return () => clearTimeout(t)
  }, [active, auto, a, b, ms])
  return [mode, setMode]
}

function Top({ n, title }) {
  return (
    <div className="px-4 pb-2 pt-9">
      <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-brand">Step {n} of 5</p>
      <p className="mt-0.5 text-[15px] font-bold leading-tight text-ink">{title}</p>
      <div className="mt-2 flex gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <span key={i} className={`h-1 flex-1 rounded-full ${i <= n ? 'bg-brand' : 'bg-mist'}`} />
        ))}
      </div>
    </div>
  )
}

const Cta = ({ children }) => (
  <div className="absolute inset-x-4 bottom-4 rounded-xl bg-brand py-2.5 text-center text-[11px] font-bold text-white shadow-md">{children}</div>
)

export function DetailsScreen() {
  const rows = [
    [Store, 'Business name', 'Sharma Sweets'],
    [Sparkles, 'Category', 'Food & Sweets'],
    [MapPin, 'City', 'Jaipur, Rajasthan'],
    [PhoneIcon, 'Phone', '+91 98765 43210'],
    [MapPin, 'Address', 'MI Road, Near Gaurav Tower'],
    [Clock, 'Timing', '9:00 AM – 10:00 PM'],
  ]
  return (
    <div className="absolute inset-0 bg-white">
      <Top n={1} title="Tell us about your business" />
      <div className="space-y-2 px-4 pt-1">
        {rows.map(([Icon, l, v], i) => (
          <div key={l} className="rounded-lg border border-brand/15 bg-pale/60 px-2.5 py-1.5"
            style={{ animation: `biz-in .5s ${i * 0.12}s both` }}>
            <p className="text-[8px] font-semibold uppercase tracking-wider text-muted">{l}</p>
            <p className="mt-0.5 flex items-center gap-1.5 text-[11px] font-semibold text-ink"><Icon size={11} className="text-brand" aria-hidden="true" />{v}</p>
          </div>
        ))}
      </div>
      <Cta>Continue</Cta>
    </div>
  )
}

const LOGO_TILES = [
  ['from-rose-500 to-orange-400', 'S'],
  ['from-brand to-cyan-400', 'S'],
  ['from-emerald-500 to-lime-400', 'S'],
  ['from-violet-600 to-fuchsia-400', 'S'],
]

export function LogoScreen({ active, auto }) {
  const [mode, setMode] = useAlt(active, auto, 'own', 'ai')
  const [pick, setPick] = useState(1)
  const Card = ({ id, icon: Icon, t, d }) => (
    <button type="button" onClick={() => setMode(id)}
      className={`flex-1 rounded-xl border p-2 text-left transition ${mode === id ? 'border-brand bg-mist/50 shadow-sm' : 'border-brand/15 bg-white'}`}>
      <Icon size={14} className="text-brand" aria-hidden="true" />
      <p className="mt-1 text-[10px] font-bold leading-tight text-ink">{t}</p>
      <p className="text-[8px] leading-tight text-muted">{d}</p>
    </button>
  )
  return (
    <div className="absolute inset-0 bg-white">
      <Top n={2} title="Your business logo" />
      <div className="flex gap-2 px-4 pt-1">
        <Card id="own" icon={Upload} t="I have a logo" d="Upload it yourself" />
        <Card id="ai" icon={Wand2} t="Make it with AI" d="No logo? We design it" />
      </div>
      <div className="mx-4 mt-3">
        {mode === 'own' ? (
          <div key="own" style={{ animation: 'biz-in .4s both' }}>
            <div className="grid place-items-center rounded-xl border-2 border-dashed border-brand/35 bg-pale/60 py-5">
              <Upload size={20} className="text-brand" aria-hidden="true" />
              <p className="mt-1 text-[10px] font-semibold text-ink">Tap to upload logo</p>
              <p className="text-[8px] text-muted">PNG or JPG, up to 5 MB</p>
            </div>
            <div className="mt-2 flex items-center gap-2 rounded-lg bg-pale/70 p-2">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-rose-500 to-orange-400 text-sm font-bold text-white">S</span>
              <div className="min-w-0 flex-1"><p className="truncate text-[10px] font-semibold text-ink">sharma-sweets-logo.png</p><p className="text-[8px] text-muted">Uploaded · 240 KB</p></div>
              <Check size={14} className="text-emerald-500" aria-hidden="true" />
            </div>
          </div>
        ) : (
          <div key="ai" style={{ animation: 'biz-in .4s both' }}>
            <p className="mb-1.5 flex items-center gap-1 text-[9px] font-semibold text-brand"><Sparkles size={10} aria-hidden="true" />AI made 4 logos for “Sharma Sweets”</p>
            <div className="grid grid-cols-2 gap-2">
              {LOGO_TILES.map(([g, l], i) => (
                <button key={i} type="button" onClick={() => setPick(i)}
                  className={`relative grid aspect-square place-items-center rounded-xl bg-gradient-to-br ${g} text-white ${pick === i ? 'ring-2 ring-brand ring-offset-2' : ''}`}>
                  <span className={`font-bold ${i % 2 ? 'font-serif text-3xl' : 'text-3xl'}`}>{l}</span>
                  {pick === i && <span className="absolute right-1 top-1 grid h-4 w-4 place-items-center rounded-full bg-white text-brand"><Check size={10} aria-hidden="true" /></span>}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      <Cta>Use this logo</Cta>
    </div>
  )
}

export function WebsiteScreen({ active, auto }) {
  const [mode, setMode] = useAlt(active, auto, 'ai', 'custom')
  const Card = ({ id, icon: Icon, t, d }) => (
    <button type="button" onClick={() => setMode(id)}
      className={`flex-1 rounded-xl border p-2 text-left transition ${mode === id ? 'border-brand bg-mist/50 shadow-sm' : 'border-brand/15 bg-white'}`}>
      <Icon size={14} className="text-brand" aria-hidden="true" />
      <p className="mt-1 text-[10px] font-bold leading-tight text-ink">{t}</p>
      <p className="text-[8px] leading-tight text-muted">{d}</p>
    </button>
  )
  return (
    <div className="absolute inset-0 bg-white">
      <Top n={3} title="Your business website" />
      <div className="flex gap-2 px-4 pt-1">
        <Card id="ai" icon={Sparkles} t="AI Website" d="Ready-made design" />
        <Card id="custom" icon={SlidersHorizontal} t="Custom Website" d="Built your way" />
      </div>
      <div className="mx-4 mt-3 overflow-hidden rounded-xl border border-brand/15">
        <div className="flex items-center gap-1 bg-mist/60 px-2 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-400" /><span className="h-1.5 w-1.5 rounded-full bg-amber-400" /><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span className="ml-1 flex-1 truncate rounded bg-white px-1.5 py-0.5 text-[7px] text-muted">sharmasweets.glovion.in</span>
        </div>
        <div key={mode} className="bg-white p-2" style={{ animation: 'biz-in .4s both' }}>
          <div className="rounded-lg bg-gradient-to-br from-rose-500 to-orange-400 px-2 py-3 text-white">
            <p className="font-serif text-[13px] font-bold leading-tight">Sharma Sweets</p>
            <p className="text-[8px] opacity-90">Fresh mithai since 1985 · Jaipur</p>
          </div>
          <div className="mt-1.5 grid grid-cols-3 gap-1.5">
            {['Menu', 'Offers', 'Contact'].map((x) => <span key={x} className="rounded bg-pale py-1.5 text-center text-[8px] font-semibold text-plum">{x}</span>)}
          </div>
        </div>
      </div>
      {mode === 'ai' ? (
        <p className="mx-4 mt-2 flex items-center gap-1 text-[9px] font-semibold text-emerald-600"><Check size={11} aria-hidden="true" />Design ready in 30 seconds. Just review.</p>
      ) : (
        <div className="mx-4 mt-2">
          <p className="mb-1 flex items-center gap-1 text-[9px] font-semibold text-brand"><Palette size={10} aria-hidden="true" />You choose colors, sections and layout</p>
          <div className="flex items-center gap-1.5">
            {['bg-rose-500', 'bg-brand', 'bg-emerald-500', 'bg-violet-600', 'bg-amber-500'].map((c, i) => <span key={c} className={`h-4 w-4 rounded-full ${c} ${i === 0 ? 'ring-2 ring-ink ring-offset-1' : ''}`} />)}
          </div>
        </div>
      )}
      <Cta>{mode === 'ai' ? 'Generate with AI' : 'Start customizing'}</Cta>
    </div>
  )
}

export function PackagesScreen() {
  return (
    <div className="absolute inset-0 bg-white">
      <Top n={4} title="Pick a growth package" />
      <div className="space-y-2 px-4 pt-1">
        {PLANS.map((p) => (
          <div key={p.name} className={`rounded-xl border p-2.5 ${p.hot ? 'border-brand bg-gradient-to-br from-plum to-brand text-white shadow-lg' : 'border-brand/15 bg-white'}`}>
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-1 text-[12px] font-bold">{p.hot && <Crown size={11} aria-hidden="true" />}{p.name}</p>
              <p className="text-[12px] font-bold">{p.price}<span className="text-[8px] font-medium opacity-70">/mo</span></p>
            </div>
            <p className={`text-[8px] ${p.hot ? 'text-mist' : 'text-muted'}`}>{p.tag}</p>
            <p className={`mt-1 text-[8.5px] leading-snug ${p.hot ? 'text-white/90' : 'text-ink/80'}`}>{p.feats.slice(1, 3).join(' · ')}</p>
          </div>
        ))}
      </div>
      <Cta>Choose Growth</Cta>
    </div>
  )
}

export function DoneScreen() {
  return (
    <div className="absolute inset-0 grid place-items-center bg-gradient-to-b from-white to-mist/60 px-6 text-center">
      <div>
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-500 text-white shadow-lg" style={{ animation: 'biz-pop .6s both' }}>
          <Check size={34} aria-hidden="true" />
        </span>
        <p className="mt-4 font-serif text-[20px] font-bold leading-tight text-ink">Your business is live!</p>
        <p className="mt-1 text-[10px] text-muted">Sharma Sweets · Growth plan</p>
        <div className="mt-4 space-y-1.5 text-left text-[10px] font-semibold text-ink">
          {['Profile & logo ready', 'Website published', 'Growth plan active'].map((x) => (
            <p key={x} className="flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 shadow-sm"><Check size={12} className="text-emerald-500" aria-hidden="true" />{x}</p>
          ))}
        </div>
      </div>
    </div>
  )
}
