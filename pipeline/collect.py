#!/usr/bin/env python3
"""Prism daily collector — gathers informative visuals (charts, maps, guides,
infographics) from curated communities and builds docs/data/feed.json.

Design rules:
- image posts only (no galleries, videos, or text) -> no people pics by construction
- community upvotes above a per-source threshold act as the quality filter
- keyword classification maps each visual to a category and a visual type
"""
import hashlib
import json
import re
import time
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from pathlib import Path

import requests

UA = {"User-Agent": "PrismDailyBot/1.0 (personal news-visual aggregator; contact: repo owner)"}

DOCS = Path(__file__).resolve().parent.parent / "docs"
FEED_DIR = DOCS / "feed"
DATA_DIR = DOCS / "data"
KEEP_DAYS = 5

# subreddit -> (min score, default category)
SOURCES = {
    "dataisbeautiful": (400, "Economics"),
    "MapPorn": (300, "Society"),
    "coolguides": (250, "Lifestyle"),
    "Infographics": (100, "Business"),
    "dataart": (60, "Arts"),
}

CATEGORY_RULES = [
    # specific domains first — they outrank generic money/economy terms
    ("Healthcare", r"\b(hospital|doctor|nurse|drug|vaccine|disease|cancer|medical|medicare|medicaid|pharma|health worker)\b"),
    ("Health", r"\b(mental health|health|sleep|diet|exercise|longevity|depression|fitness|nutrition|smoking|alcohol|life expectancy)\b"),
    ("AI", r"\b(ai\b|artificial intelligence|llm|gpt|machine learning|neural|chatbot|openai|anthropic|model)\b"),
    ("Climate", r"\b(climate|warming|emission|carbon|co2|temperature anomaly|greenhouse)\b"),
    ("Education", r"\b(school|university|college|student|teacher|literacy|education|degree|could read|learning)\b"),
    ("Markets", r"\b(stock|stocks|s&p|nasdaq|market cap|investor|portfolio|etf|bond|yield|wall street)\b"),
    ("Banking", r"\b(bank|banks|banking|interest rate|central bank|federal reserve|ecb|mortgage rate)\b"),
    ("Finance", r"\b(financ|hedge fund|crypto|bitcoin|revenue|profit|earnings|ipo|billion)\b"),
    ("Economics", r"\b(gdp|inflation|economy|economic|unemployment|wage|income|trade|tariff|debt|recession|productivity|cost of living)\b"),
    ("Technology", r"\b(tech|software|chip|semiconductor|smartphone|internet|app\b|data center|robot|cyber|hack)\b"),
    ("Environment", r"\b(renewable|solar|wind energy|energy|electricity|ev\b|electric vehicle|battery|nuclear|oil|gas|coal|recycl)\b"),
    ("Nature", r"\b(animal|species|forest|ocean|wildlife|bird|tree|biodiversity|national park|earthquake|volcano)\b"),
    ("Politics", r"\b(election|vote|voter|president|congress|senate|parliament|poll\b|democrat|republican|geopolitic|war\b|sanction)\b"),
    ("Society", r"\b(population|demograph|city|cities|urban|language|migration|inequality|poverty|crime|happiness|country|countries)\b"),
    ("Real Estate", r"\b(housing|house price|home price|rent\b|real estate|property)\b"),
    ("Insurance", r"\b(insurance|premium|claim)\b"),
    ("Food", r"\b(food|restaurant|coffee|beer|wine|crop|agriculture|farm|meat|sugar|grocery)\b"),
    ("Music", r"\b(music|song|album|spotify|artist|band|concert|streaming)\b"),
    ("Movies", r"\b(movie|film|box office|cinema|netflix|hollywood|director)\b"),
    ("Books", r"\b(book|novel|author|reading|bestseller|publish)\b"),
    ("Literature", r"\b(poetry|literature|literary|shakespeare)\b"),
    ("Sports", r"\b(sport|football|soccer|nba|nfl|olympic|athlete|team)\b"),
    ("Arts", r"\b(art\b|artist|museum|painting|gallery|exhibition|design)\b"),
    ("Culture", r"\b(culture|tradition|heritage|festival|language)\b"),
    ("Religion", r"\b(religion|christian|muslim|islam|church|bible|faith|catholic)\b"),
    ("Spirituality", r"\b(meditation|spiritual|mindful|yoga|prayer)\b"),
    ("Psychology", r"\b(psycholog|brain|behavior|cognitive|personality|bias)\b"),
    ("Philosophy", r"\b(philosoph|ethic|moral|stoic)\b"),
    ("Hospitality", r"\b(hotel|tourism|tourist|travel|airline|flight|cruise)\b"),
    ("Lifestyle", r"\b(lifestyle|habit|productivity|work.?life|retirement|daily routine)\b"),
    ("Style", r"\b(fashion|clothing|brand|luxury|sneaker)\b"),
    ("Business", r"\b(business|company|companies|corporate|industry|retail|e-?commerce|supply chain|startup|brand)\b"),
]

