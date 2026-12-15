#!/usr/bin/env python3
"""論文（arXiv）の図を取ってきて、発表フォルダの img/ に置き、img/figures.json に出どころを書く。

使い方（Python の標準ライブラリだけで動く。PDF の図・ページの切り出しには PyMuPDF が要る）：

  # 1. 図の一覧を見る（ソースの .tex から figure 環境を数える。番号は PDF と見比べる）
  python3 -I scripts/paper-figure.py 2306.14497 --list

  # 2. 図 N を取る（ソースの画像ファイルを優先。pdf の図は PyMuPDF で png にする）
  python3 -I scripts/paper-figure.py 2306.14497 --fig 2 --deck slides/<名前>

  # 3. ソースに使える画像がないとき：PDF のページから範囲を切り出す（範囲はページに対する割合 0〜1）
  python3 -I scripts/paper-figure.py 2306.14497 --page 3 --clip 0.08,0.10,0.92,0.45 --fig 2 --deck slides/<名前>

オプション：
  --deck DIR       発表フォルダ（img/ と img/figures.json を書く）。省くと一覧だけ
  --out NAME       保存するファイル名（既定 arxiv-<ID>-fig<N>.png）
  --sub K          1 つの図に画像が複数あるとき、K 番目（1 始まり）を使う
  --work DIR       ダウンロードの置き場（既定：一時フォルダの paper-figure/<ID>/。リポジトリの外）
  --zoom Z         PDF を画像にするときの倍率（既定 3）
  --quote          ライセンスが CC BY などでない論文を「引用」として使うことを認める（出典を明記し、
                   必要な分だけ、改変しないで使う）
PyMuPDF：この Python で import fitz できれば使う。なければ PDF の図は扱えない（png/jpg の図は取れる）。
  例：pymupdf の入った仮想環境の python で、同じように -I を付けて動かす。
ダウンロードした物は --work に置き、中のファイルは実行しない（tar は展開せず、要るファイルだけを読む）。
"""
import argparse
import datetime as dt
import gzip
import io
import json
import os
import re
import shutil
import sys
import tarfile
import tempfile
import urllib.request
import xml.etree.ElementTree as ET

UA = "slide-temp-paper-figure/1.0"
ATOM = {"a": "http://www.w3.org/2005/Atom"}
IMG_EXT = (".png", ".jpg", ".jpeg")
OK_LICENSES = ("creativecommons.org/licenses/by/", "creativecommons.org/licenses/by-sa/",
               "creativecommons.org/publicdomain/zero/")


def fetch(url, dest=None):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        data = r.read()
    if dest:
        with open(dest, "wb") as f:
            f.write(data)
    return data


def metadata(aid, work):
    cache = os.path.join(work, "meta.json")
    if os.path.exists(cache):
        with open(cache, encoding="utf-8") as f:
            return json.load(f)
    xml = fetch(f"https://export.arxiv.org/api/query?id_list={aid}")
    root = ET.fromstring(xml)
    e = root.find("a:entry", ATOM)
    if e is None or e.find("a:title", ATOM) is None:
        sys.exit(f"arXiv に {aid} が見つからない")
    title = " ".join(e.find("a:title", ATOM).text.split())
    authors = [a.find("a:name", ATOM).text for a in e.findall("a:author", ATOM)]
    year = e.find("a:published", ATOM).text[:4]
    abs_html = fetch(f"https://arxiv.org/abs/{aid}").decode("utf-8", "replace")
    m = re.search(r'href="(https?://[^"]*licenses?/[^"]*)"', abs_html)
    lic_url = m.group(1) if m else ""
    meta = {"arxiv": aid, "title": title, "authors": authors, "year": year,
            "url": f"https://arxiv.org/abs/{aid}", "license_url": lic_url, "license": license_name(lic_url)}
    with open(cache, "w", encoding="utf-8") as f:
        json.dump(meta, f, ensure_ascii=False, indent=2)
    return meta


def license_name(url):
    u = url.lower()
    if "publicdomain/zero" in u:
        return "CC0 1.0"
    m = re.search(r"licenses/([a-z-]+)/(\d\.\d)", u)
    if m and "creativecommons" in u:
        return f"CC {m.group(1).upper()} {m.group(2)}"
    if "nonexclusive-distrib" in u:
        return "arXiv.org perpetual, non-exclusive license（再配布の許可なし）"
    return url or "不明"


def license_ok(url):
    return any(k in url for k in OK_LICENSES)


