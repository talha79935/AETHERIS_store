'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/lib/context/CartContext';

export default function CartDrawer() {
  const cart = useCart();

  return (
    <AnimatePresence>
      {cart.isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => cart.toggleCart()}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-[#13151a] border-l border-white/5 z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                Your Cart
                <span className="bg-[#66FCF1]/10 text-[#66FCF1] text-xs py-1 px-2 rounded-full">
                  {cart.itemCount}
                </span>
              </h2>
              <button
                onClick={() => cart.toggleCart()}
                className="text-white/50 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {cart.items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                  <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center">
                    <svg className="w-12 h-12 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xl text-white font-medium mb-2">Your cart is empty</p>
                    <p className="text-[#C5C6C7]/60 text-sm">Looks like you haven&apos;t added anything yet.</p>
                  </div>
                  <button
                    onClick={() => cart.toggleCart()}
                    className="px-8 py-3 rounded-full bg-white/5 text-white hover:bg-white/10 transition-colors border border-white/10 font-medium"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <motion.div 
                  className="space-y-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {cart.items.map((item, index) => (
                    <motion.div 
                      key={item.id} 
                      className="flex gap-4 group"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      {/* Product image placeholder */}
                      <div className="w-20 h-20 rounded-xl flex-shrink-0 bg-gradient-to-br from-[#1a1d25] to-[#252830] flex items-center justify-center overflow-hidden">
                        <img
                          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop"
                          alt={item.name}
                          className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"
                          loading="lazy"
                        />
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex justify-between items-start gap-2">
                          <h3 className="text-white font-medium truncate">{item.name}</h3>
                          <button
                            onClick={() => cart.removeFromCart(item.id)}
                            className="text-white/20 hover:text-red-400 transition-colors flex-shrink-0"
                          >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                        <p className="text-[#66FCF1] font-medium">${item.price.toFixed(2)}</p>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center border border-white/10 rounded-lg">
                            <button
                              onClick={() => {
                                if (item.quantity <= 1) {
                                  cart.removeFromCart(item.id);
                                } else {
                                  cart.updateQuantity(item.id, item.quantity - 1);
                                }
                              }}
                              className="px-2 py-1 text-white/60 hover:text-white hover:bg-[#66FCF1]/10 rounded-l-lg transition-colors"
                            >
                              −
                            </button>
                            <span className="text-white text-sm w-8 text-center">{item.quantity}</span>
                            <button
                              onClick={() => cart.updateQuantity(item.id, item.quantity + 1)}
                              className="px-2 py-1 text-white/60 hover:text-white hover:bg-[#66FCF1]/10 rounded-r-lg transition-colors"
                            >
                              +
                            </button>
                          </div>
                          <span className="text-white/40 text-sm">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Footer */}
            {cart.items.length > 0 && (
              <div className="border-t border-white/5 p-6 bg-[#13151a]">
                <div className="space-y-3 mb-6 text-sm">
                  <div className="flex justify-between text-[#C5C6C7]">
                    <span>Subtotal</span>
                    <span>${cart.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[#C5C6C7]">
                    <span>Tax (8%)</span>
                    <span>${cart.tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[#C5C6C7]">
                    <span>Shipping</span>
                    <span>{cart.shipping === 0 ? 'Free' : `$${cart.shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="h-px bg-white/5 my-4" />
                  <div className="flex justify-between text-white text-lg font-bold">
                    <span>Total</span>
                    <span>${cart.total.toFixed(2)}</span>
                  </div>
                </div>
                <button className="w-full bg-gradient-to-r from-[#66FCF1] to-[#45e0d6] text-black font-bold py-4 rounded-xl hover:shadow-[0_0_20px_rgba(102,252,241,0.4)] transition-shadow">
                  Proceed to Checkout
                </button>
                <div className="mt-4 text-center">
                  <button
                    onClick={() => cart.toggleCart()}
                    className="text-[#C5C6C7]/60 hover:text-white text-sm transition-colors"
                  >
                    or Continue Shopping
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
