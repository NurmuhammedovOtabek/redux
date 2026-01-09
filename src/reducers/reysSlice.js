import { createSlice } from "@reduxjs/toolkit";

const reysSlice = createSlice({
    name:'reys',
    initialState:{reys:[]},
    reducers: {
        createReys:(state, data)=>{
            state.reys.push(data.payload)
        }
    }
})

export const {createReys} = reysSlice.actions
export default reysSlice.reducer