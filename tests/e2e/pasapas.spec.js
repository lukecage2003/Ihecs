// Le code pas à pas, sur le vrai cours intégré.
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

test("plusieurs if : avancer, revenir, se tromper puis réussir", async ({ page }) => {
  await page.goto(APP + "#m-code");
  await ready(page);
  await page.getByRole("link", { name: "Le code pas à pas" }).click();
  await expect(page.locator("h1")).toContainText("Une variable");
  await page.getByRole("link", { name: /Leçon 4/ }).click();
  await page.getByRole("button", { name: "Lire la première ligne" }).click();
  await expect(page.locator(".pp-box b")).toHaveText("10");
  const next = page.getByRole("button", { name: "Étape suivante" });
  await next.click(); await next.click(); await next.click();
  await expect(page.locator("#pp-say")).toContainText("Non · faux");
  await expect(page.locator(".pp-box b")).toHaveText("6");
  await page.getByRole("button", { name: "Avant", exact: true }).click();
  await next.click(); await next.click(); await next.click();
  await expect(page.locator(".pp-box b")).toHaveText("7");
  await page.locator('[data-pp="0"]').click();
  await expect(page.locator("#pp-fb")).toContainText("Pas encore");
  await page.locator('[data-pp="1"]').click();
  await expect(page.locator("#pp-fb")).toContainText("Oui, c'est ça");
  await page.reload();
  await ready(page);
  await expect(page.getByRole("link", { name: /Leçon 4 .*comprise/ })).toBeVisible();
});

test("autres matières : une question à la fois, puis la réponse", async ({ page }) => {
  await page.goto(APP + "#c-hist-c7-resume");
  await ready(page);
  await page.getByRole("link", { name: "Voir pas à pas" }).click();
  await expect(page.locator("h1")).toContainText("Question royale");
  await expect(page.locator("main")).not.toContainText("Le code pas à pas");
  const steps = page.locator("#pp-steps li");
  await expect(steps).toHaveCount(1);
  await expect(page.locator(".pp-a").first()).toBeHidden();
  await page.getByRole("button", { name: "Voir la réponse" }).click();
  await expect(page.locator(".pp-a").first()).toBeVisible();
  await expect(steps).toHaveCount(2);
  await page.getByRole("button", { name: "Tout afficher" }).click();
  await expect(page.locator(".pp-a:visible")).toHaveCount(5);
  await page.locator('[data-pp="0"]').click();
  await expect(page.locator("#pp-fb")).toContainText("Oui, c'est ça");
  await page.goto(APP + "#m-hist");
  await expect(page.locator(".pp-cta")).toContainText("Comprises : 1 / 12");
});

test("son et image : leçons par étapes à la suite du code", async ({ page }) => {
  await page.goto(APP + "#c-code-c12-resume");
  await ready(page);
  await page.getByRole("link", { name: "Voir pas à pas" }).click();
  await expect(page.locator("h1")).toContainText("Iconicité");
  await expect(page.locator(".eyebrow")).toContainText("Comprendre pas à pas · 13 / 18");
  await page.locator('[data-pp="0"]').click();
  await expect(page.locator("#pp-fb")).toContainText("Pas encore");
  await page.locator('[data-pp="1"]').click();
  await expect(page.locator("#pp-fb")).toContainText("Oui, c'est ça");
});
