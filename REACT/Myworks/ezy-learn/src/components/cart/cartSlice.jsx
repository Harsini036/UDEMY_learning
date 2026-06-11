import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
const notify = () => {
  toast.error("Course already added to the cart!");
};
const notifyAdded = () => {
  const savedUsername = localStorage.getItem("uname1");
  const savedPassword = localStorage.getItem("pswd1");
  if (savedPassword === "" && savedUsername === "") {
    toast.error("Login to add courses!");
  } else toast.success("Course added to the cart!");
};
const initialState = {
  cart: [
    /*  {
      name: "Web Design",
      Author: "Kane Richars",
      Rating: "4.9 ⭐⭐⭐⭐⭐",
      Price: 499,
      src: "1.jpg",
      level: "Beginner",
    },
    {
      name: "UI/UX Designer Advanced",
      Author: "Mart Lavis",
      Rating: "4.8 ⭐⭐⭐⭐⭐",
      Price: 999,
      src: "3.jpg",
      level: "Intermediate",
    }, */
  ],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem(state, action) {
      // payload  = new pizzaItem
      //console.log(action.payload);
      if (
        state.cart.filter((item) => item.name == action.payload.name).length > 0
      ) {
        notify();
      } else {
        state.cart.push(action.payload);
        notifyAdded();
      }
    },
    deleteItem(state, action) {
      //payload = pizzaId
      state.cart = state.cart.filter((item) => item.name !== action.payload);
    },

    clearCart(state) {
      state.cart = [];
    },
  },
});

export const { addItem, deleteItem, clearCart } = cartSlice.actions;

export default cartSlice.reducer;

export const getCart = (state) => state.cart.cart;

export const getTotalCartQuantity = (state) => state.cart.cart.length;

export const getTotalCartPrice = (state) =>
  state.cart.cart.reduce((sum, item) => sum + item.Price, 0);

export const getCurrentQuantityById = (id) => (state) =>
  state.cart.cart.find((item) => item.name === id)?.quantity ?? 0;