VALID_CATEGORIES = {
    "Politics", "Business", "Finance", "Economics", "Banking", "Healthcare",
    "Education", "Hospitality", "Culture", "Society", "Philosophy", "Psychology",
    "Insurance", "Real Estate", "Technology", "AI", "Arts", "Health", "Lifestyle",
    "Style", "Music", "Movies", "Books", "Literature", "Spirituality", "Religion",
    "Climate", "Environment", "Nature", "Food", "Markets", "Sports",
}


def classify_category(title: str, default: str) -> str:
    t = title.lower()
    for cat, pattern in CATEGORY_RULES:
        if re.search(pattern, t):
            return cat
    return default if default in VALID_CATEGORIES else "Society"


def classify_type(title: str, sub: str) -> str:
    t = title.lower()
    if sub == "MapPorn" or re.search(r"\bmap\b|\bmapped\b", t):
        return "Map"
    if sub == "coolguides" or re.search(r"\bguide\b|how to|explained", t):
        return "Guide"
    if re.search(r"\brank|top \d+|compared|comparison|vs\.?\b|versus", t):
        return "Ranking"
    if sub == "dataart":
        return "Infographic"
    return "Chart"


def time_ago(created_utc: float, now: float) -> str:
    h = int((now - created_utc) // 3600)
    if h < 1:
        return "just now"
    if h < 24:
        return f"{h}h ago"
    return f"{h // 24}d ago"


def fetch_top(sub: str) -> list[dict]:
    url = f"https://www.reddit.com/r/{sub}/top.json?t=day&limit=40"
    r = requests.get(url, headers=UA, timeout=20)
    r.raise_for_status()
    return r.json()["data"]["children"]


OWID_FEED = "https://ourworldindata.org/atom-data-insights.xml"
OWID_MAX_PER_DAY = 10
OWID_WINDOW_DAYS = 7  # cover weekends / publishing gaps


def fetch_owid(now: datetime) -> list[dict]:
    """Recent Our World in Data 'Data Insights' — daily charts with self-explanatory titles."""
    r = requests.get(OWID_FEED, headers=UA, timeout=20)
    r.raise_for_status()
    root = ET.fromstring(r.content)
    ns = {"a": "http://www.w3.org/2005/Atom"}
    cutoff = now - timedelta(days=OWID_WINDOW_DAYS)
    out = []
    for e in root.findall("a:entry", ns):
        title = (e.findtext("a:title", default="", namespaces=ns) or "").strip()
        link = (e.findtext("a:id", default="", namespaces=ns) or "").strip()
        pub = (e.findtext("a:published", default="", namespaces=ns) or "").strip()
        body = (e.findtext("a:summary", default="", namespaces=ns)
                or e.findtext("a:content", default="", namespaces=ns) or "")
        m = re.search(r'(?:src|href)="(https://[^"]*imagedelivery[^"]+)"', body)
        if not (title and link and m):
            continue
        try:
            published = datetime.fromisoformat(pub.replace("Z", "+00:00"))
        except ValueError:
            continue
        if published < cutoff:
            continue
        out.append({
            "id": "owid-" + hashlib.sha1(link.encode()).hexdigest()[:12],
            "title": title,
            "link": link,
            "image_url": m.group(1),
            "published": published,
        })
    return out


def download(url: str, dest: Path, min_bytes: int = 15_000) -> bool:
    try:
        r = requests.get(url, headers=UA, timeout=30)
        r.raise_for_status()
        if len(r.content) < min_bytes:
            return False
        dest.write_bytes(r.content)
        return True
    except Exception as e:
        print(f"[warn] download {url[:80]}: {e}")
        return False


def main() -> None:
    FEED_DIR.mkdir(parents=True, exist_ok=True)
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    day_dir = FEED_DIR / today
    day_dir.mkdir(exist_ok=True)

    seen_path = DATA_DIR / "seen.json"
    seen = set(json.loads(seen_path.read_text())) if seen_path.exists() else set()

    now_dt = datetime.now(timezone.utc)
    now = now_dt.timestamp()
    items: list[dict] = []

    for sub, (min_score, default_cat) in SOURCES.items():
        try:
            posts = fetch_top(sub)
        except Exception as e:
            print(f"[warn] r/{sub}: {e}")
            continue
        kept = 0
        for p in posts:
            d = p["data"]
            pid = d.get("id", "")
            url = d.get("url_overridden_by_dest", d.get("url", ""))
            if not pid or pid in seen:
                continue
            if d.get("over_18") or d.get("is_gallery") or d.get("is_video") or d.get("is_self"):
                continue
            if not re.search(r"\.(jpe?g|png)(\?.*)?$", url, re.I):
                continue
            if d.get("score", 0) < min_score:
                continue
            prev = (d.get("preview") or {}).get("images", [{}])[0].get("source", {})
            if prev.get("width", 0) < 500:
                continue

            title = re.sub(r"\[(OC|oc)\]", "", d.get("title", "")).strip(" -–—")
            ext = ".png" if ".png" in url.lower() else ".jpg"
            fname = f"{pid}{ext}"
            fpath = day_dir / fname
            if not download(url, fpath):
                continue

            items.append({
                "id": f"{today}-{pid}",
                "category": classify_category(title, default_cat),
                "type": classify_type(title, sub),
                "title": title,
                "dek": f"Top of today in r/{sub} — methodology and discussion in the source comments.",
                "image": f"feed/{today}/{fname}",
                "source": f"r/{sub}",
                "sourceUrl": "https://www.reddit.com" + d.get("permalink", ""),
                "time": time_ago(d.get("created_utc", now), now),
            })
            seen.add(pid)
            kept += 1
            time.sleep(0.4)
            if kept >= 18:
                break
        print(f"r/{sub}: kept {kept}")
        time.sleep(1.2)

    # --- Our World in Data: daily data-insight charts ---
    try:
        insights = fetch_owid(now_dt)
    except Exception as e:
        print(f"[warn] OWID: {e}")
        insights = []
    kept = 0
    for it in insights:
        if it["id"] in seen or kept >= OWID_MAX_PER_DAY:
            continue
        fname = f"{it['id']}.png"
        fpath = day_dir / fname
        if not download(it["image_url"], fpath):
            continue
        items.append({
            "id": f"{today}-{it['id']}",
            "category": classify_category(it["title"], "Society"),
            "type": classify_type(it["title"], "owid"),
            "title": it["title"],
            "dek": "Daily data insight from Our World in Data — full analysis at the source.",
            "image": f"feed/{today}/{fname}",
            "source": "Our World in Data",
            "sourceUrl": it["link"],
            "time": time_ago(it["published"].timestamp(), now),
        })
        seen.add(it["id"])
        kept += 1
        time.sleep(0.4)
    print(f"OWID: kept {kept}")

    # order by category importance for a morning-read flow
    cat_order = {c: i for i, c in enumerate(
        ["Politics", "Business", "Finance", "Economics", "Markets", "Banking",
         "Technology", "AI", "Climate", "Environment", "Healthcare", "Health",
         "Society", "Culture", "Education", "Science", "Sports"])}
    items.sort(key=lambda x: cat_order.get(x["category"], 99))

    (DATA_DIR / "feed.json").write_text(json.dumps({
        "updated": today,
        "count": len(items),
        "items": items,
    }, ensure_ascii=False, indent=1))
    seen_path.write_text(json.dumps(sorted(seen)))

    # prune old days
    days = sorted(p.name for p in FEED_DIR.iterdir() if p.is_dir())
    for old in days[:-KEEP_DAYS]:
        import shutil
        shutil.rmtree(FEED_DIR / old)
        print(f"pruned {old}")

    print(f"feed.json: {len(items)} items for {today}")


if __name__ == "__main__":
    main()
