// Parcours de bout en bout dans un vrai navigateur (Chromium, bureau et mobile).
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { readFileSync } from "node:fs";

// Le fichier testé est exactement celui que l'on ouvre par double-clic.
const APP = pathToFileURL(resolve("IHECS-STUDY-OS.html")).href;

const KEY = "revisions-ihecs-v1";
const state = (page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) || "{}"), KEY);

// Chaque test vérifie qu'aucune erreur JS, aucune violation CSP et aucune requête
// hors de l'application n'a eu lieu (aucun CDN, aucune donnée envoyée ailleurs).
test.beforeEach(async ({ page }, info) => {
  await page.addInitScript(() => { window.__IHECS_TEST_NO_BUILTIN__ = true; }); // parcours sans les cours intégrés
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

const ROUTES = ["accueil", "matieres", "m-socio", "m-anglais", "c-socio-c1-resume", "c-socio-c1-essentiel", "c-socio-c1-fiches", "c-socio-c1-quiz", "c-socio-c1-examen", "blanc-droit", "epreuve-socio", "flash-socio", "dictee", "revision", "examens", "planning", "methode", "jeux", "associer", "vrai-faux", "defi", "frise", "telecharger", "parametres"];

test("toutes les pages s'affichent, sans défilement horizontal", async ({ page }) => {
  for (const r of ROUTES) {
    await page.goto(APP + "#" + r);
    await expect(page.locator("#view h1, #view .h-large").first()).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow, "débordement sur #" + r).toBe(false);
  }
});

test("l'espace de démonstration est clairement signalé (D3)", async ({ page }) => {
  await page.goto(APP + "#accueil");
  await expect(page.getByText("Mode démonstration.")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.dataset.workspace)).toBe("demo");
});

test("une route inconnue affiche une page introuvable", async ({ page }) => {
  await page.goto(APP + "#nimporte-quoi");
  await expect(page.getByRole("heading", { name: "Page introuvable" })).toBeVisible();
});

test("marquer un chapitre comme lu persiste après rechargement", async ({ page }) => {
  await page.goto(APP + "#c-socio-c1-resume");
  await page.getByRole("button", { name: "Marquer comme lu" }).click();
  await page.reload();
  await expect(page.getByText("Chapitre lu")).toBeVisible();
  expect((await state(page)).lu["socio|c1"]).toBe(true);
});

test("fiches : on ne peut noter qu'après avoir retourné, puis l'échéance est enregistrée", async ({ page }) => {
  await page.goto(APP + "#c-eco-c1-fiches");
  await page.locator("#fc").focus();
  await page.keyboard.press("3");
  expect((await state(page)).cartes || {}).toEqual({});
  await page.keyboard.press("Space");
  await expect(page.locator("#rate")).toBeVisible();
  await page.getByRole("button", { name: /^Facile/ }).click();
  const cartes = (await state(page)).cartes;
  const [k, v] = Object.entries(cartes)[0];
  expect(k).toMatch(/^eco\|c1\|\d+$/);
  expect(v.box).toBe(2);
});

test("quiz : un parcours complet enregistre le résultat", async ({ page }) => {
  await page.goto(APP + "#c-semio-c1-quiz");
  for (let i = 0; i < 5; i++) {
    await page.locator(".choice").first().click();
    await page.locator("#q-next").click();
  }
  await expect(page.getByRole("button", { name: "Recommencer" })).toBeVisible();
  const q = (await state(page)).quiz["semio|c1"];
  expect(q.tries).toBe(1);
  expect(q.best).toBeGreaterThanOrEqual(0);
});

