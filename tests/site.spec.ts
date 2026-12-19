import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

/** Rola a página inteira para disparar as animações de entrada. */
async function revealAll(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += innerHeight / 2) {
      scrollTo({ top: y, behavior: "instant" });
      // Só avança depois que o navegador desenhou a posição atual; sem isso, uma máquina
      // ocupada pula seções que um visitante veria.
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      await new Promise((resolve) => setTimeout(resolve, 60));
    }
  });
  await page.waitForTimeout(1200);
}

/** O rótulo muda conforme o canal configurado (WhatsApp ou e-mail). */
const submit = (page: Page) => page.locator("#contato form button[type=submit]");

test("mostra as seções e os preços definidos", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Transformamos ideias em soluções digitais.",
  );
  for (const id of ["inicio", "servicos", "precos", "projetos", "sobre", "contato"]) {
    await expect(page.locator(`section#${id}`)).toHaveCount(1);
  }
  const pricing = page.locator("#precos");
  await expect(pricing).toContainText("R$500,00");
  await expect(pricing).toContainText("Investimento inicial");
  await expect(pricing).toContainText("R$1.499,00");
  await expect(pricing).toContainText("Orçamento personalizado");
});

test("todo link tem destino existente", async ({ page }) => {
  await page.goto("/");
  const broken = await page.evaluate(() =>
    [...document.querySelectorAll("a")]
      .filter((link) => {
        const url = new URL(link.href);
        if (url.origin !== location.origin) return false;
        return !url.hash || !document.querySelector(url.hash);
      })
      .map((link) => link.outerHTML),
  );
  expect(broken).toEqual([]);
});

