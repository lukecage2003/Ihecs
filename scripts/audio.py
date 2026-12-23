#!/usr/bin/env python3
"""Audios des cours avec une voix neuronale (Piper, voix française « siwis », CC-BY 4.0).

Pour chaque chapitre des cours intégrés (cours/*.json) :
  audio/<matiere>-<chapitre>-resume.mp3   le résumé lu
  audio/<matiere>-<chapitre>-qr.mp3       les fiches en questions-réponses (pause pour répondre)

Un fichier n'est régénéré que si son texte a changé (audio/manifest.json garde les empreintes).
Usage : python3 scripts/audio.py --voice <modele.onnx> [--out audio] [--only filo-c1] [--text]
"""
import argparse, glob, hashlib, json, os, re, subprocess, sys, tempfile, wave
from concurrent.futures import ProcessPoolExecutor

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VERSION = "3"  # à changer quand la préparation du texte change : tout est régénéré

ORD = ["", "premier", "deuxième", "troisième", "quatrième", "cinquième", "sixième", "septième", "huitième", "neuvième", "dixième",
       "onzième", "douzième", "treizième", "quatorzième", "quinzième", "seizième", "dix-septième", "dix-huitième", "dix-neuvième",
       "vingtième", "vingt-et-unième"]
ROM = {"I": 1, "V": 5, "X": 10}
MOIS = ["", "janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"]
FRAC = {"1/2": "un demi", "1/3": "un tiers", "2/3": "deux tiers", "1/4": "un quart", "3/4": "trois quarts", "1/5": "un cinquième"}


def roman(s):
    n, prev = 0, 0
    for ch in reversed(s):
        v = ROM[ch]
        n = n - v if v < prev else n + v
        prev = max(prev, v)
    return n


def ordinal(n, fem=False):
    if n == 1:
        return "première" if fem else "premier"
    return ORD[n] if 0 < n < len(ORD) else str(n) + "e"


