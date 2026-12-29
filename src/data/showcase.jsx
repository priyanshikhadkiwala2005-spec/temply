import { EditorScreen, MembershipScreen, RewardsScreen, ReferralScreen } from '../components/screens'
import { Palette, Globe, MessageSquareMore, Bot } from 'lucide-react'

export const TABS = [
  {
    id: 'create',
    label: 'Branding & Studio',
    icon: Palette,
    Screen: EditorScreen,
    title: 'AI Business Branding & Creative Studio',
    desc: 'Generate AI Logo Designs, Brand Identity, Visiting Cards, Banners, Posters, AI Images, Videos, Avatars & Reels in minutes.',
    points: ['AI Logo Design & Brand Identity', 'AI Video, Avatar & Reels Creation', 'AI Product Photography & Ad Graphics'],
    chips: [['Creative AI', 'Images & Videos'], ['Branding', 'Logo to Posters']],
  },
  {
    id: 'membership',
    label: 'Web & AI Models',
    icon: Globe,
    Screen: MembershipScreen,
    title: 'AI Website Development & Multi-Model Hub',
    desc: 'Build AI Business Websites, E-commerce stores, and Web Apps while accessing ChatGPT, Claude, Gemini, and custom APIs.',
    points: ['AI Business & E-commerce Websites', 'ChatGPT, Claude & Gemini integration', 'Single login unified dashboard'],
    chips: [['AI Models', 'Multi-Model Sync'], ['Web Dev', 'Sites & Web Apps']],
  },
  {
    id: 'rewards',
    label: 'Marketing & Meta',
    icon: MessageSquareMore,
    Screen: RewardsScreen,
    title: 'Marketing & Meta Automation Suite',
    desc: 'Run SMS, Email, and WhatsApp Marketing alongside Facebook, Instagram & Messenger automation, SEO, and Paid Ads.',
    points: ['WhatsApp, SMS & Email Marketing', 'Facebook, Instagram & Messenger Bots', 'SEO, Google Ads & Meta Lead Generation'],
    chips: [['Channels', 'SMS, Email, Meta'], ['Growth', 'SEO & Paid Ads']],
  },
  {
    id: 'referrals',
    label: 'Agentic AI',
    icon: Bot,
    Screen: ReferralScreen,
    title: 'Agentic AI & Business Workflow Automation',
    desc: 'Deploy intelligent AI Agents, AI Voice Assistants, 24/7 AI Customer Support, and automated CRM workflows.',
    points: ['Custom AI Agents & Voice Assistants', 'CRM & Business Process Automation', '24/7 AI Customer Support'],
    chips: [['Agents', 'Voice & Chat'], ['Workflows', 'End-to-End Auto']],
  },
]
