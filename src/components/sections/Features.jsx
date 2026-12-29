import { motion } from 'framer-motion'
import {
  Palette,
  Globe,
  MessageSquareMore,
  TrendingUp,
  Workflow,
  Bot,
  Film,
  BrainCircuit,
  ArrowUpRight,
} from 'lucide-react'
import Eyebrow from '../ui/Eyebrow'
import { Reveal, Stagger } from '../ui/Reveal'
import { item } from '../ui/motion'

const FEATURES = [
  {
    tab: 'create',
    Icon: Palette,
    title: 'Business Branding',
    text: 'AI Logo Design, Brand Identity, Visiting Card, Banner & Poster Creation.',
    shadow: 'shadow-[0_16px_40px_-12px_rgba(37,99,235,0.22)] hover:shadow-[0_24px_50px_-12px_rgba(37,99,235,0.38)] hover:border-blue-400',
  },
  {
    tab: 'membership',
    Icon: Globe,
    title: 'Website Development',
    text: 'AI Business Website, E-commerce Website, Landing Page & Web Development.',
    shadow: 'shadow-[0_16px_40px_-12px_rgba(147,51,234,0.22)] hover:shadow-[0_24px_50px_-12px_rgba(147,51,234,0.38)] hover:border-purple-400',
  },
  {
    tab: 'rewards',
    Icon: MessageSquareMore,
    title: 'Marketing Automation',
    text: 'SMS Marketing, Email Marketing, WhatsApp Marketing & AI Chatbot.',
    shadow: 'shadow-[0_16px_40px_-12px_rgba(245,158,11,0.22)] hover:shadow-[0_24px_50px_-12px_rgba(245,158,11,0.38)] hover:border-amber-400',
  },
  {
    tab: 'referrals',
    Icon: TrendingUp,
    title: 'Digital Marketing',
    text: 'Social Media Marketing, SEO, Google Ads, Facebook & Instagram Ads.',
    shadow: 'shadow-[0_16px_40px_-12px_rgba(16,185,129,0.22)] hover:shadow-[0_24px_50px_-12px_rgba(16,185,129,0.38)] hover:border-emerald-400',
  },
  {
    tab: 'rewards',
    Icon: Workflow,
    title: 'Meta Automation',
    text: 'Facebook Automation, Instagram Automation, Messenger Integration & Lead Generation.',
    shadow: 'shadow-[0_16px_40px_-12px_rgba(14,165,233,0.22)] hover:shadow-[0_24px_50px_-12px_rgba(14,165,233,0.38)] hover:border-sky-400',
  },
  {
    tab: 'referrals',
    Icon: Bot,
    title: 'Agentic AI & Automation',
    text: 'AI Agents, AI Voice Assistant, AI Customer Support & Business Workflow Automation.',
    shadow: 'shadow-[0_16px_40px_-12px_rgba(236,72,153,0.22)] hover:shadow-[0_24px_50px_-12px_rgba(236,72,153,0.38)] hover:border-pink-400',
  },
  {
    tab: 'create',
    Icon: Film,
    title: 'AI Creative Studio',
    text: 'AI Image Generation, AI Video Creation, AI Avatar, Reels & Advertisement Creation.',
    shadow: 'shadow-[0_16px_40px_-12px_rgba(249,115,22,0.22)] hover:shadow-[0_24px_50px_-12px_rgba(249,115,22,0.38)] hover:border-orange-400',
  },
  {
    tab: 'membership',
    Icon: BrainCircuit,
    title: 'Advanced AI Solutions',
    text: 'ChatGPT, Claude, Gemini, AI Integration, Custom AI Agents & Business Automation.',
    shadow: 'shadow-[0_16px_40px_-12px_rgba(99,102,241,0.22)] hover:shadow-[0_24px_50px_-12px_rgba(99,102,241,0.38)] hover:border-indigo-400',
  },
]

export default function Features({ onPreview }) {
  return (
    <section id="features" className="relative overflow-hidden bg-pale pt-20 pb-12 sm:pt-24 sm:pb-14 lg:pt-28 lg:pb-16">
      {/* Multi-color ambient background shadows & glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-12 h-[460px] w-[460px] rounded-full bg-gradient-to-br from-blue-500/22 via-indigo-500/18 to-transparent blur-3xl" />
        <div className="absolute -right-20 top-1/4 h-[440px] w-[440px] rounded-full bg-gradient-to-bl from-amber-300/22 via-orange-400/18 to-transparent blur-3xl" />
        <div className="absolute -bottom-20 left-1/3 h-[480px] w-[480px] rounded-full bg-gradient-to-tr from-fuchsia-400/20 via-pink-500/18 to-transparent blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_25%,rgba(37,99,235,0.07),transparent_70%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-5xl">
          <Reveal>
            <Eyebrow>8 Main AI Service Categories</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="festive-animated-text mt-5 inline-block pb-1 pr-2 font-serif text-[clamp(1.65rem,3.2vw,2.85rem)] font-semibold leading-[1.15] tracking-tight lg:whitespace-nowrap">
              Complete AI &amp; Digital Business Solutions
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 text-lg text-muted">
              Access all 8 AI-powered business categories from one unified dashboard with a single login.
            </p>
          </Reveal>
        </div>

        <Stagger data-stack="" className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:pb-8 max-md:mt-10 max-md:gap-5">
          {FEATURES.map(({ tab, Icon, title, text, shadow }, i) => (
            <motion.article
              key={title}
              data-stack-item=""
              variants={item}
              whileHover={{ y: -8 }}
              onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect()
                e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
                e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className={`group relative flex flex-col overflow-hidden rounded-2xl border border-brand/10 bg-white p-7 max-md:p-6 ${shadow} transition-[box-shadow,border-color,transform] duration-300 ${
                i % 2 ? 'lg:mt-8' : ''
              }`}
            >
              <span
                className="festive-progress-flow absolute inset-x-0 top-0 h-2 shadow-[0_0_10px_rgba(99,102,241,0.35)]"
                style={{ animationDelay: `${-i * 0.75}s` }}
                aria-hidden="true"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: 'radial-gradient(260px circle at var(--mx,50%) var(--my,50%), rgba(182,107,200,0.22), transparent 70%)' }}
              />
              <div className="flex items-start justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl border border-brand/15 bg-gradient-to-br from-white via-mist to-lav/25 shadow-sm transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:shadow-md">
                  <Icon size={26} className="festive-color-cycle" style={{ animationDelay: `${-i * 1}s` }} aria-hidden="true" />
                </span>
                <span className="font-serif text-5xl font-semibold leading-none text-mist" aria-hidden="true">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-8 font-serif text-2xl font-semibold text-plum">{title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted">{text}</p>
              <a
                href="#showcase"
                onClick={() => onPreview(tab)}
                className="mt-7 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand after:absolute after:inset-0 after:content-['']"
              >
                Explore Solution <span className="sr-only">{title}</span>
                <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </motion.article>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
