import { useState, useEffect } from 'react'
import { Menu, X, ArrowRight } from 'lucide-react'
import Brand from './ui/Brand'
import Button from './ui/Button'

const LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About Us', href: '#about' },
  { name: 'AI Solutions', href: '#features' },
  { name: 'Branding & Design', href: '#showcase', tab: 'create' },
  { name: 'Website Dev', href: '#showcase', tab: 'membership' },
  { name: 'Marketing', href: '#how-it-works' },
  { name: 'Automation', href: '#spotlight' },
  { name: 'Creative Studio', href: '#platform' },
  { name: 'Contact Us', href: '#contact' },
]

// base: prefix for in-page links ('' on the main site, '/' on other pages like /business)
export default function Header({ base = '', onSelectTab }) {
  const hrefOf = (l) => (l.abs ? l.href : base + l.href)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-[72px] transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-[0_4px_20px_-4px_rgba(10,42,143,0.08)] border-b border-plum/10'
          : 'bg-pale/80 backdrop-blur-sm border-b border-plum/5'
      }`}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-5 max-sm:pl-4 md:px-8 lg:gap-6">
        {/* LOGO */}
        {/* hover scale sirf desktop par: mobile par transform badge ki centering bigaad deta hai */}
        <a href={`${base}#home`} className="flex shrink-0 items-center gap-2 transition-transform lg:origin-left lg:hover:scale-[1.02]">
          <Brand centerBadge />
        </a>

        {/* DESKTOP NAVIGATION LINKS */}
        <nav aria-label="Main Navigation" className="hidden min-w-0 flex-1 items-center justify-center lg:flex lg:gap-3.5 xl:gap-5">
          {LINKS.map((link) => (
            <a
              key={link.name}
              href={hrefOf(link)}
              onClick={() => link.tab && onSelectTab?.(link.tab)}
              className="whitespace-nowrap text-[12px] font-medium text-plum/80 xl:text-[13px] transition-colors hover:text-brand"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* RIGHT ACTION CTA */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex lg:justify-end">
          <Button href={`${base}#contact`} className="!min-h-10 !px-4 !py-2 !text-xs xl:!text-sm whitespace-nowrap">
            Get Started<ArrowRight size={15} aria-hidden="true" />
          </Button>
        </div>

        {/* MOBILE HAMBURGER TOGGLE */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-plum/15 text-plum transition-colors hover:bg-mist/50 lg:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close Menu' : 'Open Menu'}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      {mobileOpen && (
        <div className="border-b border-plum/10 bg-white/95 px-5 py-5 shadow-xl backdrop-blur-lg lg:hidden">
          <nav className="flex flex-col gap-3">
            {LINKS.map((link) => (
              <a
                key={link.name}
                href={hrefOf(link)}
                onClick={() => {
                  if (link.tab) onSelectTab?.(link.tab)
                  setMobileOpen(false)
                }}
                className="rounded-lg px-3 py-2 text-base font-medium text-plum transition-colors hover:bg-mist/40 hover:text-brand"
              >
                {link.name}
              </a>
            ))}
            <div className="mt-2 pt-3 border-t border-plum/10">
              <Button
                href={`${base}#showcase`}
                onClick={() => setMobileOpen(false)}
                className="w-full !min-h-11 justify-center !text-sm"
              >
                Explore Platform <ArrowRight size={15} aria-hidden="true" />
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

