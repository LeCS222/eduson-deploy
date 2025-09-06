import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import { Themeprovider } from "./context/theme/themeContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
      <BrowserRouter>
        <Themeprovider>
          <App />
        </Themeprovider>
      </BrowserRouter>    
  </React.StrictMode>
);
