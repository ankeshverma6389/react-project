import { useSelector } from "react-redux";

const Display_counter=()=>{
    const {counterVal}=useSelector((store)=>store.counter)
    return(
        
    <p className="lead mb-4">
           Counter current value={counterVal}
          </p>
    )
}
export default Display_counter;