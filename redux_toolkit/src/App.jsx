import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./components/header";
import Display_counter from "./components/Display_counter";
import Container from "./components/Container";
import Controls from "./components/Controls";
import Privacy from "./components/privacy";
import { useSelector } from "react-redux";
function App() {
  const toggle=useSelector((store)=>store.private)
  return (
    <>
    <center className="px-4 py-5 my-5 text-center">
      <Container>
      <Header></Header>
        <div className="col-lg-6 mx-auto">
          {toggle ? <Privacy></Privacy>:<Display_counter></Display_counter> }
          <Controls></Controls>
        </div>
        </Container>
      </center>
    </>
  )
}

export default App
