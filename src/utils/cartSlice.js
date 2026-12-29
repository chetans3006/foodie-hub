import { createSlice, createSelector } from "@reduxjs/toolkit";
import { findCoupon } from "./coupons";
import { loadState } from "./storage";

export const DELIVERY_FEE = 29;
export const GST_RATE = 0.05;

// Item ids restart at 1 in every restaurant, so an id alone is not unique.
export const getCartKey = (item) =>
  `${item.restaurantId ?? "item"}-${item.id}`;

const emptyCart = { items: [], coupon: null };

const cartSlice = createSlice({
  name: "cart",
  initialState: () => ({ ...emptyCart, ...loadState("cart", {}) }),
  reducers: {
    addItem: (state, action) => {
      const key = getCartKey(action.payload);
      const existing = state.items.find((item) => getCartKey(item) === key);
      if (existing) existing.quantity += 1;
      else state.items.push({ ...action.payload, quantity: 1 });
    },
    // Takes one off the given item. With no payload it uses the latest item.
    removeItem: (state, action) => {
      const index = action.payload
        ? state.items.findIndex(
            (item) => getCartKey(item) === getCartKey(action.payload),
          )
        : state.items.length - 1;
      if (index < 0) return;
      if (state.items[index].quantity > 1) state.items[index].quantity -= 1;
      else state.items.splice(index, 1);
    },
    deleteItem: (state, action) => {
      const key = getCartKey(action.payload);
      state.items = state.items.filter((item) => getCartKey(item) !== key);
    },
    clearItem: (state) => {
      state.items.length = 0;
      state.coupon = null;
    },
    applyCoupon: (state, action) => {
      state.coupon = findCoupon(action.payload)?.code ?? state.coupon;
    },
    removeCoupon: (state) => {
      state.coupon = null;
    },
  },
});

export const selectCartItems = (store) => store.cart.items;

export const selectCartCount = (store) =>
  store.cart.items.reduce((count, item) => count + item.quantity, 0);

export const selectQuantity = (item) => (store) =>
  store.cart.items.find((entry) => getCartKey(entry) === getCartKey(item))
    ?.quantity ?? 0;

export const selectBill = createSelector(
  [selectCartItems, (store) => store.cart.coupon],
  (items, couponCode) => {
    const subtotal = items.reduce(
      (sum, item) => sum + Number(item.price || 0) * item.quantity,
      0,
    );
    const coupon = findCoupon(couponCode);
    const couponShortfall = coupon ? Math.max(0, coupon.minOrder - subtotal) : 0;
    const couponActive = Boolean(coupon) && couponShortfall === 0;
    const discount =
      couponActive && coupon.percent
        ? Math.min(
            Math.round((subtotal * coupon.percent) / 100),
            coupon.maxDiscount,
          )
        : 0;
    const delivery =
      !items.length || (couponActive && coupon.freeDelivery) ? 0 : DELIVERY_FEE;
    const tax = Math.round((subtotal - discount) * GST_RATE);
    return {
      subtotal,
      coupon,
      couponShortfall,
      couponActive,
      discount,
      delivery,
      tax,
      total: subtotal - discount + delivery + tax,
    };
  },
);

export const {
  addItem,
  removeItem,
  deleteItem,
  clearItem,
  applyCoupon,
  removeCoupon,
} = cartSlice.actions;
export default cartSlice.reducer;
