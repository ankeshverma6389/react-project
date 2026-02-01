import { useRef } from "react";
import { useDispatch } from "react-redux";

const Controls = () => {
  const dispatch = useDispatch();
  const inputEl=useRef();
  const handleIncrement = () => {
    dispatch({ type: "increment" });
  };
  const handleDecrement = () => {
    dispatch({ type: "decrement" });
  };
  const handleAdd = () => {
    dispatch({ type: "Add",payload:{
      num:inputEl.current.value
    } });
    inputEl.current.value=""
  };
  const handleSub = () => {
    dispatch({ type: "Sub",payload:{
      num:inputEl.current.value
    } });
     inputEl.current.value=""
  };
  const handlePrivacy = () => {
    dispatch({ type: "privacy" });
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
