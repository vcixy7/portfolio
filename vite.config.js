import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
// =============================================================================
// CONFIGURACAO DO VITE
// -----------------------------------------------------------------------------
// O QUE FAZ: configura o bundler/dev-server (Vite) do projeto.
// POR QUE: o Vite e leve e rapido (HMR instantaneo) e ja entende TS + React.
// COMO: registramos o plugin do React e criamos o alias "@" -> pasta "src",
//       para que possamos importar com "@/components/..." em vez de "../../../".
//       Isso deixa os imports limpos e faceis de mover (manutenibilidade).
// =============================================================================
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            // "@" sempre aponta para "src". Troque aqui caso reorganize as pastas.
            "@": path.resolve(__dirname, "src"),
        },
    },
});
