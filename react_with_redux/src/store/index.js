import { createStore } from 'redux';
const InitialValue = {
    counter: 6,
    privacy: false
}
const counterReducer = (store = InitialValue, action) => {
    if (action.type === "increment") {
        return { counter: store.counter + 1, privacy: store.privacy }
    } else if (action.type === "decrement") {
        return { counter: store.counter - 1, privacy: store.privacy }
    } else if (action.type === "Add") {
        return { counter: store.counter + Number(action.payload.num), privacy: store.privacy }
    } else if (action.type === "Sub") {
        return { counter: store.counter - Number(action.payload.num), privacy: store.privacy }
    } else if (action.type === "privacy") {
        return { privacy: !store.privacy, counter: store.counter }
    }
    return store;
}
const counterStore = createStore(counterReducer)
export default counterStore;