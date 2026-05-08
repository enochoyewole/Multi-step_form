import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import MultistepForm from "./components/MultistepForm";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <MultistepForm />
  </StrictMode>
);