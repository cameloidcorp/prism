#!/usr/bin/env python3
"""Prism daily collector — gathers informative visuals (charts, maps, guides,
infographics) from curated communities and maintains docs/data/feed.json.

Design rules:
- image posts only (no galleries, videos, or text) -> no people pics by construction
- community upvotes above a per-source threshold act as the quality filter
- keyword classification maps each visual to a category and a visual type
- NOTHING IS EVER PRUNED: the feed archive grows cumulatively; deletion is
  exclusively the app owner's action (handled in the app, not here)
- images are hotlinked from their source CDNs (i.redd.it, OWID imagedelivery)
  so the repo stays small; the archive of metadata is permanent
"""
import hashlib
import json
import os
import re
import time
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from pathlib import Path

import requests

UA = {"User-Agent": "PrismDailyBot/2.0 (personal news-visual aggregator; contact: repo owner)"}

DOCS = Path(__file__).resolve().parent.parent / "docs"
DATA_DIR = DOCS / "data"

# subreddit -> (min score, default category)
SOURCES = {
    "dataisbeautiful": (400, "Economics"),
    "MapPorn": (300, "Society"),
    "coolguides": (250, "Lifestyle"),
    "Infographics": (100, "Business"),
    "samplesize": (40, "Society"),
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
    ("Society", r"\b(population|demograph|city|cities|urban|language|migration|inequality|poverty|crime|happiness|country|countries|survey)\b"),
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

CAT_ORDER = {c: i for i, c in enumerate([
    "Politics", "Business", "Finance", "Economics", "Markets", "Banking",
    "Technology", "AI", "Climate", "Environment", "Healthcare", "Health",
    "Society", "Culture", "Education", "Science", "Sports",
])}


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


def reddit_token() -> str | None:
    """App-only OAuth token. Unauthenticated JSON is blocked from cloud IPs;
    OAuth is the sanctioned path and works from CI runners."""
    cid = os.environ.get("REDDIT_CLIENT_ID")
    sec = os.environ.get("REDDIT_CLIENT_SECRET")
    if not (cid and sec):
        return None
    r = requests.post(
        "https://www.reddit.com/api/v1/access_token",
        auth=(cid, sec),
        data={"grant_type": "client_credentials"},
        headers=UA,
        timeout=20,
    )
    r.raise_for_status()
    return r.json()["access_token"]


def fetch_top(sub: str, token: str | None) -> tuple[list[dict], bool]:
    """Returns (posts, has_preview_metadata).

    Chain: OAuth (best) -> PullPush mirror (no credentials needed, works from
    cloud IPs, but no preview dimensions and occasionally slow) -> public JSON
    (fine from residential IPs, blocked on most cloud IPs).
    """
    if token:
        url = f"https://oauth.reddit.com/r/{sub}/top?t=day&limit=40"
        headers = {**UA, "Authorization": f"bearer {token}"}
        r = requests.get(url, headers=headers, timeout=20)
        r.raise_for_status()
        return r.json()["data"]["children"], True
    # PullPush mirrors reddit without auth, but its crawl lags weeks behind
    # and ignores time filters — so we sort by creation and filter by age
    # ourselves. With its typical lag this yields nothing fresh; it only
    # produces results when the mirror is caught up. OAuth is the real path.
    cutoff = time.time() - 72 * 3600
    for timeout in (25, 50):
        try:
            r = requests.get(
                "https://api.pullpush.io/reddit/search/submission/",
                params={"subreddit": sub,
                        "sort_type": "created_utc", "sort": "desc", "size": 100},
                headers=UA, timeout=timeout)
            r.raise_for_status()
            fresh = [p for p in r.json().get("data", [])
                     if (p.get("created_utc") or 0) >= cutoff]
            fresh.sort(key=lambda p: -(p.get("score") or 0))
            return [{"data": p} for p in fresh], False
        except Exception:
            if timeout == 50:
                break
            time.sleep(3)
    url = f"https://www.reddit.com/r/{sub}/top.json?t=day&limit=40"
    r = requests.get(url, headers=UA, timeout=20)
    r.raise_for_status()
    return r.json()["data"]["children"], True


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


# --- FRED: rotating macro charts (guaranteed daily volume, no API key needed) ---
FRED_SERIES = [
    ("UNRATE", "US unemployment rate", "Economics"),
    ("CPIAUCSL", "US consumer price index, all items", "Economics"),
    ("CPILFESL", "US core CPI (excludes food and energy)", "Economics"),
    ("PCEPI", "US PCE price index — the Fed's preferred inflation gauge", "Economics"),
    ("FEDFUNDS", "Federal funds effective rate", "Banking"),
    ("T10Y2Y", "US 10-year minus 2-year Treasury spread (the yield curve)", "Markets"),
    ("DGS10", "US 10-year Treasury yield", "Markets"),
    ("T5YIE", "5-year breakeven inflation rate", "Markets"),
    ("SP500", "S&P 500 index", "Markets"),
    ("VIXCLS", "VIX — the market's fear gauge", "Markets"),
    ("BAMLH0A0HYM2", "US high-yield bond spread (credit stress)", "Markets"),
    ("DTWEXBGS", "Nominal broad US dollar index", "Markets"),
    ("DEXUSEU", "US dollar per euro exchange rate", "Markets"),
    ("MORTGAGE30US", "US 30-year fixed mortgage rate", "Real Estate"),
    ("MSPUS", "Median US home sale price", "Real Estate"),
    ("CSUSHPINSA", "Case-Shiller US national home price index", "Real Estate"),
    ("HOUST", "US housing starts", "Real Estate"),
    ("PAYEMS", "US total nonfarm payrolls", "Economics"),
    ("ICSA", "US initial unemployment claims", "Economics"),
    ("JTSJOL", "US job openings (JOLTS)", "Economics"),
    ("AHETPI", "Average hourly earnings, US private sector", "Economics"),
    ("EMRATIO", "US employment-population ratio", "Economics"),
    ("UMCSENT", "University of Michigan consumer sentiment", "Economics"),
    ("PSAVERT", "US personal saving rate", "Economics"),
    ("RSXFS", "US advance retail sales", "Business"),
    ("INDPRO", "US industrial production index", "Business"),
    ("DCOILWTICO", "WTI crude oil price", "Environment"),
    ("GASREGW", "US regular gasoline price", "Environment"),
    ("WALCL", "Federal Reserve total balance sheet", "Banking"),
    ("GFDEBTN", "US federal debt", "Economics"),
    ("TDSP", "US household debt service ratio", "Finance"),
    ("MEHOINUSA672N", "Real median US household income", "Society"),
]
FRED_PER_DAY = 4


def fred_picks(today_dt: datetime) -> list[tuple[str, str, str]]:
    doy = int(today_dt.strftime("%j"))
    start = (doy * FRED_PER_DAY) % len(FRED_SERIES)
    return [FRED_SERIES[(start + k) % len(FRED_SERIES)] for k in range(FRED_PER_DAY)]


def image_ok(url: str) -> bool:
    try:
        r = requests.get(url, headers=UA, timeout=20, stream=True)
        ok = r.status_code == 200 and "image" in (r.headers.get("Content-Type") or "")
        r.close()
        return ok
    except Exception:
        return False


def main() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")

    seen_path = DATA_DIR / "seen.json"
    seen = set(json.loads(seen_path.read_text())) if seen_path.exists() else set()

    feed_path = DATA_DIR / "feed.json"
    if feed_path.exists():
        archive = json.loads(feed_path.read_text()).get("items", [])
        # backfill the date field for items from the pre-archive format
        for it in archive:
            it.setdefault("date", it["id"][:10] if re.match(r"\d{4}-\d{2}-\d{2}", it["id"]) else today)
    else:
        archive = []

    now_dt = datetime.now(timezone.utc)
    now = now_dt.timestamp()
    new_items: list[dict] = []

    try:
        token = reddit_token()
    except Exception as e:
        print(f"[warn] reddit auth: {e}")
        token = None
    if not token:
        print("[info] no reddit credentials — using PullPush mirror (public JSON as last resort)")

    for sub, (min_score, default_cat) in SOURCES.items():
        try:
            posts, has_preview = fetch_top(sub, token)
        except Exception as e:
            print(f"[warn] r/{sub}: {e}")
            continue
        kept = 0
        for p in posts:
            d = p["data"]
            pid = d.get("id", "")
            url = d.get("url_overridden_by_dest") or d.get("url", "")
            if not pid or pid in seen:
                continue
            if d.get("over_18") or d.get("is_gallery") or d.get("is_video") or d.get("is_self"):
                continue
            if not re.search(r"\.(jpe?g|png|gif|webp)(\?.*)?$", url, re.I):
                continue
            if d.get("score", 0) < min_score:
                continue
            if has_preview:
                prev = (d.get("preview") or {}).get("images", [{}])[0].get("source", {})
                if prev.get("width", 0) < 500:
                    continue
            elif not image_ok(url):  # mirror results: verify the image directly
                continue

            title = re.sub(r"\[(OC|oc)\]", "", d.get("title", "")).strip(" -–—")
            new_items.append({
                "id": f"{today}-{pid}",
                "date": today,
                "category": classify_category(title, default_cat),
                "type": classify_type(title, sub),
                "title": title,
                "dek": f"Top of today in r/{sub} — methodology and discussion in the source comments.",
                "image": url,
                "source": f"r/{sub}",
                "sourceUrl": "https://www.reddit.com" + d.get("permalink", ""),
                "time": time_ago(d.get("created_utc", now), now),
            })
            seen.add(pid)
            kept += 1
            if kept >= 12:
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
        new_items.append({
            "id": f"{today}-{it['id']}",
            "date": today,
            "category": classify_category(it["title"], "Society"),
            "type": classify_type(it["title"], "owid"),
            "title": it["title"],
            "dek": "Daily data insight from Our World in Data — full analysis at the source.",
            "image": it["image_url"],
            "source": "Our World in Data",
            "sourceUrl": it["link"],
            "time": time_ago(it["published"].timestamp(), now),
        })
        seen.add(it["id"])
        kept += 1
    print(f"OWID: kept {kept}")

    # --- FRED: a rotating set of key indicator charts, guaranteed daily volume ---
    kept = 0
    for sid, title, cat in fred_picks(now_dt):
        seen_key = f"fred-{sid}-{today}"  # series may recur after the rotation cycles
        if seen_key in seen:
            continue
        img = f"https://fred.stlouisfed.org/graph/fredgraph.png?id={sid}"
        if not image_ok(img):
            print(f"[warn] FRED {sid} unreachable")
            continue
        new_items.append({
            "id": f"{today}-fred-{sid.lower()}",
            "date": today,
            "category": cat,
            "type": "Chart",
            "title": title,
            "dek": f"Latest reading from FRED (Federal Reserve Economic Data), series {sid} — interactive version at the source.",
            "image": img,
            "source": "FRED",
            "sourceUrl": f"https://fred.stlouisfed.org/series/{sid}",
            "time": "today",
        })
        seen.add(seen_key)
        kept += 1
    print(f"FRED: kept {kept}")

    # merge: new day first, then the existing archive; order within a day by category
    new_items.sort(key=lambda x: CAT_ORDER.get(x["category"], 99))
    items = new_items + [it for it in archive if it["id"] not in {n["id"] for n in new_items}]

    # never write an empty feed over a working one
    if not items:
        print("nothing collected and no archive — leaving existing feed.json untouched")
        return

    feed_path.write_text(json.dumps({
        "updated": today,
        "count": len(items),
        "items": items,
    }, ensure_ascii=False, indent=1))
    seen_path.write_text(json.dumps(sorted(seen)))

    print(f"feed.json: {len(new_items)} new, {len(items)} total in archive")


if __name__ == "__main__":
    main()
