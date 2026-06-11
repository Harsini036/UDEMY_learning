y
y
import { createSlice } from "@reduxjs/toolkit";

/* async function fetchAddress() {
  // 1) We get the user's geolocation position
  
} */

const initialState = {
  userName: localStorage.getItem("uname"),
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    updateName(state, action) {
      state.userName = action.payload;
    },
  },

  //thunk
});

export const { updateName } = userSlice.actions;

export default userSlice.reducer;
