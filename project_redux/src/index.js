import { createStore } from "redux"
const initialVal = {
    val: 9,
    theme: "dark"
}
const createReducer = (store = initialVal, action) => {
    if (action.type === "incre") {
        return {...store, val: store.val + 1 }
    } else if (action.type === "decre") {
        return {...store, val: store.val - 1 }
    } else if (action.type === "add") {
        return {...store, val: store.val + Number(action.payload.inputval) }
    } else if (action.type === "d") {
        return {...store, theme: "dark" }
    } else if (action.type === "w") {
        return {...store, theme: "light" }
    }
    return store
}
const newStore = createStore(createReducer)
export default newStore