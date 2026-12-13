import { useState } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';

const PICKUP_SLOTS = ['ASAP (10 min)', 'In 20 min', 'In 45 min'];

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    orderPlaced,
    closeCart,
    updateQuantity,
    removeItem,
    placeOrder,
    resetOrder,
  } = useCartStore();

  const [pickup, setPickup] = useState(PICKUP_SLOTS[0]);

  if (!isCartOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  return (
    <div className="drawer-backdrop" onClick={closeCart}>
      <aside
        className="drawer-panel"
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header" style={{ marginBottom: 0 }}>
          <div>
            <span className="eyebrow" style={{ marginBottom: '0.2rem' }}>
              Your Tray
            </span>
            <h3 className="drink-name" style={{ fontSize: '1.8rem' }}>
              Order Summary
            </h3>
          </div>
          <button className="icon-close" onClick={closeCart} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        {orderPlaced ? (
          <div className="order-success">
            <CheckCircle2 size={54} color="#d4a373" style={{ margin: '0 auto' }} />
            <h3>Brewing Started</h3>
            <p className="drink-desc">
              Your handcrafted order is queued at the bar and will be ready{' '}
              <strong>{pickup.toLowerCase()}</strong>.
            </p>
            <button className="modal-submit" onClick={resetOrder}>
              Continue Exploring
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="order-success">
            <p className="drink-desc">
              Your tray is empty. Select any drink from the bar menu to
              customize your cup.
            </p>
          </div>
        ) : (
          <>
            <div className="drawer-items">
              {items.map((item) => (
                <div key={item.cartKey} className="cart-item">
                  <div className="cart-item-top">
                    <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }}>
                      {item.drink.name}
                    </strong>
                    <button
                      onClick={() => removeItem(item.cartKey)}
                      style={{ color: 'var(--text-muted)' }}
                      aria-label="Remove item"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  <div className="cart-item-meta">
                    {item.customization.temp} • {item.customization.size} •{' '}
                    {item.customization.milk} Milk
                    {item.customization.extraShots > 0
                      ? ` • +${item.customization.extraShots} Shot`
                      : ''}
                  </div>

                  <div className="cart-item-bottom">
                    <div className="qty-controls">
                      <button
                        className="qty-btn"
                        onClick={() => updateQuantity(item.cartKey, -1)}
                      >
                        <Minus size={13} />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        className="qty-btn"
                        onClick={() => updateQuantity(item.cartKey, 1)}
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                    <span className="drink-price">
                      ${(item.unitPrice * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="drawer-footer">
              <div className="option-group" style={{ marginBottom: '1rem' }}>
                <span className="option-label">Pickup Time</span>
                <div className="option-grid">
                  {PICKUP_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      className={`option-pill ${pickup === slot ? 'selected' : ''}`}
                      onClick={() => setPickup(slot)}
                      style={{ fontSize: '0.76rem', padding: '0.55rem 0.5rem' }}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="total-row">
                <span>Total</span>
                <span style={{ color: 'var(--gold-bright)' }}>
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              <button className="modal-submit" style={{ marginTop: 0 }} onClick={placeOrder}>
                Place Order
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}