def speakable(t):
    """Texte Markdown du cours -> texte à lire (sans symboles, abréviations développées)."""
    t = t.replace("\u00a0", " ").replace("\u202f", " ")
    t = re.sub(r"```.*?```", " ", t, flags=re.S)                      # blocs de code : non lus
    t = re.sub(r"`([^`]*)`", lambda m: re.sub(r"[^\wÀ-ÿ]+", " ", m.group(1)), t)
    t = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", t)                     # liens
    t = re.sub(r"\*\*|==|__|\*", "", t)
    t = re.sub(r"(?m)^\s*>\s?", "", t)
    t = re.sub(r"(?m)^\s*[-•]\s+", "", t)
    t = re.sub(r"\b(av|apr)\.\s*J\.-C\.", lambda m: ("avant" if m.group(1) == "av" else "après") + " Jésus-Christ", t)
    t = t.replace("J.-C.", "Jésus-Christ")
    t = re.sub(r"\b([IVX]+)(e|ème|er|re)\b", lambda m: ordinal(roman(m.group(1)), m.group(2) == "re"), t)
    t = re.sub(r"\b(\d{1,2})(e|ème)\b", lambda m: ordinal(int(m.group(1))), t)
    t = re.sub(r"\b1er\b", "premier", t)
    t = re.sub(r"\b1re\b", "première", t)
    t = re.sub(r"\b(\d{1,2})/(\d{1,2})/(\d{4})\b", lambda m: (("premier" if m.group(1) in ("1", "01") else str(int(m.group(1)))) + " " + MOIS[int(m.group(2))] + " " + m.group(3)) if 0 < int(m.group(2)) < 13 else m.group(0), t)
    for k, v in FRAC.items():
        t = re.sub(r"(?<![\d/])" + re.escape(k) + r"(?![\d/])", v, t)
    t = re.sub(r"(\d) (?=\d{3}\b)", r"\1", t)                          # 100 000 -> 100000
    t = re.sub(r"\b(\d{3,4}) ?[-–] ?(\d{2,4})\b", r"\1 à \2", t)       # 2025-2026, 470-399
    t = re.sub(r"(\d) ?– ?(\d)", r"\1 à \2", t)
    t = re.sub(r"(?<![\w])[−-](?=\d)", "moins ", t)
    t = re.sub(r"(?<![\w])\+(?=\d)", "plus ", t)
    t = re.sub(r"\s*%\s*/\s*an", " pour cent par an", t)
    t = t.replace("‰", " pour mille").replace("%", " pour cent")
    t = re.sub(r"(milliards?|millions?)\s*\$", r"\1 de dollars", t)
    t = re.sub(r"(milliards?|millions?)\s*€", r"\1 d'euros", t)
    t = t.replace("€", " euros").replace("$", " dollars")
    t = re.sub(r"\s*/\s*(an|mois|jour|semaine|heure|h)\b", lambda m: " par " + {"h": "heure"}.get(m.group(1), m.group(1)), t)
    t = re.sub(r"\s*/\s*s\b", " par seconde", t)
    rep = {"→": ", puis ", "⇒": ", donc ", "↔": " et ", "←": ", à cause de ", "↑": " en hausse", "↓": " en baisse",
           "≈": " environ ", "~": " environ ", "≠": ", à ne pas confondre avec, ", "≤": " au plus ", "≥": " au moins ",
           "×": " fois ", "&": " et ", "·": ", ", "—": ", ", "…": "...", "|": ", ", "«": "", "»": "", "‹": "", "›": "", "[": "", "]": "", "{": "", "}": "", "#": "", "_": " "}
    t = t.replace("<=", " inférieur ou égal à ").replace(">=", " supérieur ou égal à ").replace("//", ", ")
    t = re.sub(r"(\b[\w()]{1,4}|\d) = ", r"\1 égale ", t)
    t = t.replace("=", " égale ").replace(" − ", " moins ")
    t = re.sub(r"(?<![\w])/(\d+)", r"sur \1", t)
    t = re.sub(r" \+ ", " plus ", t).replace("+", " plus ")
    t = re.sub(r" / ", " sur ", t)
    t = re.sub(r"(?<=\s)>(?=\s?\d)", " plus de ", t)
    t = re.sub(r"(?<=\s)<(?=\s?\d)", " moins de ", t)
    t = re.sub(r"\s[<>]\s", ", ", t)
    for k, v in rep.items():
        t = t.replace(k, v)
    abbr = {r"\bex\.": "par exemple", r"\bart\.": "article", r"\bpers\.": "personnes", r"\bhab\.": "habitants", r"\bnov\.": "novembre",
            r"\btab\.": "tableau", r"\bcf\.": "voir", r"\betc\.": "et cetera.", r"\bvs\b": "contre", r"\bc\.-à-d\.": "c'est-à-dire"}
    for k, v in abbr.items():
        t = re.sub(k, v, t)
    t = re.sub(r"(\w)/(\w)", r"\1 ou \2", t)
    t = re.sub(r"[ \t]+", " ", t)
    t = re.sub(r" +([,.;:!?])", r"\1", t)
    t = re.sub(r",\s*,", ",", t)
    return t.strip()


def resume_parts(m, c):
    """[(texte, silence après en s)] : titres et paragraphes du résumé."""
    parts = [(speakable(m["nom"]) + ". " + speakable(c["titre"]) + ".", 1.0)]
    rows = []
    for line in (c.get("resume") or "").split("\n"):
        s = line.strip()
        if not s:
            continue
        if s.startswith("|"):
            cells = [x.strip() for x in s.strip("|").split("|")]
            if all(re.fullmatch(r":?-{2,}:?", x) for x in cells if x):
                continue
            txt = speakable(" : ".join(x for x in cells if x)).rstrip(".") + "."
            parts.append((txt, 0.5))
            continue
        head = re.match(r"^#{1,6}\s+(.*)", s)
        if head:
            parts.append((speakable(head.group(1)).rstrip(".:") + ".", 0.9))
        else:
            txt = speakable(s)
            if txt:
                parts.append((txt if re.search(r"[.!?:;]$", txt) else txt + ".", 0.55))
    return [p for p in parts if re.search(r"\w", p[0])]


def qr_parts(m, c, pause):
    parts = [(speakable(m["nom"]) + ". " + speakable(c["titre"]) + ". Questions-réponses : après chaque question, réponds à voix haute pendant le silence, puis écoute la réponse.", 1.2)]
    for i, f in enumerate(c.get("fiches") or []):
        q, r = speakable(str(f.get("q", ""))), speakable(str(f.get("r", "")))
        if not q or not r:
            continue
        parts.append(("Question " + str(i + 1) + ". " + q, pause))
        parts.append((r if re.search(r"[.!?]$", r) else r + ".", 1.4))
    parts.append(("Fin des questions de ce chapitre.", 0.5))
    return parts if len(parts) > 2 else []


