import { X, Plus, Minus, ShoppingBag, Trash2, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import { formatPriceToman } from '../data/coffeeLines'

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onClearCart,
}) {
  const [checkedOut, setCheckedOut] = useState(false)

  if (!isOpen) return null

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0)

  const handleCheckout = () => {
    setCheckedOut(true)
    setTimeout(() => {
      onClearCart()
      setCheckedOut(false)
      onClose()
    }, 1800)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-[#19100B] border-r border-[#C89B6E]/20 flex flex-col text-[#F5EFE6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#C89B6E]" />
            <h3 className="text-base font-bold">سبد خرید شما</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="بستن سبد خرید"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {checkedOut ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <CheckCircle2 className="w-14 h-14 text-[#C89B6E] mb-4" />
              <h4 className="text-lg font-bold mb-1">سفارش شما ثبت شد!</h4>
              <p className="text-sm text-[#F5EFE6]/70">
                قهوه شما تازه رُست و آماده ارسال می‌شود.
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 text-[#F5EFE6]/55">
              <ShoppingBag className="w-12 h-12 mb-3 opacity-35" />
              <p className="text-sm">سبد خرید شما فعلاً خالی است.</p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10"
              >
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#2A1B12] shrink-0">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#5A321E] to-[#1C100A]" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold truncate">{item.title}</div>
                  {item.subtitle && (
                    <div className="text-[11px] text-[#F5EFE6]/60 truncate mt-0.5">
                      {item.subtitle}
                    </div>
                  )}
                  <div className="text-xs font-semibold text-[#C89B6E] mt-1.5">
                    {formatPriceToman(item.price)}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 bg-black/30 rounded-xl p-1 border border-white/10">
                  <button
                    type="button"
                    onClick={() => onUpdateQty(item.id, item.qty + 1)}
                    className="w-7 h-7 rounded-lg hover:bg-white/10 flex items-center justify-center cursor-pointer"
                    aria-label="افزایش"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-5 text-center text-xs font-bold">
                    {new Intl.NumberFormat('fa-IR').format(item.qty)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateQty(item.id, item.qty - 1)}
                    className="w-7 h-7 rounded-lg hover:bg-white/10 flex items-center justify-center cursor-pointer"
                    aria-label="کاهش"
                  >
                    {item.qty === 1 ? (
                      <Trash2 className="w-3.5 h-3.5 text-red-400" />
                    ) : (
                      <Minus className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && !checkedOut && (
          <div className="p-5 border-t border-white/10 bg-[#140D09]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-[#F5EFE6]/70">جمع کل سفارش</span>
              <span className="text-lg font-extrabold text-[#E6C29F]">
                {formatPriceToman(total)}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full py-3.5 rounded-2xl bg-[#C89B6E] hover:bg-[#D5AB80] active:scale-[0.98] text-[#140D09] font-bold text-sm transition-all cursor-pointer"
            >
              تکمیل و ثبت سفارش
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
