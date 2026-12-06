#!/usr/bin/env python3
"""Lọc kết quả dò: chỉ giữ video liên quan đề (trùng từ khóa + có chữ về AI/công cụ). In đề yếu căn cứ."""
import json, os, re, sys, unicodedata
GOC = os.path.dirname(os.path.abspath(__file__))
d = json.load(open(os.path.join(GOC, "content-thang.json"), encoding="utf-8"))
def kd(s): return "".join(c for c in unicodedata.normalize("NFD", (s or "").lower()) if unicodedata.category(c) != "Mn").replace("đ", "d")
AI = re.compile(r"\b(claude|chatgpt|gpt|gemini|grok|n8n|agent|tu dong|code|prompt|veo|capcut|flow|mcp|elevenlabs|tts|whisper|midjourney|nano banana|api|bot|zalo|tiktok|youtube|automation|python|web|cursor|deepseek)\b")
BO = set(kd("của mình bạn cho và là có không được thế nào như sao khi một những với từ trong để thì bị ra đi gì nên hay làm cách bằng nhanh thật tốt nhất mới các người").split())
out = {}
for so, v in d.items():
    tu = {w for w in re.split(r"[^a-z0-9]+", kd(v["de"])) if len(w) >= 2 and w not in BO}
    giu = []
    for x in v["top"]:
        t = kd(x.get("tieu_de"))
        trung = sum(1 for w in tu if re.search(r"\b" + re.escape(w) + r"\b", t))
        coai = AI.search(t) or re.search(r"\bA\.?I\b", x.get("tieu_de") or "")
        if coai and trung >= 1 and x.get("view"): giu.append(dict(x, trung=trung))
    giu.sort(key=lambda x: (-x["trung"], -x["view"]))
    out[so] = {"de": v["de"], "nhom": v["nhom"], "top": giu[:3], "view_max": giu[0]["view"] if giu else 0}
json.dump(out, open(os.path.join(GOC, "can-cu-loc.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
yeu = [(int(k), v["view_max"], v["de"]) for k, v in out.items() if v["view_max"] < 20000]
print(f"{len(out)} đề đã dò, {len(yeu)} đề yếu (<20k view liên quan):")
for k, m, de in sorted(yeu): print(f"  {k:3d} {m:>8} {de}")
