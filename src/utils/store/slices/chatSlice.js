import { createSlice } from "@reduxjs/toolkit";
import { LIVE_CHAT_COUNT } from "../../constants";

const chatSlice = createSlice({
    name:"chat",
    initialState:{
        message:[]
    },
    reducers:{
        addLiveMessages:(state,action)=>{
            state.message.splice(LIVE_CHAT_COUNT,1);
            state.message.push(action.payload);
        }
    }
})

export const {addLiveMessages} = chatSlice.actions;
export default chatSlice.reducer;