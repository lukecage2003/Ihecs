// Examen blanc au format réel, dictée, fiche dernière heure, correction guidée.
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const APP = pathToFileURL(resolve("IHECS-STUDY-OS.html")).href;
const KEY = "revisions-ihecs-v1";
const state = (page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) || "{}"), KEY);

test.beforeEach(async ({ page }, info) => {
  await page.addInitScript(() => { window.__IHECS_TEST_NO_BUILTIN__ = true; });
  info.errors = [];
  info.external = [];
  page.on("pageerror", (e) => info.errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") info.errors.push(m.text()); });
  page.on("request", (r) => { if (!/^(file:|data:|blob:)/.test(r.url())) info.external.push(r.url()); });
});
test.afterEach(async ({}, info) => {
  expect(info.errors, "erreurs JS ou CSP").toEqual([]);
  expect(info.external, "requêtes externes").toEqual([]);
});

test("examen blanc au format réel : chronomètre, copie rendue, note sur 20 modifiable", async ({ page }) => {
  await page.goto(APP + "#m-socio");
  await page.locator('a[href="#epreuve-socio"]').first().click();
  await expect(page.locator("#ep-slot")).toContainText("Partie 1");
  await page.getByRole("button", { name: "Commencer" }).click();
  await expect(page.locator("#ep-clock")).toBeVisible();
  const qcm = page.locator("fieldset.ep-q");
  const nq = await qcm.count();
  expect(nq).toBeGreaterThan(0);
  await qcm.first().locator(".ep-choice").first().click();
  const open = page.locator(".ep-q textarea");
  if (await open.count()) await open.first().fill("Ma réponse avec quelques notions du cours.");
  await page.locator("#ep-submit").click();
  await expect(page.locator("#ep-submit")).toContainText("quand même");
  await page.locator("#ep-submit").click();
  await expect(page.locator("#ep-head")).toContainText("/ 20");
  const plan = (await state(page)).plan;
  expect(plan["blanc|socio"].n).toBe(1);
  const boxes = page.locator("[data-gi]");
  if (await boxes.count()) {
    const before = await page.locator("#ep-note").textContent();
    const all = await boxes.count();
    for (let i = 0; i < all; i++) await boxes.nth(i).check();
    await expect(page.locator("#ep-note")).not.toHaveText(before);
  }
});

test("dictée : sans voix, texte recopié sans faute = 70/70, une faute = −4", async ({ page }) => {
  await page.goto(APP + "#dictee");
  await page.locator('[data-len="60"]').click();
  await page.getByRole("button", { name: /Sans voix/ }).click();
  const text = (await page.locator(".dt-friend p").textContent()).trim();
  await page.locator("#dt-text").fill(text);
  await page.getByRole("button", { name: "Corriger ma copie" }).click();
  await expect(page.locator(".result")).toContainText("Aucune faute");
  await page.getByRole("button", { name: "Refaire la même" }).click();
  const words = text.split(" ");
  const i = words.findIndex((w) => /^[a-zà-ÿ]{5,}$/.test(w));
  words[i] = words[i] + "x";
  await page.locator("#dt-text").fill(words.join(" "));
  await page.getByRole("button", { name: "Corriger ma copie" }).click();
  await expect(page.locator(".result")).toContainText("66");
  await expect(page.locator(".dt-corrected del")).toHaveText(words[i]);
  expect((await state(page)).plan.dictee.n).toBe(2);
});

test("dictée avec voix : la lecture avance groupe par groupe", async ({ page }) => {
  await page.goto(APP + "#dictee");
  const go = page.getByRole("button", { name: "Commencer la dictée" });
  test.skip(!(await go.count()), "synthèse vocale absente");
  await go.click();
  await page.locator("#dt-play").click();
  await expect(page.locator("#dt-status")).toContainText("Phrase 1");
  await page.locator("#dt-next").click();
  await expect(page.locator("#dt-status")).toContainText("groupe");
  await page.locator("#dt-play").click();
});

test("fiche dernière heure : une section par chapitre, imprimable", async ({ page }) => {
  await page.goto(APP + "#flash-socio");
  await expect(page.getByRole("heading", { name: "Fiche dernière heure" })).toBeVisible();
  expect(await page.locator(".flash-ch").count()).toBeGreaterThan(0);
  await expect(page.locator("#fl-print")).toBeVisible();
});

test("questions d'examen : la correction guidée coche les idées retrouvées", async ({ page }) => {
  await page.goto(APP + "#c-socio-c1-examen");
  await page.locator("#qe-text-0").fill("Une réponse");
  await page.locator('[data-qe-show="0"]').click();
  await expect(page.locator(".grade [data-gscore]")).toContainText("idée");
});

test("page Examens : liens d'entraînement par matière", async ({ page }) => {
  await page.goto(APP + "#examens");
  await expect(page.locator('.train-links a[href="#epreuve-socio"]')).toBeVisible();
  await expect(page.locator('.train-links a[href="#flash-socio"]')).toBeVisible();
});