class Source:
    """e-print（tar.gz か、.tex 1 つの gzip）を展開せずに読む。"""

    def __init__(self, path):
        self.files = {}
        raw = open(path, "rb").read()
        try:
            with tarfile.open(fileobj=io.BytesIO(raw), mode="r:*") as t:
                for m in t.getmembers():
                    if not m.isfile() or m.size > 50_000_000:
                        continue
                    name = os.path.normpath(m.name).lstrip("./")
                    if name.startswith("..") or os.path.isabs(name):
                        continue
                    self.files[name] = t.extractfile(m).read()
        except tarfile.ReadError:
            try:
                self.files["main.tex"] = gzip.decompress(raw)
            except OSError:
                self.files["main.pdf" if raw[:4] == b"%PDF" else "main.tex"] = raw

    def text(self, name):
        return self.files[name].decode("utf-8", "replace")

    def find(self, ref, base=""):
        """\\includegraphics{ref} や \\input{ref} のファイルを探す（拡張子なしにも対応）。"""
        ref = ref.strip()
        cands = [os.path.normpath(os.path.join(base, ref)), os.path.normpath(ref)]
        for c in list(cands):
            for ext in ("", ".tex", ".png", ".pdf", ".jpg", ".jpeg", ".eps"):
                if c + ext in self.files:
                    return c + ext
        return None


def strip_comments(tex):
    return re.sub(r"(?<!\\)%.*", "", tex)


def flatten(src):
    mains = [n for n in src.files if n.endswith(".tex") and "\\documentclass" in src.text(n)]
    if not mains:
        return ""
    seen = set()

    def expand(name, depth=0):
        if name in seen or depth > 10:
            return ""
        seen.add(name)
        tex = strip_comments(src.text(name))

        def rep(m):
            f = src.find(m.group(2), os.path.dirname(name))
            return expand(f, depth + 1) if f and f.endswith(".tex") else ""
        return re.sub(r"\\(input|include)\{([^}]+)\}", rep, tex)
    return expand(sorted(mains, key=lambda n: -len(src.text(n)))[0])


def figures(src):
    tex = flatten(src)
    out = []
    for m in re.finditer(r"\\begin\{figure\*?\}(.*?)\\end\{figure\*?\}", tex, re.S):
        body = m.group(1)
        files = re.findall(r"\\includegraphics(?:\[[^\]]*\])?\{([^}]+)\}", body)
        cap = re.search(r"\\caption(?:\[[^\]]*\])?\{(.*)", body, re.S)
        caption = " ".join(cap.group(1).split())[:160] if cap else ""
        out.append({"n": len(out) + 1, "files": [src.find(f) or f for f in files], "caption": caption})
    return out


def need_fitz():
    try:
        import pymupdf as fitz  # PyMuPDF（新しい名前）
        return fitz
    except ImportError:
        pass
    try:
        import fitz  # PyMuPDF（古い名前）
        return fitz
    except ImportError:
        sys.exit("PDF を画像にするには PyMuPDF が要る（import fitz できる Python で動かす）。新しくは入れない。")


