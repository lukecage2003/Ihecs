// Lire tout le cours, mots expliqués, lexique, accroches de dates (vrais cours intégrés).
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const APP = pathToFileURL(resolve("IHECS-STUDY-OS.html")).href;
const open = (page, h) => page.goto(APP + h);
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

test("mots expliqués : un terme du cours ouvre sa définition", async ({ page }) => {
  await open(page, "#c-code-c4-resume");
  const t = page.locator("#prose .term").first();
  await expect(t).toBeVisible();
  await t.click();
  await expect(page.locator("#term-pop")).toBeVisible();
  await expect(page.locator("#term-pop .term-clair")).toContainText("En clair");
  await page.keyboard.press("Escape");
  await expect(page.locator("#term-pop")).toBeHidden();
  await page.click("#gloss-toggle");
  await expect(page.locator("#prose .term")).toHaveCount(0);
});

test("lire tout le cours : tous les chapitres, marquer comme lu", async ({ page }) => {
  await open(page, "#lire-code");
  await expect(page.locator(".lire-ch")).toHaveCount(14);
  await page.locator("[data-lu]").first().click();
  await expect(page.locator(".lire-ch .pill-good")).toHaveCount(1);
  await expect(page.locator(".lire-toc .eyebrow")).toContainText("1 / 14");
});

test("lexique et accroches de dates", async ({ page }) => {
  await open(page, "#lexique-code");
  await page.fill("#lex-q", "booléen");
  await expect(page.locator("#lex-n")).toHaveText("1 mot");
  await open(page, "#frise");
  await expect(page.locator(".hook").first()).toContainText("18 juin");
  await page.locator(".blk [data-blk]").first().click();
  await expect(page.locator(".blk.hide")).toHaveCount(1);
});

test("fiches : l'explication et les mots en clair apparaissent après avoir retourné", async ({ page }) => {
  await open(page, "#c-code-c4-fiches");
  await expect(page.locator("#fc")).toBeVisible();
  await expect(page.locator("#fc-more")).toBeHidden();
  await page.click("#fc");
  await expect(page.locator("#fc-more")).toBeVisible();
  await expect(page.locator("#fc-more .fc-ex")).toContainText("Pourquoi");
});

test("révision du jour : rythme de nouvelles fiches par jour avant chaque examen", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-24T10:00:00")); // avant les examens de janvier
  await open(page, "#revision");
  const pace = page.locator("#pace");
  await expect(pace).toBeVisible();
  await expect(pace.locator("li").first()).toContainText("/ jour");
  await expect(pace.locator("li")).toHaveCount(4);
});
