const redux = require('redux');
const initialValue = {
    counter: 0
}
const reducer = (store = initialValue, action) => {
    const newstore = store;
    if (action.type === 'increment') {
        newstore = { counter: store.counter + 1 }
    } else if (action.type === 'decrement') {
        newstore = { counter: store.counter - 1 };
    } else if (action.type === 'addition') {
        newstore = { counter: store.counter + action.payload.number };
    }
    return newstore;
}
const store = redux.createStore(reducer);
const subscriber = () => {
    const state = store.getState();
    console.log(state);
}
store.subscribe(subscriber);
store.dispatch({ type: 'increment' });
store.dispatch({ type: 'decrement' });
store.dispatch({ type: 'addition', payload: { number: 7 } });