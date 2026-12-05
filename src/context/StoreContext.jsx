import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { INITIAL_CART, PRODUCTS } from '../constants/index.js';
import { loadSingleGarment } from '../utils/garmentProcessor.js';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  // Currently sourced from constants; ready to swap with an API call later
  const [catalog] = useState(PRODUCTS);
  const [assets, setAssets] = useState(null);
  const [cart, setCart] = useState(INITIAL_CART);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [railScrollAction, setRailScrollAction] = useState(null);

  const bagBtnRef = useRef(null);
  const bagBadgeRef = useRef(null);

  // Process studio garment images into transparent front/back/side canvases once
  useEffect(() => {
    let cancelled = false;

    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    const imagesReady = Promise.all(catalog.map(loadSingleGarment));
    const failsafe = new Promise((resolve) => setTimeout(resolve, 2500));

    Promise.race([
      Promise.all([fontsReady, imagesReady]).then(([, processed]) => processed),
      failsafe.then(() => null),
    ]).then((maybeProcessed) => {
      if (cancelled) return;
      if (maybeProcessed) {
        setAssets(maybeProcessed);
      } else {
        imagesReady.then((processed) => {
          if (!cancelled) setAssets(processed);
        });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [catalog]);

  // Sync body drawer class for layout slide transition
  useEffect(() => {
    document.body.classList.toggle('drawer-open', drawerOpen);
  }, [drawerOpen]);

  const animateBag = useCallback(() => {
    bagBadgeRef.current?.animate(
      [
        { transform: 'scale(1)' },
        { transform: 'scale(1.45)' },
        { transform: 'scale(1)' },
      ],
      {
        duration: 500,
        easing: 'cubic-bezier(0.3, 1.6, 0.5, 1)',
      }
    );

    bagBtnRef.current?.animate(
      [
        { transform: 'scale(1) rotate(0deg)' },
        { transform: 'scale(1.22) rotate(-6deg)', offset: 0.4 },
        { transform: 'scale(0.94) rotate(2deg)', offset: 0.72 },
        { transform: 'scale(1) rotate(0deg)' },
      ],
      {
        duration: 520,
        easing: 'ease-out',
      }
    );
  }, []);

  const addToCart = useCallback(
    (piece, size = 'M', length = '56"') => {
      setCart((prev) => {
        const existingIdx = prev.findIndex(
          (item) =>
            item.k === piece.k &&
            item.size === size &&
            (item.length || '56"') === length
        );
        if (existingIdx >= 0) {
          return prev.map((item, idx) =>
            idx === existingIdx
              ? { ...item, qty: item.qty + 1, isNew: true }
              : item
          );
        }
        return [
          {
            id: `${piece.k}-${size}-${Date.now()}`,
            k: piece.k,
            productId: piece.id,
            name: piece.name,
            fabric: piece.fabric,
            size,
            length,
            price: piece.price,
            qty: 1,
            isNew: true,
          },
          ...prev,
        ];
      });
      setCheckoutDone(false);
      animateBag();
    },
    [animateBag]
  );

  const updateCartQty = useCallback((id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item
        )
        .filter((item) => item.qty > 0)
    );
  }, []);

  const removeCartItem = useCallback((id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const triggerRailScroll = useCallback((mode) => {
    // mode: 'start' | 'center'
    setRailScrollAction({ mode, ts: Date.now() });
  }, []);

  const totalCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const totalAmount = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  const value = useMemo(
    () => ({
      catalog,
      assets,
      cart,
      totalCount,
      totalAmount,
      drawerOpen,
      setDrawerOpen,
      checkoutDone,
      setCheckoutDone,
      activeModal,
      setActiveModal,
      searchQuery,
      setSearchQuery,
      bagBtnRef,
      bagBadgeRef,
      addToCart,
      updateCartQty,
      removeCartItem,
      railScrollAction,
      triggerRailScroll,
    }),
    [
      catalog,
      assets,
      cart,
      totalCount,
      totalAmount,
      drawerOpen,
      checkoutDone,
      activeModal,
      searchQuery,
      addToCart,
      updateCartQty,
      removeCartItem,
      railScrollAction,
      triggerRailScroll,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
