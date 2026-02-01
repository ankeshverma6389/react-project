import { configureStore, createSlice } from '@reduxjs/toolkit';
const counterSlice = createSlice({
    name: "counter",
    initialState: { counterVal: 0 },
    reducers: {
        increment: (state) => {
            state.counterVal += 1;
        },
        decrement: (state) => {
            state.counterVal -= 1;
        },
        Add: (state, action) => {
            state.counterVal += Number(action.payload.num);
        },
        Sub: (state, action) => {
            state.counterVal -= Number(action.payload.num);
        }
    }
})
const privacySlice = createSlice({
    name: "private",
    initialState: false,
    reducers: {
        toggle: (state) => {
            return state = !state
        }
    }
})
const counterStore = configureStore({
    reducer: {
        counter: counterSlice.reducer,
        private: privacySlice.reducer
    },
});
export const privacyActions = privacySlice.actions
export const counterActions = counterSlice.actions;
export default counterStore;