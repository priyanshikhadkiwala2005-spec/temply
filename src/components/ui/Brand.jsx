// mobileBadgeFirst: below `lg`, the AI badge sits at the upper-left corner of the G logo
// (and badge, logo and name are larger).
export default function Brand({ light = false, mobileBadgeFirst = false }) {
  return (
    <span className={`flex items-center gap-2.5 ${mobileBadgeFirst ? 'max-lg:gap-1.5' : ''}`}>
      <img
        src="/glovion-g-sm.png"
        alt=""
        width="44"
        height="44"
        className={`w-auto ${light ? 'h-10' : 'h-9'} ${mobileBadgeFirst ? 'max-lg:h-10' : ''}`}
        style={{
          display: 'block',
          filter: light ? 'drop-shadow(0 0 8px rgba(125,211,252,0.55))' : 'drop-shadow(0 2px 4px rgba(29,78,216,0.25))',
        }}
      />
      {/* `contents` lets the badge be ordered ahead of the logo */}
      <span className={`inline-flex items-center gap-2 ${mobileBadgeFirst ? 'max-lg:contents' : ''}`}>
        <span
          className={`font-serif text-2xl font-bold leading-none tracking-tight ${
            mobileBadgeFirst ? 'max-lg:text-[length:clamp(1.5rem,8vw,1.75rem)]' : ''
          } ${light ? 'festive-bright-text' : 'festive-animated-text'}`}
        >
          Glovion
        </span>
        <img
          src="/ai-badge.gif"
          alt="AI"
          className={
            mobileBadgeFirst
              ? 'relative z-10 h-11 w-11 max-lg:order-first max-lg:-mr-1 max-lg:-translate-y-2.5 lg:h-8 lg:w-8'
              : 'h-7 w-7 sm:h-8 sm:w-8'
          }
          style={{ pointerEvents: 'none', display: 'block', marginBlock: 'auto' }}
        />
      </span>
    </span>
  )
}
