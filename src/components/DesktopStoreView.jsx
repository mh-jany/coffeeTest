import { Coffee, ShoppingBag, Sparkles, ArrowLeft, Plus } from 'lucide-react'
import { COFFEE_SLIDES, formatPriceToman } from '../data/coffeeLines'
import { CoffeeBeanPattern } from './CoffeeBeanPattern'

export function DesktopStoreView({
  onOpenBuilder,
  onAddToCart,
  onOpenCart,
  cartCount,
}) {
  const hero = COFFEE_SLIDES[0]
  const lines = COFFEE_SLIDES.slice(1)

  return (
    <div className="hidden md:block min-h-screen bg-[#140D09] text-[#F5EFE6]">
      {/* Classic Sticky Navbar */}
      <header className="sticky top-0 z-30 border-b border-[#C89B6E]/15 bg-[#140D09]/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#C89B6E]/15 border border-[#C89B6E]/35 flex items-center justify-center text-[#C89B6E]">
              <Coffee className="w-5 h-5" />
            </div>
            <div>
              <div className="text-base font-extrabold tracking-tight">
                رُستری تخصصی بُن
              </div>
              <div className="text-[11px] text-[#C89B6E]/80">
                قهوه تازه‌رُست و ترکیب اختصاصی
              </div>
            </div>
          </div>

          <nav className="flex items-center gap-8 text-sm text-[#F5EFE6]/80">
            <a href="#hero" className="hover:text-[#C89B6E] transition-colors">
              خانه
            </a>
            <a href="#lines" className="hover:text-[#C89B6E] transition-colors">
              لاین‌های قهوه
            </a>
            <button
              type="button"
              onClick={onOpenBuilder}
              className="hover:text-[#C89B6E] transition-colors cursor-pointer"
            >
              ساخت قهوه اختصاصی
            </button>
          </nav>

          <button
            type="button"
            onClick={onOpenCart}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#C89B6E]/15 hover:bg-[#C89B6E]/25 border border-[#C89B6E]/30 text-sm font-semibold transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[#C89B6E]" />
            <span>سبد خرید</span>
            {cartCount > 0 && (
              <span className="min-w-5 h-5 px-1.5 rounded-full bg-[#C89B6E] text-[#140D09] text-xs font-extrabold flex items-center justify-center">
                {new Intl.NumberFormat('fa-IR').format(cartCount)}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Classic Minimal Hero Banner */}
      <section id="hero" className="max-w-6xl mx-auto px-6 py-14">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#C89B6E]/20 bg-[#1B110C] grid grid-cols-12 min-h-[500px]">
          <div className="col-span-7 p-12 flex flex-col justify-center relative z-10">
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-[#C89B6E]/15 border border-[#C89B6E]/30 text-[#E6C29F] text-xs font-medium mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{hero.badge}</span>
            </div>

            <h1 className="text-5xl font-black leading-[1.2] mb-5 text-[#F5EFE6]">
              {hero.title}
            </h1>

            <p className="text-base text-[#F5EFE6]/75 leading-relaxed max-w-xl mb-8">
              {hero.subtitle}
            </p>

            <div className="flex items-center gap-4 mb-8">
              <button
                type="button"
                onClick={onOpenBuilder}
                className="px-7 py-3.5 rounded-2xl bg-[#C89B6E] hover:bg-[#D5AB80] text-[#140D09] font-extrabold text-sm transition-all cursor-pointer shadow-lg shadow-[#C89B6E]/20"
              >
                {hero.ctaLabel}
              </button>
              <a
                href="#lines"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl border border-white/15 hover:border-[#C89B6E]/45 text-sm font-semibold text-[#F5EFE6] transition-colors"
              >
                <span>مشاهده لاین‌ها</span>
                <ArrowLeft className="w-4 h-4" />
              </a>
            </div>

            <div className="flex items-center gap-3 text-xs text-[#F5EFE6]/60">
              {hero.specs.map((spec) => (
                <span
                  key={spec}
                  className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/10"
                >
                  {spec}
                </span>
              ))}
            </div>
          </div>

          <div className="col-span-5 relative">
            <img
              src={hero.image}
              alt={hero.title}
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to left, transparent 40%, #1B110C 100%)',
              }}
            />
          </div>
        </div>
      </section>

      {/* Coffee Lines Showcase */}
      <section id="lines" className="max-w-6xl mx-auto px-6 py-12 pb-24">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs font-semibold text-[#C89B6E] mb-1.5">
              انتخاب بر اساس روش دم‌آوری
            </p>
            <h2 className="text-3xl font-extrabold">لاین‌های قهوه بُن</h2>
          </div>
          <p className="text-sm text-[#F5EFE6]/60">
            رُست تازه پس از ثبت هر سفارش
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {lines.map((line) => (
            <article
              key={line.id}
              className="group rounded-3xl border border-white/10 bg-[#1B110C] overflow-hidden flex flex-col hover:border-[#C89B6E]/40 transition-colors"
            >
              <div
                className="relative h-56 overflow-hidden"
                style={
                  !line.image && line.bgStyle
                    ? { background: line.bgStyle }
                    : undefined
                }
              >
                {line.image ? (
                  <img
                    src={line.image}
                    alt={line.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <CoffeeBeanPattern className="w-40 h-40 text-[#C89B6E] group-hover:scale-105 transition-transform duration-500" />
                  </div>
                )}
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#140D09]/75 backdrop-blur-md border border-white/10 text-[11px] text-[#E6C29F]">
                  {line.badge.split('•')[1]?.trim() || line.badge}
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-bold mb-2">{line.title}</h3>
                <p className="text-xs text-[#F5EFE6]/70 leading-relaxed mb-4 flex-1">
                  {line.subtitle}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {line.specs.slice(0, 2).map((spec) => (
                    <span
                      key={spec}
                      className="px-2 py-0.5 rounded-md bg-white/[0.04] text-[10px] text-[#F5EFE6]/70"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[10px] text-[#F5EFE6]/55">
                      {line.pricePrefix ? `${line.pricePrefix} ` : ''}
                      {line.unit}
                    </div>
                    <div className="text-sm font-extrabold text-[#E6C29F]">
                      {formatPriceToman(line.price)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      line.ctaAction === 'builder'
                        ? onOpenBuilder()
                        : onAddToCart(line)
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#C89B6E] hover:bg-[#D5AB80] text-[#140D09] text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>
                      {line.ctaAction === 'builder' ? 'طراحی' : 'افزودن'}
                    </span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
