import { useSelector } from "react-redux";

const Message=()=>{
    const {val}=useSelector((state)=>{ return state.counter})
    return(
        <>
         <h1 className="card-title">Counter</h1>
            <p className="card-text">counter value is :{val}</p>
        </>
    )
}
export default Message;