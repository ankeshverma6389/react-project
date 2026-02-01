import { useSelector } from "react-redux";

const Message=()=>{
    const num=useSelector((state)=>{
        return state.val
    })
    return(
        <>
         <h1 class="card-title">Counter</h1>
            <p class="card-text">counter value is :{num}</p>
        </>
    )
}
export default Message;