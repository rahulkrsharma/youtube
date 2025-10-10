import { configureStore } from "@reduxjs/toolkit";
import navigationSlice  from "../store/slices/navigationSlice";
import searchSlice  from "../store/slices/searchSlice";
import chatSlice from"../store/slices/chatSlice";

const appStore = configureStore({
    name:"appStore",
    reducer:{
        navSlice:navigationSlice,
        searchSlice:searchSlice,
        chat:chatSlice
    }
})

export default appStore;