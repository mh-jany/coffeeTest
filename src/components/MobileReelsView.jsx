import { useEffect, useRef, useState } from 'react'
import { ChevronUp, ShoppingBag, Sparkles, Coffee } from 'lucide-react'
import { COFFEE_SLIDES, formatPriceToman } from '../data/coffeeLines'
import { CoffeeBeanPattern } from './CoffeeBeanPattern'

export function MobileReelsView({
  onOpenBuilder,
  onAddToCart,
  onOpenCart,
  cartCount,
}) {
  const containerRef = useRef(null)
  const slideRefs = useRef([])
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const root = containerRef.current
    if (!root) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-index'))
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx)
            }
          }
        }
      },
      {
        root,
        threshold: 0.6,
      },
    )

    slideRefs.current.forEach((el) => {
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToSlide = (idx) => {
    const target = slideRefs.current[idx]
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="relative md:hidden w-full h-[100dvh] bg-[#140D09] overflow-hidden">
      {/* Floating Minimal Top Bar */}
      <header className="fixed top-0 inset-x-0 z-30 flex items-center justify-between px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-3 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#140D09]/55 backdrop-blur-md border border-[#C89B6E]/25">
          <Coffee className="w-4 h-4 text-[#C89B6E]" />
          <span className="text-xs font-bold tracking-wide text-[#F5EFE6]">
            رُستری بُن
          </span>
        </div>

        <button
          type="button"
          onClick={onOpenCart}
          className="pointer-events-auto relative w-10 h-10 rounded-full bg-[#140D09]/55 backdrop-blur-md border border-[#C89B6E]/25 flex items-center justify-center text-[#F5EFE6] active:scale-95 transition-transform"
          aria-label="سبد خرید"
        >
          <ShoppingBag className="w-4 h-4" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-[#C89B6E] text-[#140D09] text-[10px] font-extrabold flex items-center justify-center">
              {new Intl.NumberFormat('fa-IR').format(cartCount)}
            </span>
          )}
        </button>
      </header>

      {/* Left-side Reels Progress Indicators */}
      <nav
        aria-label="موقعیت بنرها"
        className="fixed left-3.5 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-2"
      >
        {COFFEE_SLIDES.map((slide, idx) => {
          const isCurrent = idx === activeIndex
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`بنر ${idx + 1}: ${slide.title}`}
              className={`rounded-full transition-all duration-300 ${
                isCurrent
                  ? 'w-1.5 h-6 bg-[#C89B6E] shadow-[0_0_12px_rgba(200,155,110,0.6)]'
                  : 'w-1.5 h-1.5 bg-white/30 hover:bg-white/55'
              }`}
            />
          )
        })}
      </nav>

      {/* Fullscreen Vertical Snap Container */}
      <main ref={containerRef} className="reels-container">
        {COFFEE_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex
          return (
            <section
              key={slide.id}
              ref={(el) => {
                slideRefs.current[idx] = el
              }}
              data-index={idx}
              data-active={isActive ? 'true' : 'false'}
              className="reel-slide flex flex-col justify-end"
              style={
                !slide.image && slide.bgStyle
                  ? { background: slide.bgStyle }
                  : undefined
              }
            >
              {/* Background Visual */}
              {slide.image ? (
                <>
                  <img
                    src={slide.image}
                    alt={slide.title}
                    loading={idx <= 1 ? 'eager' : 'lazy'}
                    decoding="async"
                    className={`reel-bg-zoom absolute inset-0 w-full h-full object-cover ${
                      slide.imagePosition || 'object-center'
                    }`}
                  />
                  {slide.gradientOverlay && (
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{ background: slide.gradientOverlay }}
                    />
                  )}
                </>
              ) : (
                <div className="reel-bg-zoom absolute inset-0 flex items-center justify-center pointer-events-none">
                  <CoffeeBeanPattern className="w-80 h-80 text-[#C89B6E] opacity-70 -translate-y-16" />
                </div>
              )}

              {/* Readability Scrim */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to top, rgba(16,10,7,0.97) 0%, rgba(16,10,7,0.78) 38%, rgba(16,10,7,0.22) 72%, rgba(16,10,7,0.35) 100%)',
                }}
              />

              {/* Subtle Classic Frame Line for Hero */}
              {slide.isHero && (
                <div className="absolute inset-4 rounded-3xl border border-[#C89B6E]/15 pointer-events-none" />
              )}

              {/* Bottom Content Overlay */}
              <div className="relative z-10 px-6 pl-9 pb-[max(1.75rem,env(safe-area-inset-bottom))] max-w-lg">
                {/* Badge */}
                <div className="reel-reveal inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C89B6E]/15 border border-[#C89B6E]/35 text-[#E6C29F] text-xs font-medium mb-3 backdrop-blur-sm">
                  {slide.isHero && <Sparkles className="w-3.5 h-3.5" />}
                  <span>{slide.badge}</span>
                </div>

                {/* Title */}
                <h1
                  className={`reel-reveal delay-1 font-black text-[#F5EFE6] tracking-tight ${
                    slide.isHero
                      ? 'text-[2.15rem] leading-[1.22] mb-2.5'
                      : 'text-[1.75rem] leading-[1.28] mb-2'
                  }`}
                >
                  {slide.title}
                </h1>

                {/* Subtitle */}
                <p className="reel-reveal delay-2 text-sm text-[#F5EFE6]/80 leading-relaxed mb-4">
                  {slide.subtitle}
                </p>

                {/* Specs Pills */}
                <div className="reel-reveal delay-2 flex flex-wrap gap-1.5 mb-5">
                  {slide.specs.map((spec) => (
                    <span
                      key={spec}
                      className="px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/10 text-[11px] text-[#F5EFE6]/80"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                {/* Price + Action */}
                <div className="reel-reveal delay-3 space-y-3">
                  {slide.price && (
                    <div className="flex items-baseline justify-between px-1">
                      <span className="text-xs text-[#F5EFE6]/60">
                        {slide.pricePrefix ? `${slide.pricePrefix} ` : ''}بسته{' '}
                        {slide.unit}
                      </span>
                      <span className="text-lg font-extrabold text-[#E6C29F]">
                        {formatPriceToman(slide.price)}
                      </span>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      if (slide.ctaAction === 'builder') {
                        onOpenBuilder()
                      } else {
                        onAddToCart(slide)
                      }
                    }}
                    className="w-full py-3.5 px-5 rounded-2xl bg-[#C89B6E] hover:bg-[#D5AB80] active:scale-[0.97] text-[#140D09] font-extrabold text-sm shadow-[0_10px_28px_-6px_rgba(200,155,110,0.45)] transition-transform duration-150 cursor-pointer"
                  >
                    {slide.ctaLabel}
                  </button>
                </div>

                {/* Swipe-up cue on first slide */}
                {slide.isHero && (
                  <button
                    type="button"
                    onClick={() => scrollToSlide(1)}
                    className="reel-reveal delay-4 w-full mt-5 flex flex-col items-center gap-1 text-[#C89B6E]/85 text-[11px] font-medium"
                  >
                    <ChevronUp className="w-4 h-4 animate-float-slow" />
                    <span>برای دیدن لاین‌ها به بالا بکشید</span>
                  </button>
                )}
              </div>
            </section>
          )
        })}
      </main>
    </div>
  )
}
