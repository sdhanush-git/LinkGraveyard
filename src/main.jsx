import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "preline";

import "./index.css";
import App from "./App.jsx";

function Root() {
  useEffect(() => {
    window.HSStaticMethods?.autoInit();
  }, []);

  return <App />;
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
