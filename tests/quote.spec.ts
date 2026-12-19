import { expect, test } from "@playwright/test";
import { splitBRL } from "../lib/format";
import { installment, systemInstallments } from "../lib/installments";
import { emptyQuote, quoteToText, readQuote, validateQuote, type QuoteValues } from "../lib/quote";
import { whatsAppUrl } from "../lib/whatsapp";

const valid: QuoteValues = {
  name: "Ana Souza",
  email: "ana@empresa.com.br",
  company: "",
  service: "landing-page",
  payment: "",
  description: "Preciso de uma página para divulgar meu serviço.",
};

test.describe("solicitação de orçamento", () => {
  test("aceita dados completos, com empresa opcional", () => {
    expect(validateQuote(valid)).toEqual({});
  });

  test("aponta cada campo obrigatório vazio", () => {
    expect(Object.keys(validateQuote(emptyQuote)).sort()).toEqual([
      "description",
      "email",
      "name",
      "service",
    ]);
  });

  test("recusa e-mail e serviço inválidos", () => {
    expect(validateQuote({ ...valid, email: "ana@empresa" }).email).toBeTruthy();
    expect(validateQuote({ ...valid, service: "outro" }).service).toBeTruthy();
  });

  test("lê o formulário sem espaços sobrando e com limite de tamanho", () => {
    const data = new FormData();
    data.set("name", "  Ana  ");
    data.set("description", "a".repeat(9000));
    const values = readQuote(data);
    expect(values.name).toBe("Ana");
    expect(values.description).toHaveLength(4000);
    expect(values.email).toBe("");
  });

  test("monta o texto e o link do WhatsApp", () => {
    const text = quoteToText(valid);
    expect(text).toContain("Serviço: Landing Page");
    expect(text).toContain("Empresa: não informada");
    expect(whatsAppUrl("Olá, tudo bem?", "+55 (11) 99999-8888")).toBe(
      "https://wa.me/5511999998888?text=Ol%C3%A1%2C%20tudo%20bem%3F",
    );
    expect(whatsAppUrl("Olá", "")).toBeNull();
  });

  test("calcula parcelas fixas com juros", () => {
    // Conferido pela definição: pagando as parcelas, o saldo devedor termina em zero.
    for (const { count, value, total } of systemInstallments.filter((item) => item.count > 1)) {
      let balance = 1499;
      for (let month = 0; month < count; month++) balance = balance * 1.0299 - value;
      expect(Math.abs(balance)).toBeLessThan(0.1);
      expect(total).toBeCloseTo(value * count, 2);
      expect(total).toBeGreaterThan(1499);
    }
    expect(installment(1499, 1, 0.0299)).toEqual({ count: 1, value: 1499, total: 1499 });
    expect(installment(1200, 12, 0).value).toBe(100);
  });

  test("o parcelamento entra no pedido só para o sistema e só com opções válidas", () => {
    const read = (service: string, payment: string) => {
      const data = new FormData();
      data.set("service", service);
      data.set("payment", payment);
      return readQuote(data).payment;
    };
    expect(read("sistema", "6")).toBe("6");
    expect(read("sistema", "12")).toBe("");
    expect(read("landing-page", "6")).toBe("");
    expect(quoteToText({ ...valid, service: "sistema", payment: "6" })).toMatch(/inicial: 6x de R\$/);
    expect(quoteToText(valid)).not.toContain("Pagamento");
  });

  test("formata os preços em reais", () => {
    expect(splitBRL(500)).toEqual({ integer: "500", cents: "00" });
    expect(splitBRL(1499)).toEqual({ integer: "1.499", cents: "00" });
  });
});
