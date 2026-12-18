import { configureStore } from "@reduxjs/toolkit";

import {
    counterReducer,
    userReducer
} from "./reduxtoolkit/counterSlice";

const store = configureStore({
    reducer: {
        counter: counterReducer,
        user: userReducer
    }
});

export default store;