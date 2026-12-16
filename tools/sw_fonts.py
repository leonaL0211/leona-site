"""计算当前内容实际用到的 Noto Sans SC 分片，写进 sw.js 的离线缓存清单。
用法：在 leona-site 目录运行  python3 tools/sw_fonts.py"""
import re, pathlib
site = pathlib.Path(__file__).resolve().parent.parent
text = "".join(p.read_text(encoding="utf-8") for p in [*site.glob("*.html"), *site.glob("js/*.js")])
chars = {ord(c) for c in text}
css = (site / "css/fonts.css").read_text()
need = []
for block in re.findall(r"@font-face\s*\{[^}]*\}", css):
    src = re.search(r"url\(\.\./fonts/(noto/[^)]+)\)", block)
    if not src: continue
    rng = re.search(r"unicode-range:\s*([^;]+);", block).group(1)
    for part in rng.split(","):
        a, _, b = part.strip()[2:].partition("-")
        lo, hi = int(a, 16), int(b or a, 16)
        if any(lo <= c <= hi for c in chars):
            need.append("fonts/" + src.group(1)); break
sw = (site / "sw.js").read_text()
sw = re.sub(r"/\*NOTO\*/.*?/\*END\*/", "/*NOTO*/" + ", ".join(f'"{n}"' for n in need) + "/*END*/", sw, flags=re.S)
(site / "sw.js").write_text(sw)
print(len(need), "Noto chunks cached")
