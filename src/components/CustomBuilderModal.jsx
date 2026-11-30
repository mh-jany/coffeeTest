import { useState } from 'react'
import { X, Check, Sparkles } from 'lucide-react'
import { formatPriceToman } from '../data/coffeeLines'

const BEAN_RATIOS = [
  { id: 'arabica-100', label: '۱۰۰٪ عربیکا', note: 'معطر و ملایم', extra: 90000 },
  { id: 'arabica-80', label: '۸۰٪ عربیکا • ۲۰٪ روبوستا', note: 'متعادل و کرمادار', extra: 40000 },
  { id: 'blend-50', label: '۵۰٪ عربیکا • ۵۰٪ روبوستا', note: 'پرکافئین و کلاسیک', extra: 0 },
]

const ROAST_LEVELS = [
  { id: 'light', label: 'رُست لایت', note: 'اسیدیته میوه‌ای' },
  { id: 'medium', label: 'رُست مدیوم', note: 'تعادل شیرینی و تلخی' },
  { id: 'dark', label: 'رُست مدیوم-دارک', note: 'شکلاتی و غلیظ' },
]

const GRIND_TYPES = [
  { id: 'whole', label: 'دانه کامل (آسیاب‌نشده)' },
  { id: 'espresso', label: 'اسپرسوساز خانگی / صنعتی' },
  { id: 'moka', label: 'موکاپات' },
  { id: 'v60', label: 'دمی / کمکس / فرنچ‌پرس' },
]

export function CustomBuilderModal({ isOpen, onClose, onAddCustom }) {
  const [ratio, setRatio] = useState(BEAN_RATIOS[1])
  const [roast, setRoast] = useState(ROAST_LEVELS[1])
  const [grind, setGrind] = useState(GRIND_TYPES[0])

  if (!isOpen) return null

  const totalPrice = 450000 + ratio.extra

  const handleSubmit = () => {
    onAddCustom({
      id: `custom-${ratio.id}-${roast.id}-${grind.id}`,
      title: `میکس اختصاصی (${ratio.label})`,
      subtitle: `${roast.label} • آسیاب: ${grind.label}`,
      price: totalPrice,
      unit: '۲۵۰ گرم',
      image: '/images/hero-beans.jpg',
    })
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/75 backdrop-blur-sm p-0 md:p-4"
      onClick={onClose}
    >
      <div
        className="w-full md:max-w-lg bg-[#1C120D] border border-[#C89B6E]/25 rounded-t-3xl md:rounded-3xl p-5 md:p-6 text-[#F5EFE6] shadow-2xl max-h-[90dvh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full bg-[#C89B6E]/15 border border-[#C89B6E]/30 flex items-center justify-center text-[#C89B6E]">
              <Sparkles className="w-4 h-4" />
            </span>
            <div>
              <h3 className="text-lg font-bold">قهوه خودت رو بساز</h3>
              <p className="text-xs text-[#C89B6E]/80">بسته ۲۵۰ گرمی تازه‌رُست</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
            aria-label="بستن"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-5">
          {/* Bean Ratio */}
          <div>
            <p className="text-xs font-semibold text-[#C89B6E] mb-2.5">۱. ترکیب دانه</p>
            <div className="grid grid-cols-1 gap-2">
              {BEAN_RATIOS.map((item) => {
                const selected = ratio.id === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setRatio(item)}
                    className={`flex items-center justify-between p-3 rounded-2xl border text-right transition-all ${
                      selected
                        ? 'border-[#C89B6E] bg-[#C89B6E]/15'
                        : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06]'
                    }`}
                  >
                    <div>
                      <div className="text-sm font-semibold">{item.label}</div>
                      <div className="text-xs text-[#F5EFE6]/60 mt-0.5">{item.note}</div>
                    </div>
                    {selected && <Check className="w-4 h-4 text-[#C89B6E]" />}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Roast Level */}
          <div>
            <p className="text-xs font-semibold text-[#C89B6E] mb-2.5">۲. درجه رُست</p>
            <div className="grid grid-cols-3 gap-2">
              {ROAST_LEVELS.map((item) => {
                const selected = roast.id === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setRoast(item)}
                    className={`p-2.5 rounded-2xl border text-center transition-all ${
                      selected
                        ? 'border-[#C89B6E] bg-[#C89B6E]/15'
                        : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06]'
                    }`}
                  >
                    <div className="text-xs font-semibold">{item.label}</div>
                    <div className="text-[11px] text-[#F5EFE6]/55 mt-0.5">{item.note}</div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Grind Type */}
          <div>
            <p className="text-xs font-semibold text-[#C89B6E] mb-2.5">۳. نوع آسیاب</p>
            <div className="grid grid-cols-2 gap-2">
              {GRIND_TYPES.map((item) => {
                const selected = grind.id === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setGrind(item)}
                    className={`p-2.5 rounded-xl border text-xs font-medium text-right transition-all ${
                      selected
                        ? 'border-[#C89B6E] bg-[#C89B6E]/15 text-[#F5EFE6]'
                        : 'border-white/10 bg-white/[0.03] text-[#F5EFE6]/75 hover:bg-white/[0.06]'
                    }`}
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
          <div>
            <div className="text-[11px] text-[#F5EFE6]/60">قیمت نهایی بسته</div>
            <div className="text-base font-bold text-[#E6C29F]">
              {formatPriceToman(totalPrice)}
            </div>
          </div>
          <button
            type="button"
            onClick={handleSubmit}
            className="flex-1 py-3.5 px-5 rounded-2xl bg-[#C89B6E] hover:bg-[#D5AB80] active:scale-[0.98] text-[#140D09] font-bold text-sm transition-all cursor-pointer"
          >
            افزودن ترکیب به سبد
          </button>
        </div>
      </div>
    </div>
  )
}
