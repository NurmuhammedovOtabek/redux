import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: { count: 0 },
  reducers: {
    increment: (state) => {
      state.count += 1;
    },
    decrement: (state) => {
      state.count -= 1;
    },
    reset: (state) => {
      state.count = 0;
    },
    setCaount: (state, num) => { 
        console.log(num.payload);
           
      state.count = num.payload;
    },
  },
});

export const {increment, decrement, reset, setCaount} = counterSlice.actions
export default counterSlice.reducer