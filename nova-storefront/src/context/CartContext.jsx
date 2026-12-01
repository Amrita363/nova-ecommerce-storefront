
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'nova-cart-v1';

function readCart() {
  try {
    const parsed = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || '[]'
    );

    return Array.isArray(parsed)
      ? parsed.filter(
          (item) =>
            item?.id &&
            item?.variant &&
            Number(item.quantity) > 0
        )
      : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(readCart);

  // Save cart in Local Storage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(cart)
      );
    } catch (error) {
      console.error('Cart persistence failed:', error);
    }
  }, [cart]);

  // Add a single product to cart
  const addItem = useCallback((product, variant) => {
    if (!product?.id || !variant || !product.inStock) {
      return false;
    }

    setCart((current) => {
      const exists = current.some(
        (item) =>
          item.id === product.id &&
          item.variant === variant
      );

      return exists
        ? current.map((item) =>
            item.id === product.id &&
            item.variant === variant
              ? {
                  ...item,
                  quantity: item.quantity + 1
                }
              : item
          )
        : [
            ...current,
            { ...product, variant, quantity: 1 }
          ];
    });

    return true;
  }, []);

  // Restore products from a deleted order
  const restoreItems = useCallback((items) => {
    if (!Array.isArray(items)) {
      return false;
    }

    const validItems = items.filter(
      (item) =>
        item?.id &&
        item?.variant &&
        Number.isInteger(Number(item.quantity)) &&
        Number(item.quantity) > 0
    );

    if (validItems.length === 0) {
      return false;
    }

    setCart((current) => {
      const updatedCart = [...current];

      validItems.forEach((item) => {
        const existingIndex = updatedCart.findIndex(
          (cartItem) =>
            cartItem.id === item.id &&
            cartItem.variant === item.variant
        );

        if (existingIndex !== -1) {
          updatedCart[existingIndex] = {
            ...updatedCart[existingIndex],
            quantity:
              Number(updatedCart[existingIndex].quantity) +
              Number(item.quantity)
          };
        } else {
          updatedCart.push({
            ...item,
            quantity: Number(item.quantity)
          });
        }
      });

      return updatedCart;
    });

    return true;
  }, []);

  // Change product quantity
  const changeQty = useCallback((id, variant, delta) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id && item.variant === variant
            ? {
                ...item,
                quantity: Math.max(
                  0,
                  item.quantity + delta
                )
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  // Remove individual product
  const removeItem = useCallback(
    (id, variant) => {
      setCart((current) =>
        current.filter(
          (item) =>
            !(item.id === id && item.variant === variant)
        )
      );
    },
    []
  );

  // Clear entire cart
  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  // Cart calculations
  const count = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (sum, item) =>
      sum + Number(item.price) * item.quantity,
    0
  );

  const gst = Math.round(subtotal * 0.18);

  const shipping =
    subtotal === 0 || subtotal > 1999 ? 0 : 99;

  const total = subtotal + gst + shipping;

  // Context values
  const value = useMemo(
    () => ({
      cart,
      count,
      subtotal,
      gst,
      shipping,
      total,
      addItem,
      restoreItems,
      changeQty,
      removeItem,
      clearCart
    }),
    [
      cart,
      count,
      subtotal,
      gst,
      shipping,
      total,
      addItem,
      restoreItems,
      changeQty,
      removeItem,
      clearCart
    ]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      'useCart must be used inside CartProvider'
    );
  }

  return context;
}
