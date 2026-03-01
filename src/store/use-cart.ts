import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

interface CartItem extends Product {
  quantity: number;
}

interface AppliedCode {
  code: string;
  type: "discount" | "referral" | "giftcard";
  value: number; // percentage for discount/referral, absolute for giftcard
}

interface CartStore {
  items: CartItem[];
  appliedCodes: AppliedCode[];
  addItem: (product: Product) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  totalItems: () => number;
  subtotal: () => number;
  totalPrice: () => number;
  applyCode: (code: string, type: AppliedCode["type"]) => boolean;
  removeCode: (code: string) => void;
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      appliedCodes: [],
      addItem: (product) => {
        const items = get().items;
        const existingItem = items.find((item) => item.id === product.id);
        if (existingItem) {
          set({
            items: items.map((item) =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          });
        } else {
          set({ items: [...items, { ...product, quantity: 1 }] });
        }
      },
      removeItem: (id) => {
        const items = get().items;
        const existingItem = items.find((item) => item.id === id);
        if (existingItem && existingItem.quantity > 1) {
          set({
            items: items.map((item) =>
              item.id === id ? { ...item, quantity: item.quantity - 1 } : item
            ),
          });
        } else {
          set({ items: items.filter((item) => item.id !== id) });
        }
      },
      clearCart: () => set({ items: [], appliedCodes: [] }),
      totalItems: () => get().items.reduce((total, item) => total + item.quantity, 0),
      subtotal: () => get().items.reduce((total, item) => total + item.price * item.quantity, 0),
      totalPrice: () => {
        const sub = get().subtotal();
        const codes = get().appliedCodes;
        
        let total = sub;
        
        // Apply percentage discounts first
        codes.filter(c => c.type !== "giftcard").forEach(c => {
          total -= (total * (c.value / 100));
        });
        
        // Apply absolute gift cards last
        codes.filter(c => c.type === "giftcard").forEach(c => {
          total -= c.value;
        });
        
        return Math.max(0, total);
      },
      applyCode: (code, type) => {
        const existing = get().appliedCodes.find(c => c.code === code);
        if (existing) return false;

        // Mock validation logic
        let value = 0;
        if (type === "discount" && code.startsWith("SAVE")) value = 10;
        else if (type === "referral" && code.includes("REF")) value = 15;
        else if (type === "giftcard" && code.length > 8) value = 50;
        else return false;

        set({ appliedCodes: [...get().appliedCodes, { code, type, value }] });
        return true;
      },
      removeCode: (code) => {
        set({ appliedCodes: get().appliedCodes.filter(c => c.code !== code) });
      }
    }),
    {
      name: "mandafornia-cart",
    }
  )
);
