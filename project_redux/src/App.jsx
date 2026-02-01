import { useSelector } from "react-redux";
import "./App.css";
import Control from "./component/Control";
import Message from "./component/Message";
import "bootstrap/dist/css/bootstrap.min.css";
function App() {
  const theme = useSelector((state) => {
    return state.theme;
  });
  return (
    <>
      <div>
        <div class="card mycard" style={{ width: 28 + "rem",backgroundColor: theme === "dark" ? "black" : "white"  }}>
          <div class="card-body">
            <Message></Message>
            <Control></Control>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
