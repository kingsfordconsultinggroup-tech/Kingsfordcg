import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

// StrictMode is enabled only in development to surface React warnings.
// In production it is a no-op render wrapper and adds no overhead.
const root = createRoot(document.getElementById("root")!);

if (import.meta.env.DEV) {
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
} else {
  root.render(<App />);
}
