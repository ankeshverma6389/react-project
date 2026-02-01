import {useDispatch} from 'react-redux'
import { counterAction,themeAction,privacyAction } from '../index';
import {useRef} from 'react'
const Control = () => {
  const dispatch=useDispatch();
  const inputval=useRef()
  const decr=()=>{
    dispatch(counterAction.decrement());
  };
  const incr=()=>{
    dispatch(counterAction.increment());
  };
  const Add=()=>{
    dispatch(counterAction.add({inputval:inputval.current.value}));
    inputval.current.value=""
  };
  const toggle=()=>{
   dispatch(themeAction.toggle())
   console.log("color is changed");

  }
  const privacy=()=>{
    dispatch(privacyAction.privacy())
  }
  return (
    <>
      <button type="button" className="btn btn-warning" onClick={decr}>
        -1
      </button>
      <button type="button" className="btn btn-info mybutton" onClick={incr}>
        +1
      </button>
      <br />
     
       <button type="button" className="btn btn-success">
        <input type="text" ref={inputval} />
      </button>
      <button type="button" className="btn btn-danger mybutton" onClick={Add} >
        Add
      </button>
      <br />
       <button type="button" className="btn btn-warning "onClick={toggle}>
        Change Theme
      </button>
        <button type="button" className="btn btn-danger pributton" onClick={privacy} >
        Private
      </button>
    </>
  );
};
export default Control;