test("onglets du chapitre : navigation au clavier avec les flèches", async ({ page }) => {
  await page.goto(APP + "#c-socio-c1-resume");
  await page.getByRole("tab", { name: "Résumé" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page).toHaveURL(/#c-socio-c1-essentiel$/);
  await expect(page.getByRole("tab", { name: "L'essentiel" })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel")).toBeVisible();
});

test("planning : cocher une tâche persiste", async ({ page }) => {
  await page.goto(APP + "#planning");
  await page.locator("[data-task]").first().click();
  expect(Object.values((await state(page)).plan).some(Boolean)).toBe(true);
});

test("planning : choisir ses heures par jour recalcule et se garde", async ({ page }) => {
  await page.goto(APP + "#planning");
  await expect(page.locator('[data-hours="6"]')).toHaveAttribute("aria-pressed", "true");
  await page.locator('[data-hours="8"]').click();
  await expect(page.locator('[data-hours="8"]')).toHaveAttribute("aria-pressed", "true");
  expect((await state(page)).plan.heures).toBe(8);
  await page.reload();
  await expect(page.locator('[data-hours="8"]')).toHaveAttribute("aria-pressed", "true");
});

test("planning : jour off et « Étudier » coché (date du jour, chapitre lu)", async ({ page }) => {
  await page.goto(APP + "#planning");
  const offBtn = page.locator("[data-off]").nth(1);
  const k = await offBtn.getAttribute("data-off");
  await offBtn.click();
  expect((await state(page)).plan["off|" + k]).toBe(true);
  await expect(page.locator('[data-off="' + k + '"]')).toHaveAttribute("aria-pressed", "true");
  await page.locator('[data-off="' + k + '"]').click();
  expect((await state(page)).plan["off|" + k]).toBeUndefined();
  const study = page.locator('[data-task*="|etude|"]').first();
  const key = await study.getAttribute("data-task");
  await study.click();
  const s = await state(page);
  expect(s.plan[key]).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  const [m, , c] = key.split("|");
  expect(s.lu[m + "|" + c]).toBe(true);
});

test("séance guidée : étapes, chronomètre, fin = chapitre lu et date enregistrée", async ({ page }) => {
  await page.goto(APP + "#guide-socio-c1");
  await expect(page.locator("#guide")).toBeVisible();
  await expect(page).toHaveURL(/#c-socio-c1-resume$/);
  await expect(page.locator("#guide")).toContainText("étape 1");
  await expect(page.locator("#guide-clock")).toHaveText(/^0[0-3]:\d\d$/);
  let n = 0;
  while (await page.locator("#guide-next").innerText().then((t) => !/Terminer/.test(t))) {
    await page.locator("#guide-next").click();
    n++;
    await expect(page.locator("#guide")).toContainText("étape " + (n + 1));
    expect(n).toBeLessThan(8);
  }
  await page.locator("#guide-next").click();
  await expect(page.locator("#guide")).toHaveCount(0);
  const s = await state(page);
  expect(s.lu["socio|c1"]).toBe(true);
  expect(s.plan["socio|etude|c1"]).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  // Le bouton d'entrée revient dans l'en-tête ; « Arrêter » ferme la séance.
  await page.locator("#guide-start").click();
  await expect(page.locator("#guide")).toBeVisible();
  await page.locator("#guide-stop").click();
  await expect(page.locator("#guide")).toHaveCount(0);
});

test("méthode : les 5 règles, la séance guidée et les sources", async ({ page }) => {
  await page.goto(APP + "#methode");
  await expect(page.locator(".regle")).toHaveCount(5);
  await expect(page.locator("#sources a")).toHaveCount(8);
  await expect(page.locator("#seance")).toContainText("pré-test");
  await expect(page.locator("#seance a.btn")).toHaveAttribute("href", /^#guide-/);
});

test("sauvegarde : export puis import restaure l'état, un code invalide est refusé", async ({ page }) => {
  await page.goto(APP + "#c-socio-c1-resume");
  await page.getByRole("button", { name: "Marquer comme lu" }).click();
  const code = await page.evaluate((k) => btoa(unescape(encodeURIComponent(localStorage.getItem(k)))), KEY);
  await page.evaluate(() => localStorage.clear());
  await page.goto(APP + "#parametres");
  await page.reload();
  await page.locator("#imp-text").fill("nimportequoi");
  await page.getByRole("button", { name: "Restaurer" }).click();
  await expect(page.locator("#toast")).toContainText("Sauvegarde refusée");
  await page.locator("#imp-text").fill(code);
  await page.getByRole("button", { name: "Restaurer" }).click();
  await expect(page.locator("#toast")).toContainText("Progression restaurée");
  expect((await state(page)).lu["socio|c1"]).toBe(true);
});

test("réinitialisation : demande une confirmation et peut être annulée", async ({ page }) => {
  await page.goto(APP + "#c-socio-c1-resume");
  await page.getByRole("button", { name: "Marquer comme lu" }).click();
  await page.goto(APP + "#parametres");
  await page.getByRole("button", { name: "Réinitialiser" }).click();
  await page.getByRole("button", { name: "Annuler" }).click();
  expect((await state(page)).lu["socio|c1"]).toBe(true);
});

test("recherche : trouve une notion et y mène", async ({ page, isMobile }) => {
  await page.goto(APP + "#accueil");
  if (isMobile) await page.getByRole("button", { name: "Rechercher" }).click();
  else await page.keyboard.press("Control+k");
  await page.getByRole("combobox", { name: "Rechercher" }).fill("handyside");
  await expect(page.locator(".spot-item").first()).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#c-droit-c1-/);
});

test("une progression existante (ancienne version) est lue sans être modifiée", async ({ page }) => {
  const legacy = { lu: { "socio|c1": true }, quiz: { "socio|c1": { best: 0.5, last: 0.5, tries: 2 } }, cartes: { "socio|c1|0": { box: 4, due: "2099-01-01" } }, plan: {}, journal: {}, prenom: "Alex", theme: "auto", focus: { min: 12 } };
  await page.addInitScript(([k, v]) => { if (!sessionStorage.getItem("seeded")) { localStorage.setItem(k, v); sessionStorage.setItem("seeded", "1"); } }, [KEY, JSON.stringify(legacy)]);
  await page.goto(APP + "#accueil");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Alex");
  expect(await state(page)).toEqual(legacy);
});

test("l'application fonctionne quand le stockage est bloqué", async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, "localStorage", { get() { throw new Error("bloqué"); } }));
  await page.goto(APP + "#accueil");
  await expect(page.locator(".subject-card").first()).toBeVisible();
});

test("révision : points faibles = fiches notées « À revoir », révisables même non dues", async ({ page }) => {
  await page.goto(APP + "#c-eco-c1-fiches");
  await page.locator("#fc").click();
  await page.getByRole("button", { name: /^À revoir/ }).click();
  await page.goto(APP + "#revision");
  await page.getByRole("button", { name: /^Points faibles · 1/ }).click();
  await expect(page.locator(".fc-top")).toContainText("1 / 1");
  await page.locator("#fc").click();
  await page.getByRole("button", { name: /^Facile/ }).click();
  await expect(page.locator("#view")).toContainText("Session terminée");
  await page.reload();
  await expect(page.getByRole("button", { name: /^Points faibles · 0/ })).toBeVisible();
});

test("examen blanc : choix du nombre, bilan par chapitre, refaire les ratées", async ({ page }) => {
  await page.goto(APP + "#blanc-droit");
  await page.locator("[data-n]").first().click();
  const n = +(await page.locator("[data-n].on").getAttribute("data-n")) || 0;
  await page.getByRole("button", { name: "Commencer" }).click();
  const total = +(await page.locator(".fc-top .tnum").last().textContent()).split("/")[1];
  if (n) expect(total).toBe(n);
  for (let i = 0; i < total; i++) {
    await page.locator(".choice").first().click();
    await page.locator("#q-next").click();
  }
  await expect(page.getByRole("button", { name: "Recommencer" })).toBeVisible();
  const missed = page.getByRole("button", { name: /^Refaire les \d+ question/ });
  if (await missed.count()) {
    const k = +(await missed.textContent()).match(/\d+/)[0];
    await missed.click();
    await expect(page.locator(".fc-top .tnum").last()).toHaveText("1 / " + k);
  }
});

test("examen blanc chronométré : temps écoulé, questions sans réponse comptées", async ({ page }) => {
  await page.clock.install();
  await page.goto(APP + "#blanc-droit");
  await page.locator('[data-t="30"]').click();
  await page.getByRole("button", { name: "Commencer" }).click();
  await expect(page.locator("#q-clock")).toBeVisible();
  await page.locator(".choice").first().click();
  await page.clock.runFor(60 * 60 * 1000);
  await expect(page.locator("#view")).toContainText("Temps écoulé");
  await expect(page.locator("#view")).toContainText("sans réponse");
});

test("rappel de mémoire : l'essentiel est caché pendant l'écriture, puis le rappel est enregistré", async ({ page }) => {
  await page.goto(APP + "#c-socio-c1-essentiel");
  await expect(page.locator("#essentiel-points")).toBeVisible();
  await page.getByRole("button", { name: "Commencer" }).click();
  await expect(page.locator("#essentiel-points")).toBeHidden();
  await page.locator("#recall-text").fill("Tout ce dont je me souviens");
  await page.getByRole("button", { name: "Comparer avec le cours" }).click();
  const boxes = page.locator("[data-rp]");
  expect(await boxes.count()).toBeGreaterThan(0);
  await boxes.first().check();
  await expect(page.locator("#recall-score")).toContainText("1 / ");
  await page.getByRole("button", { name: "Terminer" }).click();
  await expect(page.locator("#essentiel-points")).toBeVisible();
  expect((await state(page)).plan["socio|rappel|c1"]).toBe(true);
});

test("méthode : la page présente le calendrier et les techniques", async ({ page }) => {
  await page.goto(APP + "#methode");
  await expect(page.getByRole("heading", { name: "Tout apprendre en deux semaines" })).toBeVisible();
  await expect(page.getByText("Pratique de récupération", { exact: true })).toBeVisible();
  await expect(page.locator("#memoriser")).toContainText("Palais de mémoire");
});

test("questions d'examen : écrire, voir la réponse modèle, s'auto-évaluer", async ({ page }) => {
  await page.goto(APP + "#c-socio-c1-resume");
  await page.getByRole("tab", { name: /Examen · 1/ }).click();
  await expect(page).toHaveURL(/#c-socio-c1-examen$/);
  await page.locator("#qe-text-0").fill("Qui dit quoi…");
  await expect(page.locator("#qe-answer-0")).toBeHidden();
  await page.getByRole("button", { name: "Voir la réponse modèle" }).click();
  await expect(page.locator("#qe-answer-0")).toContainText("Lasswell (1948)");
  await page.getByRole("button", { name: "Oui", exact: true }).click();
  await expect(page.locator("[data-qe-ok]")).toBeVisible();
  expect((await state(page)).plan["qe|socio|c1|0"]).toBe(true);
  await page.getByRole("button", { name: "En partie" }).click();
  await expect(page.locator("[data-qe-ok]")).toHaveCount(0);
  expect((await state(page)).plan["qe|socio|c1|0"]).toBeUndefined();
});

test("écouter le résumé : lecture, pause, arrêt (synthèse vocale simulée)", async ({ page }) => {
  await page.addInitScript(() => {
    window.__spoken = [];
    const synth = { speaking: false, paused: false, getVoices: () => [{ lang: "fr-FR", name: "Test" }],
      speak(u) { window.__spoken.push(u.text); setTimeout(() => u.onend && u.onend(), 5); },
      pause() { this.paused = true; }, resume() { this.paused = false; }, cancel() { window.__cancelled = (window.__cancelled || 0) + 1; } };
    Object.defineProperty(window, "speechSynthesis", { value: synth, configurable: true });
    window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  });
  await page.goto(APP + "#c-socio-c1-resume");
  await page.getByRole("button", { name: "Écouter le résumé" }).click();
  await expect.poll(() => page.evaluate(() => window.__spoken.length)).toBeGreaterThan(3);
  const first = await page.evaluate(() => window.__spoken[0]);
  expect(first).toContain("Pourquoi des modèles");
  expect(await page.evaluate(() => window.__spoken.every((t) => t.length <= 220))).toBe(true);
  await expect(page.getByRole("button", { name: "Écouter le résumé" })).toBeVisible();
});

test("planning : export du planning en fichier d'agenda (.ics)", async ({ page }) => {
  await page.goto(APP + "#planning");
  await page.locator("#ics-hour").selectOption("14");
  const [dl] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Télécharger (.ics)" }).click()]);
  expect(dl.suggestedFilename()).toMatch(/^revisions-ihecs-\d{4}-\d{2}-\d{2}\.ics$/);
  const txt = readFileSync(await dl.path(), "utf8");
  expect(txt.startsWith("BEGIN:VCALENDAR")).toBe(true);
  expect(txt).toMatch(/DTSTART:\d{8}T140000\r\n/);
  expect(txt).toContain("SUMMARY:Examen : ");
});

test("l'essentiel : astuces « Pour retenir » et texte à trous", async ({ page }) => {
  await page.goto(APP + "#c-socio-c1-essentiel");
  await expect(page.locator("#essentiel-astuces")).toContainText("Lasswell sur les 5 doigts");
  await page.getByRole("button", { name: "Texte à trous" }).click();
  const holes = page.locator("[data-hole]");
  const n = await holes.count();
  expect(n).toBeGreaterThan(3);
  await expect(page.locator("#cloze-bar")).toContainText("0 / " + n);
  await holes.first().click();
  await expect(holes.first()).toHaveClass(/open/);
  await expect(page.locator("#cloze-bar")).toContainText("1 / " + n);
  await page.getByRole("button", { name: "Tout révéler" }).click();
  await expect(page.locator("#cloze-bar")).toContainText(n + " / " + n);
  await page.getByRole("button", { name: "Revoir en clair" }).click();
  await expect(holes).toHaveCount(0);
  // Le rappel de mémoire cache aussi les astuces.
  await page.getByRole("button", { name: "Commencer" }).click();
  await expect(page.locator("#essentiel-astuces")).toBeHidden();
});

test("défi éclair : répondre, arrêter, bilan et record", async ({ page }) => {
  await page.goto(APP + "#defi");
  await expect(page.getByRole("heading", { name: "Défi éclair" })).toBeVisible();
  await page.getByRole("button", { name: /Toutes les matières/ }).click();
  await page.getByRole("button", { name: "Lancer le défi" }).click();
  await expect(page.locator("#defi-left")).toBeVisible();
  const first = page.locator("[data-dj]").first();
  await first.click();
  await expect(page.locator(".choice.right")).toHaveCount(1);
  const good = await first.evaluate((b) => b.classList.contains("right"));
  await expect(page.locator("#defi-score")).toHaveText(good ? "10" : "0");
  await page.getByRole("button", { name: "Arrêter" }).click();
  await expect(page.locator(".defi-end")).toContainText((good ? 1 : 0) + "/1");
  const rec = (await state(page)).plan["defi|all"];
  if (good) expect(rec).toBe(10); else expect(rec).toBeUndefined();
  if (!good) await expect(page.locator(".defi-miss")).toHaveCount(1);
  await page.getByRole("button", { name: "Changer de matière" }).click();
  await expect(page.getByRole("button", { name: "Lancer le défi" })).toBeVisible();
});

test("fiches PDF : liens de téléchargement vers le site et partage", async ({ page }) => {
  await page.addInitScript(() => { window.__shared = []; navigator.share = (d) => { window.__shared.push(d); return Promise.resolve(); }; });
  await page.goto(APP + "#telecharger");
  await expect(page.getByRole("heading", { name: "Fiches PDF" })).toBeVisible();
  const dl = page.locator("a[data-dl]");
  expect(await dl.count()).toBeGreaterThanOrEqual(6);
  const href = await page.locator('a[data-dl="Fiche-synthese-histoire.pdf"]').getAttribute("href");
  expect(href).toBe("https://lukecage2003.github.io/Ihecs/exports/Fiche-synthese-histoire.pdf");
  await expect(page.locator('a[data-dl="Fiche-synthese-histoire.pdf"]')).toHaveAttribute("download", "Fiche-synthese-histoire.pdf");
  await page.locator('[data-share="Fiche-synthese-histoire.pdf"]').click();
  const shared = await page.evaluate(() => window.__shared);
  expect(shared[0].url).toBe("https://lukecage2003.github.io/Ihecs/exports/Fiche-synthese-histoire.pdf");
});

test("tableau de bord : niveau, badges et accès rapides", async ({ page }) => {
  await page.goto(APP + "#accueil");
  await expect(page.locator(".game")).toContainText("XP");
  await expect(page.locator(".badge-it")).toHaveCount(16);
  await page.locator(".quick-card.q-defi").click();
  await expect(page).toHaveURL(/#jeux$/);
});

test("frise des dates : remettre dans l'ordre, retrouver la date, réviser la frise", async ({ page }) => {
  await page.goto(APP + "#frise");
  await expect(page.getByRole("heading", { name: "Frise des dates" })).toBeVisible();
  // Le mode « Retenir » s'ouvre d'abord ; mode ordre : 5 événements touchés dans l'ordre affiché, puis correction.
  await page.getByRole("button", { name: "Remettre en ordre" }).click();
  const its = page.locator("[data-oi]");
  await expect(its).toHaveCount(5);
  for (let i = 0; i < 5; i++) await its.nth(i).click();
  await expect(page.locator(".frise-right li")).toHaveCount(5);
  await expect(page.locator(".frise-right")).toContainText("1948");
  // Mode date : 4 choix, la bonne réponse est signalée.
  await page.getByRole("button", { name: "Quelle date ?" }).click();
  await expect(page.locator("[data-dd]")).toHaveCount(4);
  await page.locator("[data-dd]").first().click();
  await expect(page.locator(".choice.right")).toHaveCount(1);
  // Frise complète : dates cachées puis révélées.
  await page.getByRole("button", { name: "La frise" }).click();
  await expect(page.locator(".frise-list li")).toHaveCount(5);
  await page.getByRole("button", { name: "Cacher les dates" }).click();
  await page.locator("[data-hole]").first().click();
  await expect(page.locator("[data-hole]").first()).toHaveClass(/open/);
});

test("révision : le carnet d'erreurs vide explique comment il se remplit", async ({ page }) => {
  await page.goto(APP + "#revision");
  await page.getByRole("button", { name: /Mes erreurs · 0/ }).click();
  await expect(page.locator("#fc-slot")).toContainText("Aucune erreur dans ton carnet");
});

test("jeux : la salle de jeux mène à chaque jeu, et « Au hasard » propose une activité", async ({ page }) => {
  await page.goto(APP + "#jeux");
  await expect(page.getByRole("heading", { name: "Jeux", exact: true })).toBeVisible();
  await expect(page.locator(".game-card")).toHaveCount(6);
  await page.locator(".game-card.g-defi").click();
  await expect(page).toHaveURL(/#defi$/);
  await page.goto(APP + "#jeux");
  await page.getByRole("button", { name: "Au hasard" }).click();
  await expect(page).not.toHaveURL(/#accueil$/);
  await expect(page.locator("#view h1").first()).toBeVisible();
});

test("associer : relier les 5 termes à leur définition, avec erreurs comptées", async ({ page }) => {
  await page.goto(APP + "#jeux");
  await page.locator(".game-card.g-assoc").click();
  const terms = page.locator("[data-at]");
  await expect(terms).toHaveCount(5);
  const n = 5;
  // Une erreur volontaire : un terme et une définition qui ne vont pas ensemble.
  const t0 = await terms.first().getAttribute("data-at");
  await terms.first().click();
  await page.locator('[data-ad]:not([data-ad="' + t0 + '"])').first().click();
  await expect(page.locator("#as-err")).toHaveText("1");
  for (let i = 0; i < n; i++) {
    await page.locator('[data-at="' + i + '"]').click();
    await page.locator('[data-ad="' + i + '"]').click();
  }
  await expect(page.locator(".assoc-d.ok")).toHaveCount(5);
  await expect(page.locator(".defi-end")).toContainText("+3 s par erreur");
  await page.getByRole("button", { name: "Jouer à Vrai ou faux" }).click();
  await expect(page.locator(".vf-term")).toBeVisible();
});

test("vrai ou faux : répondre au clavier, correction et bilan", async ({ page }) => {
  await page.goto(APP + "#jeux");
  await page.locator(".game-card.g-vf").click();
  await expect(page.locator(".vf-term")).toBeVisible();
  const total = Number((await page.locator(".vf .frise-top .small").first().innerText()).match(/\/ (\d+)/)[1]);
  for (let i = 0; i < total; i++) {
    await page.keyboard.press(i % 2 ? "v" : "f");
    await expect(page.locator("#vf-after .explain")).toBeVisible();
    await page.locator("#vf-next").click();
  }
  await expect(page.locator(".defi-end")).toContainText("/ " + total);
});

test("accueil le soir : « Avant de dormir » ouvre les points faibles", async ({ page }) => {
  await page.addInitScript(() => { const D = Date; const fixed = new D(2026, 11, 23, 21, 30).getTime(); globalThis.Date = class extends D { constructor(...a) { super(...(a.length ? a : [fixed])); } static now() { return fixed; } }; });
  await page.goto(APP + "#c-socio-c1-fiches");
  await page.locator("#fc").click();
  await page.locator('#rate [data-r="2"]').click();
  await page.goto(APP + "#accueil");
  await expect(page.locator("#soir")).toContainText("Avant de dormir");
  await page.locator("[data-soir]").click();
  await expect(page.locator('[data-mode="faibles"]')).toHaveAttribute("aria-pressed", "true");
});