def pdf_to_png(data, dest, zoom, page=0, clip=None):
    fitz = need_fitz()
    doc = fitz.open(stream=data, filetype="pdf")
    p = doc[page]
    rect = p.rect
    if clip:
        x0, y0, x1, y1 = clip
        rect = fitz.Rect(rect.x0 + rect.width * x0, rect.y0 + rect.height * y0,
                         rect.x0 + rect.width * x1, rect.y0 + rect.height * y1)
    pix = p.get_pixmap(matrix=fitz.Matrix(zoom, zoom), clip=rect, alpha=False)
    pix.save(dest)
    return pix.width, pix.height


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("arxiv")
    ap.add_argument("--list", action="store_true")
    ap.add_argument("--fig", type=int)
    ap.add_argument("--sub", type=int, default=1)
    ap.add_argument("--page", type=int)
    ap.add_argument("--clip")
    ap.add_argument("--deck")
    ap.add_argument("--out")
    ap.add_argument("--work")
    ap.add_argument("--zoom", type=float, default=3.0)
    ap.add_argument("--quote", action="store_true")
    a = ap.parse_args()

    aid = re.sub(r"^(https?://arxiv\.org/(abs|pdf)/)|v\d+$|\.pdf$", "", a.arxiv.strip())
    if not re.fullmatch(r"\d{4}\.\d{4,5}|[a-z\-]+(\.[A-Z]{2})?/\d{7}", aid):
        sys.exit(f"arXiv の ID の形ではない：{a.arxiv}")
    work = a.work or os.path.join(tempfile.gettempdir(), "paper-figure", aid.replace("/", "_"))
    os.makedirs(work, exist_ok=True)

    meta = metadata(aid, work)
    print(f"論文：{meta['title']}（{', '.join(meta['authors'][:3])}{' ほか' if len(meta['authors']) > 3 else ''}, {meta['year']}）")
    print(f"URL：{meta['url']}")
    print(f"ライセンス：{meta['license']}  {meta['license_url']}")

    eprint = os.path.join(work, "e-print")
    if not os.path.exists(eprint):
        fetch(f"https://arxiv.org/e-print/{aid}", eprint)
    src = Source(eprint)
    figs = figures(src)

    if a.list or (a.fig is None and a.page is None):
        print(f"\n図（ソースの figure 環境の順。PDF の番号と見比べる）：{len(figs)} 個")
        for f in figs:
            print(f"  Fig. {f['n']}: {', '.join(map(str, f['files'])) or '（画像なし。TikZ などで描いた図）'}")
            if f["caption"]:
                print(f"         {f['caption']}")
        return

    if not license_ok(meta["license_url"]):
        print("\n注意：この論文は CC BY・CC BY-SA・CC0 ではない。使うなら「引用」として：出典を明記し、必要な図だけ、改変しないで使う。")
        if not a.quote:
            sys.exit("引用として使うなら --quote を付けて、もう一度動かす。")
    if not a.deck:
        sys.exit("--deck <発表フォルダ> を付ける")

    img_dir = os.path.join(a.deck, "img")
    os.makedirs(img_dir, exist_ok=True)
    fig_no = a.fig
    name = a.out or f"arxiv-{aid.replace('/', '_')}-fig{fig_no or 'p' + str(a.page)}.png"
    dest = os.path.join(img_dir, name)
    how = ""

    if a.page is not None:
        pdf_path = os.path.join(work, "paper.pdf")
        if not os.path.exists(pdf_path):
            fetch(f"https://arxiv.org/pdf/{aid}", pdf_path)
        clip = tuple(float(x) for x in a.clip.split(",")) if a.clip else None
        w, h = pdf_to_png(open(pdf_path, "rb").read(), dest, a.zoom, a.page - 1, clip)
        how = f"PDF の {a.page} ページから切り出し" + (f"（範囲 {a.clip}）" if a.clip else "")
    else:
        if not 1 <= fig_no <= len(figs):
            sys.exit(f"Fig. {fig_no} はない（{len(figs)} 個）。--list で見る")
        files = [f for f in figs[fig_no - 1]["files"] if f in src.files]
        if len(files) < a.sub:
            sys.exit("この図には取り出せる画像ファイルがない（TikZ など）。--page と --clip で PDF から切り出す")
        f = files[a.sub - 1]
        ext = os.path.splitext(f)[1].lower()
        if ext in IMG_EXT:
            if not a.out:
                dest = os.path.splitext(dest)[0] + (".jpg" if ext in (".jpg", ".jpeg") else ".png")
            with open(dest, "wb") as out:
                out.write(src.files[f])
            w = h = None
        elif ext == ".pdf":
            w, h = pdf_to_png(src.files[f], dest, a.zoom)
        else:
            sys.exit(f"{f} は {ext}。eps などは扱わない。--page と --clip で PDF から切り出す")
        how = f"ソースの {f}"

    first = meta["authors"][0].split()[-1] if meta["authors"] else "?"
    who = first + (" et al." if len(meta["authors"]) > 1 else "")
    fig_label = f"Fig. {fig_no}" if fig_no else f"p. {a.page}"
    caption = f"図：{who}（{meta['year']}）\"{meta['title']}\", {fig_label} より（arXiv:{aid}, {meta['license']}）"
    rec = {
        "file": os.path.basename(dest), "arxiv": aid, "title": meta["title"], "authors": meta["authors"],
        "year": meta["year"], "url": meta["url"], "figure": fig_label, "license": meta["license"],
        "license_url": meta["license_url"], "use": "再配布" if license_ok(meta["license_url"]) else "引用",
        "how": how, "retrieved": dt.date.today().isoformat(), "caption": caption,
    }
    jpath = os.path.join(img_dir, "figures.json")
    data = []
    if os.path.exists(jpath):
        with open(jpath, encoding="utf-8") as fh:
            data = json.load(fh)
    data = [d for d in data if d.get("file") != rec["file"]] + [rec]
    with open(jpath, "w", encoding="utf-8") as fh:
        json.dump(data, fh, ensure_ascii=False, indent=2)
        fh.write("\n")
    print(f"\n保存した：{dest}（{how}）")
    print(f"記録した：{jpath}")
    print(f"キャプションの例：{caption}")
    print("中身を目で見て、図番号が PDF と合っているかを確かめる。")


if __name__ == "__main__":
    main()
