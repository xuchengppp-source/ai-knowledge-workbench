#!/usr/bin/env python3
"""P1 高提醒通道：对已入库/已蒸馏的 P1 文章主动推送结论，而不只是编号。

背景（徐总 2026-11-29）："这种文章你要去把它定义为高等级或者高提醒的，让我马上要去看或者整合。"
原有 notify-candidates.py 只推"未上屏"的候选，已上屏、已入库的 P1 反而没人提醒，
最该马上看的那一类成了提醒盲区。本脚本补这一档。

筛选：insight-feed.json 中 priority=P1，且已入库（archived / retainOnFeed / distilledTo）。
去重：data/notified-p1-digest.json 记录已推 displayId（只增不减）。
每次最多推 MAX_ITEMS 条，按 publishedAt 倒序。

用法：
    python3 scripts/notify-p1-digest.py --dry-run     # 只看不发
    python3 scripts/notify-p1-digest.py               # 真发


Note (2026-12-24): the executable entry point sends curated synthesis only;
the former article digest below is retained for rollback.
"""

import json
import os
import subprocess
import sys
from datetime import datetime, timedelta, timezone

STATE_DIR = "/Users/xucheng/Documents/Codex项目/AI 电视工作台/data"
FEED = os.path.join(STATE_DIR, "insight-feed.json")
SENT = os.path.join(STATE_DIR, "notified-p1-digest.json")
CHAT_ID = "oc_bd050da8e199f5bbe6a13eb301c6c1fb"
LARK = "/opt/homebrew/bin/lark-cli"
KB = "/Users/xucheng/Documents/c 徐的知识库"
MAX_ITEMS = 2
TZ = timezone(timedelta(hours=8))


def is_archived(x):
    return bool(x.get("archived") or x.get("retainOnFeed") or x.get("distilledTo"))


def load_sent():
    try:
        with open(SENT, encoding="utf-8") as f:
            return set(json.load(f).get("displayIds", []))
    except Exception:
        return set()


def save_sent(ids):
    tmp = SENT + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(
            {
                "note": "已推送过的 P1 高提醒编号，只增不减",
                "updatedAt": datetime.now(TZ).isoformat(timespec="seconds"),
                "displayIds": sorted(ids),
            },
            f,
            ensure_ascii=False,
            indent=1,
        )
    os.replace(tmp, SENT)


def build(items, now):
    lines = [f"【P1 高提醒 · 已入库 {len(items)} 篇】{now.strftime('%m-%d %H:%M')}", ""]
    for x in items:
        lines.append(f"{x['title']}")
        meta = "｜".join([p for p in [x.get("displayId", ""), (x.get("publishedAt") or "")[:10]] if p])
        if meta:
            lines.append(meta)
        lines.append("")
        tk = (x.get("takeaway") or "").strip()
        if tk:
            lines.append(f"结论：{tk}")
            lines.append("")
        wi = (x.get("whyItMatters") or "").strip()
        if wi:
            lines.append(f"为什么现在看：{wi}")
            lines.append("")
        dt = x.get("distilledTo")
        if dt:
            if isinstance(dt, (list, tuple)):
                for one in dt:
                    lines.append(f"已蒸馏：{one}")
            else:
                lines.append(f"已蒸馏：{dt}")
        if x.get("archivedTo"):
            lines.append(f"原始资料：{x['archivedTo']}")
        srcs = x.get("sources") or []
        if srcs and srcs[0].get("url"):
            lines.append(f"原文：{srcs[0]['url']}")
        lines.append("")
    lines.append("这类高提醒只在「P1 且已入库」时发，不进候选流、不重复推。")
    return "\n".join(lines)


def send(text):
    p = subprocess.run(
        [LARK, "im", "+messages-send", "--chat-id", CHAT_ID, "--text", text, "--as", "bot"],
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
    )
    out = p.stdout.decode("utf-8", "ignore")
    ok = p.returncode == 0 and "error" not in out.lower()
    print("[send]", "ok" if ok else "fail", out.strip()[:200])
    return ok


def main():
    dry = "--dry-run" in sys.argv
    with open(FEED, encoding="utf-8") as f:
        feed = json.load(f)
    items = [x for x in feed.get("items", []) if x.get("priority") == "P1" and is_archived(x)]
    items.sort(key=lambda x: (x.get("publishedAt") or "", x.get("displayId") or ""), reverse=True)

    sent = load_sent()
    pool = [x for x in items if x.get("displayId") not in sent]
    picked = pool[:MAX_ITEMS]

    if not picked:
        print(f"P1 已入库共 {len(items)} 条，均已推送过，跳过")
        return 0

    msg = build(picked, datetime.now(TZ))
    print(msg)
    if dry:
        print("\n[dry-run] 未发送、未写记录")
        return 0
    if not send(msg):
        return 1
    for x in picked:
        sent.add(x["displayId"])
    save_sent(sent)
    print("已记录", len(picked), "条 P1 高提醒")
    return 0


if __name__ == "__main__":
    import runpy
    from pathlib import Path

    synthesis = runpy.run_path(str(Path(__file__).resolve().parents[2] / "AI 电视工作台" / "scripts" / "send-synthesis.py"))
    sys.exit(synthesis["deliver"](send, dry="--dry-run" in sys.argv))
