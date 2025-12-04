import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [] // empêche Vite de charger react-compiler
      },
      // Désactive aussi toutes optimisations React 19
      jsxImportSource: "react",
      include: "**/*"
    })
  ]
});
