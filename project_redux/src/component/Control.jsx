import { useRef } from "react";
import { useDispatch } from "react-redux";
const Control = () => {
  const dispatch = useDispatch();
  const inputval = useRef();
  const Increment = () => {
    dispatch({ type: "incre" });
  };
  const decrement = () => {
    dispatch({ type: "decre" });
  };
  const Add = () => {
    dispatch({ type: "add", payload: { inputval: inputval.current.value} }
      
    );
    inputval.current.value=""
  };
  const theme=()=>{
    dispatch({type:"d"})
  }
  const them=()=>{
    dispatch({type:"w"})
  }


  return (
    <>
      <button type="button" class="btn btn-warning" onClick={decrement}>
        -1
      </button>
      <button type="button" class="btn btn-info" onClick={Increment}>
        +1
      </button>
      <br />
      <button type="button" class="btn btn-success">
        <input type="text" ref={inputval} />
      </button>
      <button type="button" class="btn btn-danger" onClick={Add}>
        Add
      </button>
      <br />
      
      <button type="button" class="btn btn-dark" onClick={theme}>
        dark
      </button>
      <button type="button" class="btn btn-dark" onClick={them}>
        light
      </button>
    </>
  );
};
export default Control;
