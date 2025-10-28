import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { CollegeDataProvider } from "./Contexts/CollegeDatasContext"; // 👈 import context provider

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <CollegeDataProvider>   {/* 👈 Wrap the entire app */}
        <App />
      </CollegeDataProvider>
    </BrowserRouter>
  </React.StrictMode>
);
