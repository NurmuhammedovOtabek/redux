import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name:'users',
    initialState :{user: []},
    reducers: {
        setUser: (state, data) =>{
            state.user.push(data.payload)
        },
        setFlight: (state, data)=>{
            const {id, fId}= data.payload
            console.log(id);
            
            state.user = state.user.map(u=>{
                if(u.id == id){
                    u.fligthId = fId
                }
                return u
            })
        },
        updateUser: (state, data) =>{
            const {id} = data.payload
            state.user = state.user.map(u=>
                u.id === id ? data.payload : u
            )
        },
        deletUser: (state, action)=>{
            const id = action.payload;
            state.user = state.user.filter((u) => u.id !== id);
        }
    }
})

export const {setUser, updateUser, deletUser, setFlight} = userSlice.actions
export default userSlice.reducer