import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MantineProvider>
      hello world
    </MantineProvider>
  </StrictMode>,
);
