"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { MenuItem } from "@/data/burgers";
import { DELIVERY_FEE, FREE_DELIVERY_ABOVE, toNumber } from "@/lib/pricing";

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (item: MenuItem, quantity?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  totalCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  lastAddedItem: MenuItem | null;
  notificationMessage: string | null;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [lastAddedItem, setLastAddedItem] = useState<MenuItem | null>(null);
  const [notificationMessage, setNotificationMessage] = useState<string | null>(null);

  // Auto-hide toast notification
  useEffect(() => {
    if (notificationMessage) {
      const timer = setTimeout(() => {
        setNotificationMessage(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [notificationMessage]);

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);
  const toggleCart = () => setIsOpen((prev) => !prev);

  const addItem = (item: MenuItem, quantity: number = 1) => {
    setItems((prev) => {
      const existing = prev.find((ci) => ci.item.id === item.id);
      if (existing) {
        return prev.map((ci) =>
          ci.item.id === item.id
            ? { ...ci, quantity: ci.quantity + quantity }
            : ci
        );
      }
      return [...prev, { item, quantity }];
    });
    setLastAddedItem(item);
    setNotificationMessage(`Added "${item.name}" to your order`);
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((ci) => ci.item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    setItems((prev) =>
      prev.map((ci) => (ci.item.id === id ? { ...ci, quantity } : ci))
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalCount = items.reduce((sum, ci) => sum + ci.quantity, 0);
  const subtotal = items.reduce(
    (sum, ci) => sum + toNumber(ci.item.price) * ci.quantity,
    0
  );
  const deliveryFee =
    subtotal === 0 || subtotal >= FREE_DELIVERY_ABOVE ? 0 : DELIVERY_FEE;
  const total = subtotal > 0 ? subtotal + deliveryFee : 0;

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart,
        closeCart,
        toggleCart,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalCount,
        subtotal,
        deliveryFee,
        total,
        lastAddedItem,
        notificationMessage,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

// "use client";

// import React, { createContext, useContext, useState, useEffect } from "react";
// import { MenuItem } from "@/data/burgers";

// export interface CartItem {
//   item: MenuItem;
//   quantity: number;
// }

// interface CartContextType {
//   items: CartItem[];
//   isOpen: boolean;
//   openCart: () => void;
//   closeCart: () => void;
//   toggleCart: () => void;
//   addItem: (item: MenuItem, quantity?: number) => void;
//   removeItem: (id: string) => void;
//   updateQuantity: (id: string, quantity: number) => void;
//   clearCart: () => void;
//   totalCount: number;
//   subtotal: number;
//   deliveryFee: number;
//   total: number;
//   lastAddedItem: MenuItem | null;
//   notificationMessage: string | null;
// }

// /* -------------------------------------------------------------------------- */
// /*  Pricing settings: edit these to match your prices (₹)                     */
// /* -------------------------------------------------------------------------- */

// const FREE_DELIVERY_ABOVE = 500; // orders above this have no delivery fee
// const DELIVERY_FEE = 40; // fee for smaller orders

// /**
//  * Turns a price into a number, whether it is stored as 180 or as "₹180.00".
//  * Strips currency symbols, commas and spaces before parsing.
//  */
// const toNumber = (price: number | string): number => {
//   if (typeof price === "number") return price;
//   const n = parseFloat(String(price).replace(/[^0-9.]/g, ""));
//   return Number.isFinite(n) ? n : 0;
// };

// const CartContext = createContext<CartContextType | undefined>(undefined);

// export function CartProvider({ children }: { children: React.ReactNode }) {
//   const [items, setItems] = useState<CartItem[]>([]);
//   const [isOpen, setIsOpen] = useState(false);
//   const [lastAddedItem, setLastAddedItem] = useState<MenuItem | null>(null);
//   const [notificationMessage, setNotificationMessage] = useState<string | null>(null);

//   // Auto-hide toast notification
//   useEffect(() => {
//     if (notificationMessage) {
//       const timer = setTimeout(() => {
//         setNotificationMessage(null);
//       }, 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [notificationMessage]);

//   const openCart = () => setIsOpen(true);
//   const closeCart = () => setIsOpen(false);
//   const toggleCart = () => setIsOpen((prev) => !prev);

//   const addItem = (item: MenuItem, quantity: number = 1) => {
//     setItems((prev) => {
//       const existing = prev.find((ci) => ci.item.id === item.id);
//       if (existing) {
//         return prev.map((ci) =>
//           ci.item.id === item.id
//             ? { ...ci, quantity: ci.quantity + quantity }
//             : ci
//         );
//       }
//       return [...prev, { item, quantity }];
//     });
//     setLastAddedItem(item);
//     setNotificationMessage(`Added "${item.name}" to your order`);
//   };

//   const removeItem = (id: string) => {
//     setItems((prev) => prev.filter((ci) => ci.item.id !== id));
//   };

//   const updateQuantity = (id: string, quantity: number) => {
//     if (quantity <= 0) {
//       removeItem(id);
//       return;
//     }
//     setItems((prev) =>
//       prev.map((ci) => (ci.item.id === id ? { ...ci, quantity } : ci))
//     );
//   };

//   const clearCart = () => {
//     setItems([]);
//   };

//   const totalCount = items.reduce((sum, ci) => sum + ci.quantity, 0);
//   const subtotal = items.reduce(
//     (sum, ci) => sum + toNumber(ci.item.price) * ci.quantity,
//     0
//   );
//   const deliveryFee =
//     subtotal === 0 || subtotal > FREE_DELIVERY_ABOVE ? 0 : DELIVERY_FEE;
//   const total = subtotal > 0 ? subtotal + deliveryFee : 0;

//   return (
//     <CartContext.Provider
//       value={{
//         items,
//         isOpen,
//         openCart,
//         closeCart,
//         toggleCart,
//         addItem,
//         removeItem,
//         updateQuantity,
//         clearCart,
//         totalCount,
//         subtotal,
//         deliveryFee,
//         total,
//         lastAddedItem,
//         notificationMessage,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// }

// export function useCart() {
//   const context = useContext(CartContext);
//   if (!context) {
//     throw new Error("useCart must be used within a CartProvider");
//   }
//   return context;
// }


// "use client";

// import React, { createContext, useContext, useState, useEffect } from "react";
// import { MenuItem } from "@/data/burgers";

// export interface CartItem {
//   item: MenuItem;
//   quantity: number;
// }

// interface CartContextType {
//   items: CartItem[];
//   isOpen: boolean;
//   openCart: () => void;
//   closeCart: () => void;
//   toggleCart: () => void;
//   addItem: (item: MenuItem, quantity?: number) => void;
//   removeItem: (id: string) => void;
//   updateQuantity: (id: string, quantity: number) => void;
//   clearCart: () => void;
//   totalCount: number;
//   subtotal: number;
//   deliveryFee: number;
//   total: number;
//   lastAddedItem: MenuItem | null;
//   notificationMessage: string | null;
// }

// const CartContext = createContext<CartContextType | undefined>(undefined);

// export function CartProvider({ children }: { children: React.ReactNode }) {
//   const [items, setItems] = useState<CartItem[]>([]);
//   const [isOpen, setIsOpen] = useState(false);
//   const [lastAddedItem, setLastAddedItem] = useState<MenuItem | null>(null);
//   const [notificationMessage, setNotificationMessage] = useState<string | null>(null);

//   // Auto-hide toast notification
//   useEffect(() => {
//     if (notificationMessage) {
//       const timer = setTimeout(() => {
//         setNotificationMessage(null);
//       }, 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [notificationMessage]);

//   const openCart = () => setIsOpen(true);
//   const closeCart = () => setIsOpen(false);
//   const toggleCart = () => setIsOpen((prev) => !prev);

//   const addItem = (item: MenuItem, quantity: number = 1) => {
//     setItems((prev) => {
//       const existing = prev.find((ci) => ci.item.id === item.id);
//       if (existing) {
//         return prev.map((ci) =>
//           ci.item.id === item.id
//             ? { ...ci, quantity: ci.quantity + quantity }
//             : ci
//         );
//       }
//       return [...prev, { item, quantity }];
//     });
//     setLastAddedItem(item);
//     setNotificationMessage(`Added "${item.name}" to your order`);
//   };

//   const removeItem = (id: string) => {
//     setItems((prev) => prev.filter((ci) => ci.item.id !== id));
//   };

//   const updateQuantity = (id: string, quantity: number) => {
//     if (quantity <= 0) {
//       removeItem(id);
//       return;
//     }
//     setItems((prev) =>
//       prev.map((ci) => (ci.item.id === id ? { ...ci, quantity } : ci))
//     );
//   };

//   const clearCart = () => {
//     setItems([]);
//   };

//   const totalCount = items.reduce((sum, ci) => sum + ci.quantity, 0);
//   const subtotal = items.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0);
//   const deliveryFee = subtotal > 40 || subtotal === 0 ? 0 : 3.5;
//   const total = subtotal > 0 ? subtotal + deliveryFee : 0;

//   return (
//     <CartContext.Provider
//       value={{
//         items,
//         isOpen,
//         openCart,
//         closeCart,
//         toggleCart,
//         addItem,
//         removeItem,
//         updateQuantity,
//         clearCart,
//         totalCount,
//         subtotal,
//         deliveryFee,
//         total,
//         lastAddedItem,
//         notificationMessage,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// }

// export function useCart() {
//   const context = useContext(CartContext);
//   if (!context) {
//     throw new Error("useCart must be used within a CartProvider");
//   }
//   return context;
// }
