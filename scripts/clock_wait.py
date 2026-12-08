# -*- coding: utf-8 -*-
"""Sleep until the next posting slot in a typed slot plan, then say whether to fire.

2026-12-08: GitHub's `schedule:` delivered only 1-4 of the 96 */15 runs a day for
post-ss.yml (about 2%), so Speaking from soul got ~2 of its 5 daily posts. Runs started
with workflow_dispatch are not throttled that way, so .github/workflows/ss-clock.yml runs
this, then dispatches post-ss.yml on time and re-dispatches itself.

A GitHub job may run at most 6 hours. When the next slot is further away than MAX_WAIT,
this sleeps MAX_WAIT and reports fire=false, so the clock just re-arms and waits again.

Usage: python scripts/clock_wait.py scheduled_ss/slots.json [--dry]
Writes fire=true|false and slot=HH:MM to GITHUB_OUTPUT. Standard library only.
"""
import json
import os
import sys
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path

MAX_WAIT = 340 * 60      # stay well inside GitHub's 360-minute job limit
AFTER_SLOT = 60          # fire a minute after the slot opens so the gate sees it as owed


def next_slot(slots: list[str], now: datetime) -> datetime:
    """First slot strictly after the current minute (today or tomorrow), UTC."""
    minute_now = now.replace(second=0, microsecond=0)
    candidates = []
    for day in (0, 1):
        base = (now + timedelta(days=day)).replace(hour=0, minute=0, second=0, microsecond=0)
        for at in slots:
            hh, mm = at.split(":")
            t = base + timedelta(hours=int(hh), minutes=int(mm))
            if t > minute_now:
                candidates.append(t)
    return min(candidates)


def main() -> int:
    plan = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    slots = [s["at"] for s in plan["slots"]]
    now = datetime.now(timezone.utc)
    slot = next_slot(slots, now)
    wait = (slot - now).total_seconds() + AFTER_SLOT
    fire = wait <= MAX_WAIT
    sleep_for = wait if fire else MAX_WAIT
    print(f"now {now:%H:%M:%S} UTC, next slot {slot:%H:%M} UTC, "
          f"{'firing' if fire else 'too far - re-arming'} after {sleep_for / 60:.0f} min")
    if "--dry" not in sys.argv:
        time.sleep(max(0, sleep_for))
    out = os.environ.get("GITHUB_OUTPUT")
    if out:
        with open(out, "a", encoding="utf-8") as fh:
            fh.write(f"fire={'true' if fire else 'false'}\nslot={slot:%H:%M}\n")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
