// Réussir en une journée, sur les vrais cours intégrés.
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const APP = pathToFileURL(resolve("IHECS-STUDY-OS.html")).href;
test.beforeEach(async ({ page }, info) => {
  info.errors = []; info.external = [];
  page.on("pageerror", (e) => info.errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") info.errors.push(m.text()); });
  page.on("request", (r) => { if (!/^(file:|data:|blob:)/.test(r.url())) info.external.push(r.url()); });
});
test.afterEach(async ({}, info) => {
  expect(info.errors, "erreurs JS ou CSP").toEqual([]);
  expect(info.external, "requêtes externes").toEqual([]);
});
const ready = (page) => expect(page.locator("body")).toHaveAttribute("data-ready", "1");

test("de l'accueil à la journée : cocher un bloc, répondre, retrouver son avancée", async ({ page }) => {
  await page.goto(APP);
  await ready(page);
  await page.getByRole("link", { name: /Réussir en une journée/ }).click();
  await expect(page.locator("main .row")).toHaveCount(8);
  await page.locator('.row[href="#journee-hist"]').click();
  await expect(page.locator("h1")).toHaveText("Histoire");
  await expect(page.locator("#jr-blocs")).toContainText("Il reste 5\u00a0h de travail");
  await page.locator('[data-bloc="0"]').click();
  await expect(page.locator("#jr-blocs")).toContainText("Il reste 4\u00a0h de travail");
  await expect(page.locator(".jr-blocs li").nth(1)).toContainText("À faire maintenant");

  const q = page.locator('[data-q="0"]');
  await expect(q.locator(".pp-a")).toHaveCount(0);
  await q.getByRole("button", { name: /Voir la réponse/ }).click();
  await expect(q.locator(".pp-a")).toContainText("Rupture politique");
  await q.getByRole("button", { name: "Je savais" }).click();
  await expect(page.locator("#jr-score")).toHaveText("Je sais : 1 / 11");
  const q2 = page.locator('[data-q="1"]');
  await q2.getByRole("button", { name: /Voir la réponse/ }).click();
  await q2.getByRole("button", { name: "À revoir" }).click();
  await expect(page.locator("#jr-score")).toHaveText("Je sais : 1 / 11");
  await page.getByRole("button", { name: "Seulement ce que je ne sais pas" }).click();
  await expect(q).toBeHidden();
  await expect(q2).toBeVisible();

  await page.reload();
  await ready(page);
  await expect(page.locator("#jr-score")).toHaveText("Je sais : 1 / 11");
  await expect(page.locator('[data-bloc="0"]')).toHaveAttribute("aria-pressed", "true");
});

test("depuis la matière, un lien de bloc ouvre la bonne leçon", async ({ page }) => {
  await page.goto(APP + "#m-code");
  await ready(page);
  await page.getByRole("link", { name: /Réussir en une journée/ }).click();
  await expect(page.locator(".jr-model")).toContainText("métaphore");
  await page.getByRole("link", { name: "Plusieurs if", exact: true }).click();
  await expect(page.locator("h1")).toContainText("Plusieurs if");
});
