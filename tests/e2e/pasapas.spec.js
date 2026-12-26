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
