import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./components/header";
import Display_counter from "./components/Display_counter";
import Container from "./components/Container";
import Controls from "./components/Controls";
import Privacy from "./components/privacy";
import { useSelector } from "react-redux";
function App() {
  const privat=useSelector((store)=>{
    return store.privacy
  })
  return (
    <>
    <center className="px-4 py-5 my-5 text-center">
      <Privacy></Privacy>
      <Container>
      <Header></Header>
        <div className="col-lg-6 mx-auto">
          {privat ? <Display_counter></Display_counter>:<Privacy></Privacy> }
          <Controls></Controls>
        </div>
        </Container>
      </center>
    </>
  )
}

export default App
