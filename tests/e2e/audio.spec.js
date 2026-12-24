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
  await page.locator(".aud-opts summary").click(); // réglages repliés par défaut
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

test("oral : question lue, préparation, réponse chronométrée, réponse modèle, auto-évaluation et bilan", async ({ page }) => {
  await page.goto(APP + "#m-filo");
  await page.getByRole("link", { name: "Oral" }).click();
  await expect(page).toHaveURL(/#oral-filo$/);
  await page.locator('[data-set="n"][data-v="3"]').click();
  await expect(page.locator('[data-set="n"][data-v="3"]')).toHaveAttribute("aria-pressed", "true");
  await page.locator("#oral-go").click();
  await expect(page.locator(".oral-card")).toContainText("Question 1 / 3");
  await expect.poll(() => page.evaluate(() => document.querySelector("#oral-audio").getAttribute("src"))).toMatch(/audio\/oral\/filo-c\d+-\d+-q\.mp3$/);
  for (let i = 0; i < 3; i++) {
    await page.locator("#oral-talk").click();
    await expect(page.locator("#oral-clock")).toHaveText(/^[12]:\d\d$/);
    await page.locator("#oral-notes").fill("Socrate maïeutique doxa Platon");
    await page.locator("#oral-end").click();
    await expect(page.locator(".oral-model")).toBeVisible();
    await page.locator("#oral-hear-r").click();
    await expect.poll(() => page.evaluate(() => document.querySelector("#oral-audio").getAttribute("src"))).toMatch(/-r\.mp3$/);
    await page.locator('#oral-rate [data-r="' + (i === 0 ? 2 : 0) + '"]').click();
  }
  await expect(page.locator(".oral-card")).toContainText("1 / 3 questions maîtrisées");
  await expect(page.locator(".oral-card li a")).toHaveCount(2);
  const n = await page.evaluate(() => { for (const k of Object.keys(localStorage)) { try { const s = JSON.parse(localStorage.getItem(k)); if (s && s.plan) return Object.keys(s.plan).filter((x) => x.startsWith("qe|")).length; } catch (e) { /* autre clé */ } } return -1; });
  expect(n).toBeGreaterThanOrEqual(1);
});

test("matière : « Prêt pour l'examen ? » avec la prochaine action", async ({ page }) => {
  await page.goto(APP + "#m-filo");
  await expect(page.locator("#ready")).toContainText("Prêt pour l'examen ?");
  await expect(page.locator("#ready .ready-item")).toHaveCount(5);
  await expect(page.locator("#ready .ready-next")).toHaveAttribute("href", /^#guide-filo-c/);
});

// Voix du téléphone simulée : enregistre ce qui est dit et termine aussitôt chaque phrase.
const FAKE_TTS = () => {
  const said = [];
  window.__said = said;
  const voices = [{ name: "Amélie (améliorée)", lang: "fr-FR", voiceURI: "amelie" }, { name: "Thomas", lang: "fr-FR", voiceURI: "thomas" }];
  window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  const synth = { getVoices: () => voices, speak: (u) => { said.push({ text: u.text, voice: u.voice && u.voice.voiceURI, rate: u.rate }); setTimeout(() => u.onend && u.onend(), 5); }, cancel() {}, pause() {}, resume() {}, onvoiceschanged: null };
  Object.defineProperty(window, "speechSynthesis", { value: synth, configurable: true });
};

test("voix du téléphone : choix mémorisé, lecture du résumé, voix choisie", async ({ page }) => {
  await page.addInitScript(FAKE_TTS);
  await page.goto(APP + "#c-filo-c1-resume");
  await page.locator(".aud-opts summary").click();
  await page.locator('.aud [data-voice="telephone"]').click();
  await expect(page.locator(".aud audio")).toBeHidden();
  await expect(page.locator(".tts-panel")).toBeVisible();
  await expect(page.locator("[data-tts-voice] option")).toHaveCount(2);
  await page.locator("[data-tts-voice]").selectOption("thomas");
  await page.locator('[data-tts="play"]').click();
  await expect.poll(() => page.evaluate(() => window.__said.length), { timeout: 15000 }).toBeGreaterThan(5);
  const said = await page.evaluate(() => window.__said);
  expect(said[0].text + " " + said[1].text).toBe("Philosophie. Socrate, Platon et Aristote.");
  expect(said[0].voice).toBe("thomas");
  expect(said.some((x) => /\*\*|==/.test(x.text))).toBe(false);
  await page.locator('[data-tts="stop"]').click();
  await page.reload();
  await expect(page.locator(".tts-panel")).toBeVisible();
  await page.locator('.aud [data-sleep="30"]').click();
  await expect(page.locator('.aud [data-sleep="30"]')).toHaveAttribute("aria-pressed", "true");
});

test("voix du téléphone : questions-réponses enchaînées sur la page Écouter", async ({ page }) => {
  test.setTimeout(120000); // les silences pour répondre sont réels (≈ 3 s par question à vitesse 2)
  await page.addInitScript(FAKE_TTS);
  await page.addInitScript(() => localStorage.setItem("ihecs-audio", JSON.stringify({ voice: "telephone", rate: 2 })));
  await page.goto(APP + "#audio-hist-qr");
  await page.locator(".aud-item").nth(0).click();
  await expect.poll(() => page.evaluate(() => window.__said.some((x) => /^Question 1\./.test(x.text))), { timeout: 15000 }).toBe(true);
  await expect.poll(() => page.evaluate(() => window.__said.filter((x) => /Questions-réponses/.test(x.text)).length), { timeout: 60000 }).toBeGreaterThan(1);
  await expect(page.locator(".aud-item").nth(1)).toHaveClass(/on/);
});
