import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { wakeBackend } from "./lib/api";
import "./index.css";

wakeBackend();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
