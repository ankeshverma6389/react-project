import { useSelector } from "react-redux";
import "./App.css";
import Control from "./component/Control";
import Message from "./component/Message";
import "bootstrap/dist/css/bootstrap.min.css";
import Privacy from "./component/Privacy"
function App() {
 const theme=useSelector((state)=>state.theme);
 const privates=useSelector((state)=>state.private)
  return (
    <>
      <center>
        <div className="card mycard" style={{ width: 28 + "rem",backgroundColor:theme==="dark"?"#000000":"#ffffff",color:theme==="dark"?"#ffffff":"#000000"}}>
          <div className="card-body">
            {privates?<Privacy/>:<Message/>}
            <Control></Control>
          </div>
        </div>
      </center>
    </>
  );
}

export default App;