def jobs():
    out = []
    for p in sorted(glob.glob(os.path.join(ROOT, "cours", "*.json"))):
        d = json.load(open(p, encoding="utf-8"))
        for m in d.get("subjects", []):
            for c in m.get("chapitres", []):
                key = m["id"] + "-" + c["id"]
                r = resume_parts(m, c)
                if r:
                    out.append((key + "-resume", r))
                q = qr_parts(m, c, 4.0)
                if q:
                    out.append((key + "-qr", q))
                # Entraînement à l'oral : chaque question d'examen et sa réponse modèle, séparément.
                for i, qe in enumerate(c.get("questionsExamen") or []):
                    qt, rt = speakable(str(qe.get("q", ""))), speakable(str(qe.get("r", "")))
                    if qt and rt:
                        out.append(("oral/" + key + "-" + str(i) + "-q", [(qt if re.search(r"[.!?]$", qt) else qt + ".", 0.3)]))
                        out.append(("oral/" + key + "-" + str(i) + "-r", [("Réponse modèle. " + rt if re.search(r"[.!?]$", rt) else "Réponse modèle. " + rt + ".", 0.3)]))
    return out


VOICE = None


def synth(args):
    name, parts, voice_path, out_dir = args
    global VOICE
    from piper import PiperVoice, SynthesisConfig
    if VOICE is None:
        VOICE = PiperVoice.load(voice_path)
    cfg = SynthesisConfig(length_scale=1.05)
    rate = VOICE.config.sample_rate
    pcm = bytearray()
    for text, sil in parts:
        for ch in VOICE.synthesize(text, syn_config=cfg):
            pcm += ch.audio_int16_bytes
        pcm += b"\x00\x00" * int(rate * sil)
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp:
        wav = tmp.name
    with wave.open(wav, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(rate); w.writeframes(bytes(pcm))
    dst = os.path.join(out_dir, name + ".mp3")
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-ac", "1", "-ar", "22050", "-codec:a", "libmp3lame", "-b:a", "48k",
                    "-metadata", "artist=IHECS Study OS", "-metadata", "title=" + parts[0][0], dst], check=True)
    os.unlink(wav)
    return name, len(pcm) / 2 / rate


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--voice", required=True)
    ap.add_argument("--out", default=os.path.join(ROOT, "audio"))
    ap.add_argument("--only")
    ap.add_argument("--text", action="store_true", help="affiche le texte préparé sans générer")
    ap.add_argument("--workers", type=int, default=os.cpu_count() or 2)
    a = ap.parse_args()
    todo = [j for j in jobs() if not a.only or j[0].startswith(a.only)]
    if a.text:
        for name, parts in todo:
            print("=== " + name); print("\n".join(p[0] for p in parts))
        return
    os.makedirs(os.path.join(a.out, "oral"), exist_ok=True)
    mpath = os.path.join(a.out, "manifest.json")
    man = json.load(open(mpath)) if os.path.exists(mpath) else {}
    sig = lambda parts: hashlib.sha256((VERSION + json.dumps(parts, ensure_ascii=False)).encode()).hexdigest()[:16]
    need = [(n, p, a.voice, a.out) for n, p in todo if man.get(n, {}).get("h") != sig(p) or not os.path.exists(os.path.join(a.out, n + ".mp3"))]
    print(len(todo), "audios,", len(need), "à générer", flush=True)
    sigs = dict((n, sig(p)) for n, p in todo)
    with ProcessPoolExecutor(max_workers=a.workers) as ex:
        for i, (name, dur) in enumerate(ex.map(synth, need), 1):
            man[name] = {"h": sigs[name], "s": round(dur)}
            print(i, "/", len(need), name, round(dur), "s", flush=True)
            if i % 10 == 0:
                json.dump(man, open(mpath, "w"), indent=0, sort_keys=True)
    if not a.only:
        keep = set(sigs)
        man = {k: v for k, v in man.items() if k in keep}
    json.dump(man, open(mpath, "w"), indent=0, sort_keys=True)


if __name__ == "__main__":
    sys.exit(main())
