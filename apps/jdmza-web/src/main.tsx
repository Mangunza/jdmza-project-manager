import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import { configureApi } from "@jm/api";

import App from "./app/App";
import AppProviders from "./app/providers/AppProviders";

configureApi({
  baseURL:
    import.meta.env.VITE_API_URL ??
    "http://localhost:8000/api",
});

createRoot(
  document.getElementById("root")!
).render(
  <StrictMode>
    <BrowserRouter>
      <AppProviders>
        <App />
      </AppProviders>
    </BrowserRouter>
  </StrictMode>
);