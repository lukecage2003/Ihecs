// Ateliers d'écriture sur les vrais cours intégrés (analyse d'image, récit de BD).
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const APP = pathToFileURL(resolve("IHECS-STUDY-OS.html")).href;
// PNG 1×1 pixel.
const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==", "base64");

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

test("analyse d'image : image locale, grille du cours, note sur 16 et corrigé", async ({ page }) => {
  await page.goto(APP + "#analyse-code");
  await expect(page.getByRole("heading", { name: "Analyse d'image" })).toBeVisible();
  await page.setInputFiles("#an-file", { name: "pub.png", mimeType: "image/png", buffer: PNG });
  await expect(page.locator("#an-file-img")).toBeVisible();
  expect(await page.locator("#an-file-img").getAttribute("src")).toMatch(/^blob:/);
  await page.locator("#an-3").fill("Une métaphore, un symbole et une métonymie ; texte-visuel redondant.");
  await page.getByRole("button", { name: /J'ai fini/ }).click();
  await expect(page.locator("#an-score")).toContainText("/ 16");
  await expect(page.locator(".atl-chips")).toContainText("Métaphore");
  await expect(page.getByText("Le corrigé du cours")).toBeVisible();
});

test("récit de BD : compteur de phrases, mots de liaison, critères et modèle du cours", async ({ page }) => {
  await page.goto(APP + "#recit-ecri");
  await expect(page.locator('[id^="rc-s"]')).toHaveCount(6);
  await page.locator("#rc-text").fill("Un oiseau nargue un chat. Le félin renverse alors un vase. Il a peur. Il prend ensuite un marqueur. Il dessine des pattes. Finalement, l'oiseau est accusé.");
  await expect(page.locator("#rc-live")).toContainText("6 / 6 phrases");
  await page.getByRole("button", { name: /J'ai fini/ }).click();
  await expect(page.locator("#rc-result")).toContainText("✓ Exactement 6 phrases");
  await expect(page.locator(".atl-model")).toContainText("porte vitrée");
  await page.locator("[data-rc]").first().check();
  await expect(page.locator("#rc-score")).toContainText("1 /");
});
