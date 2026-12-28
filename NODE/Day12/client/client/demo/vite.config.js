import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Run npx vite build --config demo/vite.config.js from client/client.
// Only this build substitutes the data layer. Keep the MERN entry and JSX intact.
export default defineConfig({
  base: "./",
  publicDir: false,
  build: {
    outDir: "../../preview",
    rolldownOptions: { input: "demo/index.html" }
  },
  plugins: [
    {
      name: "student-demo",
      enforce: "pre",
      transform(source, id) {
        if (!id.endsWith("/src/App.jsx")) return;
        return 'import { demoFetch as fetch, confirmDelete } from "../demo/data.js";\n' +
          source.replace("!confirm(", "!await confirmDelete(");
      }
    },
    react()
  ]
});
