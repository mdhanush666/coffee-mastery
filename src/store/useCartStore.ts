import { create } from 'zustand';
import {
  EXTRA_SHOT_PRICE,
  MILK_PRICES,
  SIZE_PRICES,
  type CartItem,
  type DrinkCustomization,
  type MenuItem,
} from '../data/menu';

interface CartState {
  items: CartItem[];
  isCartOpen: boolean;
  orderPlaced: boolean;
  addItem: (drink: MenuItem, customization: DrinkCustomization) => void;
  updateQuantity: (cartKey: string, delta: number) => void;
  removeItem: (cartKey: string) => void;
  openCart: () => void;
  closeCart: () => void;
  placeOrder: () => void;
  resetOrder: () => void;
}

export function calculateDrinkPrice(
  basePrice: number,
  c: DrinkCustomization
): number {
  return (
    basePrice +
    SIZE_PRICES[c.size] +
    MILK_PRICES[c.milk] +
    c.extraShots * EXTRA_SHOT_PRICE
  );
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  isCartOpen: false,
  orderPlaced: false,

  addItem: (drink, customization) =>
    set((state) => {
      const cartKey = `${drink.id}-${customization.temp}-${customization.size}-${customization.milk}-${customization.extraShots}`;
      const unitPrice = calculateDrinkPrice(drink.price, customization);
      const existing = state.items.find((i) => i.cartKey === cartKey);

      if (existing) {
        return {
          orderPlaced: false,
          isCartOpen: true,
          items: state.items.map((i) =>
            i.cartKey === cartKey ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }

      return {
        orderPlaced: false,
        isCartOpen: true,
        items: [
          ...state.items,
          { cartKey, drink, customization, unitPrice, quantity: 1 },
        ],
      };
    }),

  updateQuantity: (cartKey, delta) =>
    set((state) => ({
      items: state.items
        .map((i) =>
          i.cartKey === cartKey ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0),
    })),

  removeItem: (cartKey) =>
    set((state) => ({
      items: state.items.filter((i) => i.cartKey !== cartKey),
    })),

  openCart: () => set({ isCartOpen: true }),
  closeCart: () => set({ isCartOpen: false, orderPlaced: false }),
  placeOrder: () => set({ items: [], orderPlaced: true }),
  resetOrder: () => set({ orderPlaced: false, isCartOpen: false }),
}));