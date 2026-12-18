import { createSlice } from "@reduxjs/toolkit";

// First Slice
const counterSlice = createSlice({
    name: "counter",

    initialState: {
        count: 10
    },

    reducers: {
        increment: (state) => {
            state.count++;
        },

        decrement: (state) => {
            state.count--;
        }
    }
});

// Second Slice
const userSlice = createSlice({
    name: "user",

    initialState: {
        name: "Pankaj",
        age: 25
    },

    reducers: {
        updateName: (state, action) => {
            state.name = action.payload;
        },

        updateAge: (state, action) => {
            state.age = action.payload;
        }
    }
});

// Export Actions
export const { increment, decrement } = counterSlice.actions;

export const { updateName, updateAge } = userSlice.actions;

// Export Reducers
export const counterReducer = counterSlice.reducer;
export const userReducer = userSlice.reducer;