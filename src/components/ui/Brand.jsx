// centerBadge: from `lg` up, the AI badge is centered in the free space right of the name.
// Below `lg`, the AI badge sits in the middle of the nearest positioned
// parent (the header). left uses max() so it never overlaps the name on very narrow screens.
export default function Brand({ light = false, centerBadge = false }) {
  return (
    <span className={`flex items-center gap-2.5 ${centerBadge ? 'max-lg:gap-1.5 lg:flex-1' : ''}`}>
      <img
        src="/glovion-g-sm.png"
        alt=""
        width="44"
        height="44"
        className={`w-auto ${light ? 'h-10' : 'h-9'} ${centerBadge ? 'max-lg:h-10 lg:h-11' : ''}`}
        style={{
          display: 'block',
          filter: light ? 'drop-shadow(0 0 8px rgba(125,211,252,0.55))' : 'drop-shadow(0 2px 4px rgba(29,78,216,0.25))',
        }}
      />
      <span className={`inline-flex items-center gap-2 ${centerBadge ? 'lg:flex-1 lg:gap-0' : ''}`}>
        <span
          className={`font-serif text-2xl font-bold leading-none tracking-tight ${
            centerBadge ? 'max-lg:text-[length:clamp(1.5rem,calc(13.9vw_-_1.55rem),1.75rem)] lg:text-[length:1.875rem]' : ''
          } ${light ? 'festive-bright-text' : 'festive-animated-text'}`}
        >
          Glovion
        </span>
        <img
          src="/ai-badge.gif"
          alt="AI"
          className={
            centerBadge
              ? 'h-11 w-11 lg:mx-auto lg:-translate-y-[3px] max-lg:absolute max-lg:left-[max(50%,11.25rem)] max-lg:top-1/2 max-lg:-translate-x-1/2 max-lg:-translate-y-1/2'
              : 'h-7 w-7 sm:h-8 sm:w-8'
          }
          style={{ pointerEvents: 'none', display: 'block', marginBlock: 'auto' }}
        />
      </span>
    </span>
  )
}
