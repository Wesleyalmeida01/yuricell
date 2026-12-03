import { createRoot } from "react-dom/client";
import Index from "./routes/index";
import "./styles.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("The root element was not found.");
}

createRoot(rootElement).render(<Index />);
