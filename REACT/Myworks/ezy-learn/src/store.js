import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "./components/cart/cartSlice";
import userReducer from "./components/cart/userSlice";

const store = configureStore({
  reducer: {
    user: userReducer,
    cart: cartReducer,
  },
});

export default store;
