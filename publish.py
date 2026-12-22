"""시트의 Web 탭 + 하드드라이브 사진 -> data.js 와 images/web/ 생성. 이후 GitHub Desktop에서 Commit & Push."""
import csv, io, json, re, shutil, urllib.request
from datetime import date, datetime
from pathlib import Path
from PIL import Image, ImageOps
try:
    from pillow_heif import register_heif_opener
    register_heif_opener()
except ImportError:
    pass

ROOT = Path(__file__).resolve().parent
cfg = json.loads((ROOT / "config.json").read_text(encoding="utf-8"))
hdd = Path(cfg["photo_root"])
if not cfg["sheet_csv_url"]:
    raise SystemExit("config.json에 sheet_csv_url을 넣어주세요.")
if not hdd.is_dir():
    print("하드드라이브 없음: 사진은 기존 것을 쓰고 공연 정보만 갱신합니다.")

with urllib.request.urlopen(cfg["sheet_csv_url"], timeout=60) as res:
    reader = csv.DictReader(io.StringIO(res.read().decode("utf-8-sig")))
need = {"Genre", "Date", "Show", "Venue", "City", "Publish", "Mood", "Folder"}
if need - set(reader.fieldnames or []):
    raise SystemExit(f"Web 탭에 없는 열: {need - set(reader.fieldnames or [])}")

def photos(folder):
    if not folder:
        return []
    slug = re.sub(r"[^\w-]+", "-", folder).strip("-").lower()
    dest = ROOT / "images" / "web" / slug
    show_dir = hdd / folder
    subs = show_dir.iterdir() if show_dir.is_dir() else []
    src = next((d for d in subs if d.is_dir() and d.name.lower() == "website"), None)
    if src:
        files = sorted((f for f in src.iterdir() if not f.name.startswith(".")
                        and f.suffix.lower() in {".jpg", ".jpeg", ".png", ".heic"}),
                       key=lambda f: (f.stem.lower() != "cover", f.name.lower()))
        dest.mkdir(parents=True, exist_ok=True)
        keep = []
        for f in files:
            out = dest / (re.sub(r"[^\w-]+", "-", f.name).lower() + ".jpg")
            if not out.exists() or out.stat().st_mtime < f.stat().st_mtime:
                im = ImageOps.exif_transpose(Image.open(f)).convert("RGB")
                im.thumbnail((1600, 1600))
                im.save(out, "JPEG", quality=82, optimize=True)
            keep.append(out)
        for old in dest.glob("*.jpg"):
            if old not in keep:
                old.unlink()
    elif not dest.is_dir() and (ROOT / "images" / "shows" / folder).is_dir():
        keep = sorted((ROOT / "images" / "shows" / folder).glob("*.jpg"), key=lambda f: (f.stem != "cover", f.name))
    elif dest.is_dir():
        keep = sorted(dest.glob("*.jpg"), key=lambda f: (not f.name.startswith("cover"), f.name))
    else:
        print(f"  주의: website 폴더 없음 -> {folder}")
        keep = []
    return [f.relative_to(ROOT).as_posix() for f in keep]

shows, upcoming = [], []
for row in reader:
    r = {k: (v or "").strip() for k, v in row.items() if k}
    if not r["Show"] or r["Publish"].lower() == "n":
        continue
    day = datetime.strptime(r["Date"], "%m/%d/%Y").date()
    if day >= date.today():
        upcoming.append((day, {"date": day.isoformat(), "day": str(day.day), "mon": day.strftime("%b").upper(),
                               "venue": r["Venue"], "city": r["City"], "url": r.get("Tickets", "")}))
        continue
    mood = r["Mood"].lower()
    if mood not in ("chain", "bow", ""):
        raise SystemExit(f"Mood는 chain 또는 bow: {r['Show']}")
    media = [{"label": label, "url": r[col]} for col, label in
             (("YouTube Link", "YouTube"), ("SoundCloud Link", "SoundCloud"))
             if r.get(col, "").startswith("http")]
    shows.append((day, {"date": day.isoformat(), "highlight": r["Publish"].lower() == "y",
                        "genres": [g.strip() for g in r.get("Genre", "").split(",") if g.strip()],
                        "title": r["Show"], "venue": "" if r["Venue"] == "N/A" else r["Venue"], "city": r["City"], "mood": mood,
                        "photos": photos(r["Folder"]) if r["Publish"].lower() == "y" else [], "media": media}))

data = {"SOCIAL_LINKS": cfg["social"], "HERO_PHOTOS": cfg["hero"],
        "SHOWS": [s for _, s in sorted(shows, key=lambda x: x[0], reverse=True)],
        "UPCOMING": [u for _, u in sorted(upcoming, key=lambda x: x[0])]}
(ROOT / "data.js").write_text("".join(
    f"const {k} = {json.dumps(v, ensure_ascii=False, indent=2)};\n" for k, v in data.items()), encoding="utf-8")
print(f"완료: 공연 {len(shows)}개, 예정 {len(upcoming)}개. GitHub Desktop에서 Commit & Push 하세요.")
