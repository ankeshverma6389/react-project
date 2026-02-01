import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import {Provider} from 'react-redux'
import stores from "./index";
createRoot(document.getElementById("root")).render(
  <StrictMode>
<Provider store={stores}>
      <App />
      </Provider>
  </StrictMode>,
);
