import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";
import { saveState } from "./storage";

const appStore = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

appStore.subscribe(() => saveState("cart", appStore.getState().cart));

export default appStore;
