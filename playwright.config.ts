import { defineConfig, devices } from "@playwright/test";

const port = 3100;

/** Usa o Google Chrome já instalado na máquina, sem baixar outro navegador. */
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  reporter: "list",
  use: { baseURL: `http://localhost:${port}`, channel: "chrome", trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel: "chrome" } },
    { name: "celular", use: { ...devices["Pixel 7"], channel: "chrome" } },
  ],
  webServer: {
    command: `npm run start -- -p ${port}`,
    url: `http://localhost:${port}`,
    // Sem chave, o formulário nunca envia e-mails de verdade durante os testes.
    env: { RESEND_API_KEY: "", QUOTE_EMAIL_TO: "" },
  },
});
