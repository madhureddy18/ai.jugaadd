"""Fetch @maddiee.makess stats (followers + every reel's numbers) into stats.json.
Runs on GitHub Actions (stats.yml) daily and on demand. The daily reel runs read stats.json to learn what works.
Env: IG_TOKEN.
"""
import datetime as dt
import json
import os
from pathlib import Path

import requests

G = "https://graph.instagram.com/v26.0"
IST = dt.timezone(dt.timedelta(hours=5, minutes=30))
T = os.environ["IG_TOKEN"]
OUT = Path(__file__).parent / "stats.json"


def get(path, **p):
    p["access_token"] = T
    r = requests.get(f"{G}/{path}", params=p, timeout=60)
    return r.json() if r.ok else {"_error": r.text[:300]}


me = get("me", fields="username,followers_count,follows_count,media_count")
reels, url = [], None
data = get("me/media", fields="id,caption,media_product_type,permalink,timestamp,like_count,comments_count", limit=50)
while data and data.get("data") is not None:
    for m in data["data"]:
        row = {k: m.get(k) for k in ("id", "permalink", "timestamp", "like_count", "comments_count", "media_product_type")}
        row["caption"] = (m.get("caption") or "")[:120]
        ins = get(f"{m['id']}/insights", metric="views,reach,saved,shares,total_interactions,follows,ig_reels_avg_watch_time")
        if "_error" in ins:  # some metrics are not available on every media; retry with the core set
            ins = get(f"{m['id']}/insights", metric="views,reach,saved,shares,total_interactions")
        for x in ins.get("data", []):
            v = x.get("values", [{}])[0].get("value") if x.get("values") else x.get("total_value", {}).get("value")
            row[x["name"]] = v
        if "_error" in ins:
            row["insights_error"] = ins["_error"][:160]
        reels.append(row)
    nxt = (data.get("paging") or {}).get("next")
    if not nxt or len(reels) >= 150:
        break
    data = requests.get(nxt, timeout=60).json()

hist = []
if OUT.exists():
    try:
        hist = json.loads(OUT.read_text()).get("followers_history", [])
    except Exception:
        pass
today = dt.datetime.now(IST).strftime("%Y-%m-%d")
if me.get("followers_count") is not None:
    hist = [h for h in hist if h[0] != today] + [[today, me["followers_count"]]]
OUT.write_text(json.dumps({"updated": dt.datetime.now(IST).isoformat(timespec="minutes"), "account": me,
                           "followers_history": hist[-120:], "reels": reels}, indent=1, ensure_ascii=False) + "\n")
print(me, len(reels), "media")
