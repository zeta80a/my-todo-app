// p206
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
// tailwindcss/viteプラグインの設定を追加
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  // plugins: [react()],
  plugins: [react(), tailwindcss()], // 設定追加
});
