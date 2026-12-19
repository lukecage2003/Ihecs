// Export du planning en fichier d'agenda (.ics).
import { test } from "node:test";
import assert from "node:assert/strict";
import { buildIcs, icsEscape, icsFold } from "../../src/domain/ics.js";

const M = { id: "hist", nom: "Histoire", examen: { date: "2027-01-05T13:00:00.000Z", consignes: ["Examen : mardi 5 janvier 2027, de 14 h à 15 h, salle B155."] } };
const plan = [
  { k: "2027-01-03", d: new Date(2027, 0, 3), min: 70, tasks: [{ key: "a", titre: "Étudier : Chapitre 1; la Révolution", sub: "Histoire, résumé", min: 60 }, { key: "b", titre: "Quiz", min: 10 }] },
  { k: "2027-01-05", d: new Date(2027, 0, 5), min: 0, tasks: [{ exam: true, m: M, key: "hist|exam", titre: "Examen : Histoire" }] }
];

test("ics : séance quotidienne à l'heure choisie et examen en UTC, avec rappels", () => {
  const txt = buildIcs(plan, { hour: 14, now: new Date("2026-12-20T10:00:00Z"), url: "https://exemple.test/" });
  assert.ok(txt.startsWith("BEGIN:VCALENDAR\r\n") && txt.endsWith("END:VCALENDAR\r\n"));
  assert.ok(txt.includes("DTSTART:20270103T140000") && txt.includes("DTEND:20270103T151000"));
  assert.ok(txt.includes("DTSTART:20270105T130000Z"));
  assert.ok(txt.includes("SUMMARY:Examen : Histoire"));
  assert.ok(txt.includes("Chapitre 1\\; la Révolution"));
  assert.equal((txt.match(/BEGIN:VEVENT/g) || []).length, 2);
  assert.equal((txt.match(/BEGIN:VALARM/g) || []).length, 2);
  for (const line of txt.split("\r\n")) assert.ok(new TextEncoder().encode(line).length <= 75, line);
});

test("ics : échappement et repli des lignes", () => {
  assert.equal(icsEscape("a,b;c\\d\ne"), "a\\,b\\;c\\\\d\\ne");
  const long = "DESCRIPTION:" + "é".repeat(80);
  const f = icsFold(long);
  assert.ok(f.split("\r\n ").every((l) => new TextEncoder().encode(l).length <= 75));
  assert.equal(f.split("\r\n ").join(""), long);
});
