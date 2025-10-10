import { createSlice } from "@reduxjs/toolkit";


const searchSlie = createSlice({
    name:"search",
    initialState:{

    },
    reducers:{
        cacheSearchQuery:(state,action)=>{
            state = Object.assign(state,action.payload);
        }
    }
})

export const {cacheSearchQuery} = searchSlie.actions;
export default searchSlie.reducer;