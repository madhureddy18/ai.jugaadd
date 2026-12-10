"""Gemini multi-speaker TTS for @maddiee.makess (Maddie + Claude in ONE request per take).

    GEMINI_API_KEY=... python studio/voices/gemini/gemini_tts.py studio/voices/gemini/samples.json out

Config: {"model": "...", "style": "...", "takes": [{"name": "A", "maddie": "Puck", "claude": "Charon"}], "lines": [["maddie", "text"], ...]}
Writes out/<name>.wav (24 kHz mono) per take. Free tier is ~15 TTS requests/day, so keep takes few.
"""
import base64, json, os, subprocess, sys, time, urllib.request, urllib.error

def call(model, key, prompt, voices, lines=None, temperature=None):
    if lines and "2.5" not in model:
        style = prompt.split("\n\n")[0]
        parts = [{"text": t, "speechMetadata": {"speaker": spk}} for spk, t in lines]
    else:
        parts = [{"text": prompt}]
    body = {
        "contents": [{"parts": parts}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            **({"temperature": temperature} if temperature is not None else {}),
            "speechConfig": {"multiSpeakerVoiceConfig": {"speakerVoiceConfigs": [
                {"speaker": spk, "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": v}}} for spk, v in voices.items()]}},
        },
    }
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={key}"
    req = urllib.request.Request(url, json.dumps(body).encode(), {"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=300) as r:
        data = json.load(r)
    return base64.b64decode(data["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])

def main(cfg_path, out):
    cfg = json.load(open(cfg_path)); key = os.environ["GEMINI_API_KEY"]; os.makedirs(out, exist_ok=True)
    script = "\n".join(f"{'Maddie' if w == 'maddie' else 'Claude'}: {t}" for w, t in cfg["lines"])
    prompt = cfg["style"] + "\n\n" + script
    models = [cfg["model"]] + cfg.get("fallback_models", [])
    for n, take in enumerate(cfg["takes"]):
        if n: time.sleep(35)  # stay under the per-minute limit
        pcm = None
        for m in models:
            try:
                pcm = call(m, key, prompt, {"Maddie": take["maddie"], "Claude": take["claude"]},
                           [("Maddie" if w == "maddie" else "Claude", t) for w, t in cfg["lines"]], cfg.get("temperature")); print("ok", take["name"], m); break
            except urllib.error.HTTPError as e:
                print("fail", take["name"], m, e.code, e.read()[:300])
                if e.code == 429:
                    time.sleep(65)
                    try:
                        pcm = call(m, key, prompt, {"Maddie": take["maddie"], "Claude": take["claude"]},
                                   [("Maddie" if w == "maddie" else "Claude", t) for w, t in cfg["lines"]], cfg.get("temperature")); print("ok", take["name"], m); break
                    except urllib.error.HTTPError as e2:
                        print("fail again", take["name"], m, e2.code, e2.read()[:200])
                time.sleep(3)
        time.sleep(25)
        if pcm is None:
            continue
        raw = os.path.join(out, take["name"] + ".pcm"); open(raw, "wb").write(pcm)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", raw,
                        os.path.join(out, f"{take['name']}_maddie-{take['maddie']}_claude-{take['claude']}.wav")], check=True)
        os.remove(raw)

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
