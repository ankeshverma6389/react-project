import { useRef } from "react";
import { counterActions, privacyActions } from "../store";
import { useDispatch } from "react-redux";
const Controls = () => {
  const dispatch = useDispatch();
  const inputEl=useRef();
  const handleIncrement = () => {
    dispatch(counterActions.increment())
  };
  const handleDecrement = () => {
    dispatch(counterActions.decrement())
  };
  const handleAdd = () => {
    dispatch(counterActions.Add({num:inputEl.current.value}));
    inputEl.current.value=""
  };
  const handleSub = () => {
     dispatch(counterActions.Sub({num:inputEl.current.value}));
    inputEl.current.value=""
  };
  const handlePrivacy = () => {
    dispatch(privacyActions.toggle());
  };
  return (
    <>
    <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
      <button type="button" className="btn btn-primary" onClick={handleIncrement}>
        +1
      </button>
      <button type="button" className="btn btn-success" onClick={handleDecrement}>
        -1
      </button>
      <button type="button" className="btn btn-warning" onClick={handlePrivacy}>
        Privacy
      </button>
    </div>
    <br />
    <div className="d-grid gap-2 d-sm-flex justify-content-sm-center ">
      <button type="button" className="btn btn-primary">
        <input type="text" placeholder="enter number"
        ref={inputEl}/>
      </button>
      <button type="button" className="btn btn-success " onClick={handleAdd}>
        Add
      </button>
      <button type="button" className="btn btn-danger " onClick={handleSub}>
        Subtract
      </button>
    </div>
    </>
  );
};
export default Controls;
