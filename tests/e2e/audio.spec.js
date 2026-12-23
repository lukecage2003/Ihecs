// Audios des cours (voix naturelle) sur les vrais cours intégrés.
// Les fichiers sont sur le site en ligne : ici, ces requêtes sont servies par un son de test,
// et aucune n'a lieu avant d'appuyer sur lecture.
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { readFileSync } from "node:fs";

const APP = pathToFileURL(resolve("IHECS-STUDY-OS.html")).href;
const SITE_AUDIO = "https://lukecage2003.github.io/Ihecs/audio/";
const BIP = readFileSync(resolve("tests/fixtures/bip.mp3"));

test.beforeEach(async ({ page }, info) => {
  info.errors = []; info.external = [];
  page.on("pageerror", (e) => info.errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") info.errors.push(m.text()); });
  page.on("request", (r) => { if (!/^(file:|data:|blob:)/.test(r.url())) info.external.push(r.url()); });
  await page.route(SITE_AUDIO + "**", (route) => route.fulfill({ status: 200, contentType: "audio/mpeg", body: BIP }));
});
test.afterEach(async ({}, info) => {
  expect(info.errors, "erreurs JS ou CSP").toEqual([]);
  expect(info.external.filter((u) => !u.startsWith(SITE_AUDIO)), "requêtes externes").toEqual([]);
});

test("résumé : lecteur audio à la place de la synthèse du navigateur, vitesse mémorisée, fin d'écoute enregistrée", async ({ page }, info) => {
  await page.goto(APP + "#c-filo-c1-resume");
  const au = page.locator(".aud audio");
  await expect(au).toHaveAttribute("src", SITE_AUDIO + "filo-c1-resume.mp3");
  await expect(page.locator("#tts")).toHaveCount(0);
  expect(info.external).toEqual([]); // rien n'est chargé avant lecture
  await page.locator('.aud [data-rate="1.5"]').click();
  await expect(page.locator('.aud [data-rate="1.5"]')).toHaveAttribute("aria-pressed", "true");
  await page.evaluate(() => document.querySelector(".aud audio").play());
  await expect.poll(() => page.evaluate(() => document.querySelector(".aud audio").playbackRate)).toBe(1.5);
  await page.waitForFunction(() => document.querySelector(".aud audio").ended, null, { timeout: 10000 });
  const p = await page.evaluate(() => JSON.parse(localStorage.getItem("ihecs-audio")));
  expect(p.rate).toBe(1.5);
  expect(p.done["filo-c1-resume.mp3"]).toBe(1);
});

test("fiches : questions-réponses en audio", async ({ page }) => {
  await page.goto(APP + "#c-filo-c1-fiches");
  await expect(page.locator(".aud audio")).toHaveAttribute("src", SITE_AUDIO + "filo-c1-qr.mp3");
  await expect(page.locator(".aud")).toContainText("réponds pendant le silence");
});

test("page Écouter : tous les chapitres, choix d'un chapitre, enchaînement du suivant", async ({ page }) => {
  await page.goto(APP + "#m-filo");
  await page.getByRole("link", { name: "Écouter" }).click();
  await expect(page).toHaveURL(/#audio-filo$/);
  await expect(page.locator(".aud-item")).toHaveCount(11);
  await page.locator(".aud-item").nth(1).click();
  await expect(page.locator("#aud-el")).toHaveAttribute("src", SITE_AUDIO + "filo-c2-resume.mp3");
  await expect(page.locator(".aud-item").nth(1)).toHaveClass(/on/);
  await page.waitForFunction(() => /filo-c3-resume/.test(document.querySelector("#aud-el").getAttribute("src")), null, { timeout: 10000 });
  await expect(page.locator(".aud-item").nth(1).locator(".aud-n svg")).toHaveCount(1);
  await page.getByRole("tab", { name: "Questions-réponses" }).click();
  await expect(page).toHaveURL(/#audio-filo-qr$/);
  await expect(page.locator(".aud-item").first()).toContainText("16 questions");
});

test("un chapitre modifié n'a pas d'audio (la voix lirait un autre texte)", async ({ page }) => {
  await page.addInitScript(() => { window.__IHECS_TEST_NO_BUILTIN__ = true; });
  await page.goto(APP + "#c-socio-c1-resume");
  await expect(page.locator(".prose")).toBeVisible();
  await expect(page.locator(".aud")).toHaveCount(0);
});
