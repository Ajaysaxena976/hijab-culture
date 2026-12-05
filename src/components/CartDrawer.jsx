import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import { formatMoney } from '../utils/format.js';

export default function CartDrawer() {
  const navigate = useNavigate();
  const {
    catalog,
    assets,
    cart,
    totalCount,
    totalAmount,
    drawerOpen,
    setDrawerOpen,
    checkoutDone,
    setCheckoutDone,
    updateCartQty,
    removeCartItem,
  } = useStore();

  return (
    <aside
      className="drawer"
      aria-label="Shopping cart"
      aria-hidden={!drawerOpen}
    >
      <div className="drawer-head">
        <div className="drawer-title-group">
          <h2 className="drawer-title">Cart</h2>
          <span className="drawer-count">{totalCount}</span>
        </div>
        <button
          type="button"
          className="drawer-close"
          aria-label="Close cart"
          onClick={() => setDrawerOpen(false)}
        >
          ×
        </button>
      </div>

      <div className="drawer-body">
        {checkoutDone ? (
          <div style={{ padding: '44px 0', textAlign: 'left' }}>
            <p
              style={{
                fontSize: '12px',
                letterSpacing: '0.16em',
                color: '#746A5E',
                margin: '0 0 10px 0',
              }}
            >
              ORDER RESERVED
            </p>
            <h3
              style={{
                fontSize: '22px',
                fontWeight: 600,
                margin: '0 0 12px 0',
              }}
            >
              Thank you for your Hijab Culture order.
            </h3>
            <p
              style={{
                fontSize: '14px',
                lineHeight: 1.6,
                color: '#6F665C',
                margin: '0 0 24px 0',
              }}
            >
              Our atelier is preparing your custom burkha tailoring. Each piece
              is steamed, pressed, and boxed in signature ivory linen.
            </p>
            <button
              type="button"
              className="drawer-checkout"
              onClick={() => {
                setCheckoutDone(false);
                setDrawerOpen(false);
              }}
            >
              Return to The Rail
            </button>
          </div>
        ) : cart.length === 0 ? (
          <div style={{ padding: '48px 0', color: '#746A5E', fontSize: '15px' }}>
            Your bag is empty. Select a burkha from the rail to begin.
          </div>
        ) : (
          cart.map((item) => {
            const thumbSrc = assets
              ? assets[item.k]?.frontUrl
              : catalog[item.k]?.src;
            const targetId = item.productId || catalog[item.k]?.id || item.k;

            return (
              <div
                key={item.id}
                className={`drawer-row${item.isNew ? ' is-entering' : ''}`}
              >
                <button
                  type="button"
                  className="drawer-thumb"
                  style={{ border: 0, padding: 0, cursor: 'pointer' }}
                  aria-label={`View ${item.name}`}
                  onClick={() => {
                    setDrawerOpen(false);
                    navigate(`/product/${targetId}`);
                  }}
                >
                  {thumbSrc && (
                    <img
                      src={thumbSrc}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                    />
                  )}
                </button>

                <div>
                  <button
                    type="button"
                    className="drawer-item-name"
                    style={{
                      background: 'none',
                      border: 0,
                      padding: 0,
                      textAlign: 'left',
                      cursor: 'pointer',
                    }}
                    onClick={() => {
                      setDrawerOpen(false);
                      navigate(`/product/${targetId}`);
                    }}
                  >
                    {item.name}
                  </button>
                  <div className="drawer-item-meta">
                    Size {item.size}
                    {item.length ? ` · ${item.length}` : ''}
                    <br />
                    {formatMoney(item.price)}
                  </div>
                  <div className="drawer-controls">
                    <div className="qty-stepper">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() => updateCartQty(item.id, -1)}
                      >
                        −
                      </button>
                      <span>{item.qty}</span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => updateCartQty(item.id, 1)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className="trash-btn"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => removeCartItem(item.id)}
                    >
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3 6h18" />
                        <path d="M8 6V4h8v2" />
                        <path d="M6 6l1 14h10l1-14" />
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="drawer-line-total">
                  {formatMoney(item.price * item.qty)}
                </div>
              </div>
            );
          })
        )}
      </div>

      {!checkoutDone && (
        <div className="drawer-foot">
          <div className="drawer-total-row">
            <span>Estimated total</span>
            <span className="drawer-total-amount">
              {formatMoney(totalAmount)}
            </span>
          </div>
          <p className="drawer-note">
            Taxes and shipping calculated at checkout.
          </p>
          <button
            type="button"
            className="drawer-checkout"
            disabled={cart.length === 0}
            onClick={() => {
              if (cart.length > 0) setCheckoutDone(true);
            }}
          >
            Checkout
          </button>
        </div>
      )}
    </aside>
  );
}
