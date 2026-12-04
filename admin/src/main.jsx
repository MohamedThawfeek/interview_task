import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import App from "./App";
import Providers from "./redux/providers/provider";
import "./assets/css/index.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Providers>
      <BrowserRouter>
        <App />
        <Toaster
          position="bottom-center"
          toastOptions={{ duration: 3000, className: "admin-toast" }}
        />
      </BrowserRouter>
    </Providers>
  </React.StrictMode>,
);
