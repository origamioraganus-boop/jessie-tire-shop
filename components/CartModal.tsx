'use client';

import Image from 'next/image';
import { useCart } from '@/contexts/CartContext';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartModal({ isOpen, onClose }: CartModalProps) {
  const { cart, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  const handleCheckout = () => {
    window.open('https://stripe.com', '_blank');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed top-16 right-4 w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-lg shadow-2xl z-50 max-h-[calc(100vh-5rem)] overflow-hidden flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-zinc-800 bg-blue-600 text-white">
          <h2 className="text-xl font-bold">Shopping Cart</h2>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 text-2xl leading-none"
          >
            ×
          </button>
      </div>

      {/* Cart Content */}
      <div className="flex-1 overflow-y-auto p-4">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-zinc-400 text-lg">Your cart is empty</p>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 pb-4 border-b border-zinc-800 last:border-b-0"
                  >
                    <div className="relative w-20 h-20 flex-shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover rounded"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm truncate text-zinc-100">
                        {item.name}
                      </h3>
                      <p className="text-zinc-400 text-xs">{item.category}</p>
                      <p className="font-semibold text-sm mt-1 text-zinc-100">
                        ${item.price.toFixed(2)}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 rounded bg-zinc-800 hover:bg-zinc-700 text-sm text-zinc-100"
                        >
                          -
                        </button>
                        <span className="w-6 text-center text-sm text-zinc-100">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 rounded bg-zinc-800 hover:bg-zinc-700 text-sm text-zinc-100"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-400 text-xs"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Total */}
              <div className="mt-4 pt-4 border-t border-zinc-800">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-semibold text-zinc-100">Total:</span>
                  <span className="text-xl font-bold text-blue-400">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>
            </>
          )}
      </div>

      {/* Footer Actions */}
      {cart.length > 0 && (
          <div className="p-4 border-t border-zinc-800 bg-zinc-950 space-y-2">
            <button
              onClick={handleCheckout}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-500 transition-colors font-semibold"
            >
              Proceed to Checkout (Stripe)
            </button>
            <button
              onClick={clearCart}
              className="w-full bg-zinc-800 text-zinc-100 py-2 rounded-lg hover:bg-zinc-700 transition-colors text-sm"
            >
              Clear Cart
            </button>
          </div>
      )}
    </div>
  );
}

