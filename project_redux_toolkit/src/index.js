import {configureStore,createSlice} from '@reduxjs/toolkit'
const counterSlice=createSlice({
    name:"counter",
    initialState:{val:0},
    reducers:{
        increment:(state)=>{
           state.val+=1
        },
        decrement:(state)=>{
           state.val-=1
        },
        add:(state,action)=>{
            state.val+=Number(action.payload.inputval)
        }
    }
})
const themeSlice=createSlice({
    name:"theme",
    initialState:"dark",
    reducers:{
        toggle:(state)=>{
            return state==="dark"?"light":"dark"
        }
    }
})
const privacySlice=createSlice({
    name:"private",
    initialState:false,
    reducers:{
        privacy:(state)=>{
            return state=!state
        }
    }
})
const stores=configureStore({
    reducer:{
        counter:counterSlice.reducer,
        theme:themeSlice.reducer,
        private:privacySlice.reducer
    }
})
export const privacyAction=privacySlice.actions
export const themeAction=themeSlice.actions
export const counterAction=counterSlice.actions
export default stores