import { useState } from 'react'
import { Check } from 'lucide-react'
import { MobileReelsView } from './components/MobileReelsView'
import { DesktopStoreView } from './components/DesktopStoreView'
import { CustomBuilderModal } from './components/CustomBuilderModal'
import { CartDrawer } from './components/CartDrawer'

export function App() {
  const [cart, setCart] = useState([])
  const [isBuilderOpen, setIsBuilderOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  const showToast = (msg) => {
    setToastMessage(msg)
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? '' : prev))
    }, 2200)
  }

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        )
      }
      return [...prev, { ...product, qty: 1 }]
    })
    showToast(`«${product.title}» به سبد اضافه شد`)
  }

  const handleUpdateQty = (id, nextQty) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== id))
      return
    }
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: nextQty } : item)),
    )
  }

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)

  return (
    <>
      <MobileReelsView
        onOpenBuilder={() => setIsBuilderOpen(true)}
        onAddToCart={handleAddToCart}
        onOpenCart={() => setIsCartOpen(true)}
        cartCount={cartCount}
      />

      <DesktopStoreView
        onOpenBuilder={() => setIsBuilderOpen(true)}
        onAddToCart={handleAddToCart}
        onOpenCart={() => setIsCartOpen(true)}
        cartCount={cartCount}
      />

      <CustomBuilderModal
        isOpen={isBuilderOpen}
        onClose={() => setIsBuilderOpen(false)}
        onAddCustom={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onClearCart={() => setCart([])}
      />

      {/* Lightweight Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#241710]/95 border border-[#C89B6E]/40 text-xs font-semibold text-[#F5EFE6] shadow-xl backdrop-blur-md">
          <Check className="w-4 h-4 text-[#C89B6E]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  )
}

export default App
