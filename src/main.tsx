import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import FruitSearch from "./components/FruitSearch";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <FruitSearch />
  </StrictMode>,
);
