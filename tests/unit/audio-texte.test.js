// Texte préparé pour la voix (scripts/audio.py --text) : aucun symbole Markdown ni signe lu de travers.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

const py = spawnSync("python3", ["-I", "scripts/audio.py", "--voice", "-", "--text"], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });

test("audio : texte lu sans symboles, abréviations et siècles développés", { skip: py.error ? "python3 absent" : false }, () => {
  assert.equal(py.status, 0, py.stderr);
  const txt = py.stdout.split("\n").filter((l) => !l.startsWith("=== ")).join("\n");
  assert.ok(!/[*#|=`→≈≠%€$]/.test(txt), "symbole restant : " + (txt.match(/.{0,30}[*#|=`→≈≠%€$].{0,30}/) || [""])[0]);
  assert.ok(!/\bJ\.-C\./.test(txt) && !/\bex\./.test(txt));
  assert.ok(!/\b[IVX]+e siècle/.test(txt), "siècle en chiffres romains");
  assert.match(txt, /dix-neuvième siècle/);
  assert.match(txt, /avant Jésus-Christ/);
  const files = py.stdout.split("\n").filter((l) => l.startsWith("=== ")).length;
  assert.ok(files > 150, files + " audios");
});