test("a navegação leva até a seção", async ({ page, isMobile }) => {
  await page.goto("/");
  for (const [label, id] of [
    ["Projetos", "projetos"],
    ["Contato", "contato"],
    ["Serviços", "servicos"],
  ]) {
    if (isMobile) await page.getByRole("button", { name: "Abrir menu" }).click();
    const menu = isMobile ? page.getByRole("dialog") : page.locator("header nav").first();
    await menu.getByRole("link", { name: label, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect
      .poll(() => page.locator(`#${id}`).evaluate((el) => Math.abs(el.getBoundingClientRect().top)))
      .toBeLessThan(120);
  }
});

test("o menu do celular fecha com Esc", async ({ page, isMobile }) => {
  test.skip(!isMobile);
  await page.goto("/");
  await page.getByRole("button", { name: "Abrir menu" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("os botões de cada plano já marcam o serviço no formulário", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Solicitar Landing Page" }).click();
  await expect(page.getByRole("radio", { name: "Landing Page" })).toBeChecked();
  await page.getByRole("link", { name: "Solicitar orçamento personalizado" }).click();
  await expect(page.getByRole("radio", { name: "Sistema personalizado" })).toBeChecked();
});

test("a parcela escolhida no card segue para o formulário", async ({ page }) => {
  await page.goto("/");
  const card = page.locator("#precos article", { hasText: "Sistema Exclusivo" });
  await expect(card).toContainText("6x de R$");
  await expect(card).toContainText("ao mês");
  await card.getByText("3x", { exact: true }).click();
  await expect(card.getByRole("radio", { name: "3x" })).toBeChecked();
  await expect(card).toContainText("3x de R$");
  await card.getByText("À vista", { exact: true }).click();
  await expect(card).toContainText("Pagamento único, sem juros.");
  await card.getByText("3x", { exact: true }).click();
  await card.getByRole("link", { name: "Solicitar orçamento personalizado" }).click();

  const payment = page.getByLabel("Forma de pagamento (opcional)");
  await expect(payment).toHaveValue("3");
  await page.locator("#contato").getByText("Landing Page").click();
  await expect(payment).toHaveCount(0);
});

test("o formulário valida e leva o foco ao primeiro erro", async ({ page }) => {
  await page.goto("/");
  await submit(page).click();
  await expect(page.getByText("Informe seu nome.")).toBeVisible();
  await expect(page.getByText("Escolha o tipo de serviço.")).toBeVisible();
  await expect(page.getByLabel("Nome", { exact: true })).toBeFocused();
});

test("o pedido de orçamento abre o WhatsApp da empresa com a mensagem pronta", async ({
  page,
  context,
}) => {
  // Nada sai para o WhatsApp de verdade durante os testes.
  await context.route(/wa\.me|whatsapp\.com/, (route) =>
    route.fulfill({ contentType: "text/html", body: "WhatsApp" }),
  );
  await page.goto("/");
  await page.getByLabel("Nome", { exact: true }).fill("Ana Souza");
  await page.getByLabel("E-mail").fill("ana@empresa.com.br");
  await page.getByText("Ainda não sei").click();
  await page.getByLabel("Descrição do projeto").fill("Preciso de uma página para o meu serviço.");

  const [chat] = await Promise.all([context.waitForEvent("page"), submit(page).click()]);
  await chat.waitForURL(/wa\.me/);
  const url = new URL(chat.url());
  expect(url.pathname).toBe("/5515996448521");
  expect(url.searchParams.get("text")).toContain("Nome: Ana Souza");
  expect(url.searchParams.get("text")).toContain("Preciso de uma página para o meu serviço.");

  // Se a aba for bloqueada, a mesma conversa continua disponível na página.
  await expect(page.getByRole("heading", { name: "Falta um passo" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Abrir o WhatsApp" })).toHaveAttribute(
    "href",
    /wa\.me\/5515996448521/,
  );
  await expect(page.getByText("Solicitação enviada")).toHaveCount(0);
});

test("com dados incompletos, o WhatsApp não abre", async ({ page, context }) => {
  await page.goto("/");
  await page.getByLabel("Nome", { exact: true }).fill("Ana Souza");
  await submit(page).click();
  await expect(page.getByText("Informe seu e-mail.")).toBeVisible();
  await expect(page.getByLabel("Nome", { exact: true })).toHaveValue("Ana Souza");
  expect(context.pages()).toHaveLength(1);
});

test("os projetos têm imagem carregada e link", async ({ page }) => {
  await page.goto("/");
  await revealAll(page);
  for (const name of ["InkGestao", "Itapê Extintores"]) {
    const card = page.locator("#projetos article", { hasText: name });
    await expect(card.getByRole("link", { name: "Visualizar projeto" })).toHaveAttribute("href", /^https:/);
    await expect
      .poll(() => card.getByRole("img").evaluate((image: HTMLImageElement) => image.naturalWidth))
      .toBeGreaterThan(0);
  }
});

for (const width of [320, 360, 390, 768, 1024, 1280, 1920]) {
  test(`não há rolagem lateral em ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    const result = await page.evaluate(() => ({
      page: document.documentElement.scrollWidth,
      // Nenhum botão ou preço pode sair do bloco que o contém.
      buttons: [...document.querySelectorAll<HTMLElement>("main .btn, #precos article p > span")]
        .filter((button) => {
          const box = button.getBoundingClientRect();
          const parent = button.parentElement!.getBoundingClientRect();
          return box.width > 0 && box.right > parent.right + 1;
        })
        .map((button) => button.textContent),
    }));
    expect(result).toEqual({ page: width, buttons: [] });
  });
}

test("tudo o que entra com animação fica visível", async ({ page }) => {
  await page.goto("/");
  await revealAll(page);
  const hidden = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>("[data-reveal]")]
      .filter((element) => {
        const style = getComputedStyle(element);
        // Escondido = transparente, ou recorte diagonal que ainda não chegou à direita.
        const reached = /polygon\(\S+ -5%, (\d+)/.exec(style.clipPath);
        return style.opacity !== "1" || (style.clipPath !== "none" && Number(reached?.[1] ?? 0) < 170);
      })
      .map((element) => `${element.textContent?.slice(0, 40)} | ${getComputedStyle(element).clipPath}`),
  );
  expect(hidden).toEqual([]);
  await expect(page.locator('[data-inview="false"]')).toHaveCount(0);
});

test("acessibilidade: sem violações WCAG A/AA", async ({ page }) => {
  await page.goto("/");
  await revealAll(page);
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(
    violations.map((item) => ({ id: item.id, nodes: item.nodes.map((node) => node.target) })),
  ).toEqual([]);
});

test("o layout não se desloca durante a entrada e a rolagem", async ({ page }) => {
  await page.addInitScript(() => {
    const state = window as unknown as { shift: number };
    state.shift = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) state.shift += (entry as unknown as { value: number }).value;
    }).observe({ type: "layout-shift", buffered: true });
  });
  await page.goto("/");
  await page.waitForTimeout(2500);
  await revealAll(page);
  expect(await page.evaluate(() => (window as unknown as { shift: number }).shift)).toBeLessThan(0.1);
});

test("nenhum erro no console", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error" || message.type() === "warning") problems.push(message.text());
  });
  page.on("pageerror", (error) => problems.push(error.message));
  await page.goto("/");
  await revealAll(page);
  expect(problems).toEqual([]);
});

test("SEO: metadados, sitemap, robots e página 404", async ({ page, request }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Duka Devs | Sites, sistemas e soluções digitais");
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /sites e sistemas/);
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  const image = await page.locator('meta[property="og:image"]').getAttribute("content");
  expect((await request.get(new URL(image!).pathname)).ok()).toBe(true);
  const data = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(data!).name).toBe("Duka Devs");
  expect((await request.get("/sitemap.xml")).ok()).toBe(true);
  expect(await (await request.get("/robots.txt")).text()).toContain("sitemap.xml");

  const missing = await page.goto("/nao-existe");
  expect(missing?.status()).toBe(404);
  await page.getByRole("link", { name: "Ir para o início", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Transformamos");
});
