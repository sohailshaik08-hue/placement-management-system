import { createRoot } from "react-dom/client";
import "./index.css";   // 👈 THIS IS CRITICAL
import App from "./App";

createRoot(document.getElementById("root")).render(<App />);
