"""Cross-platform repository, lab, and frontend verifier for Antigravity, OpenAI Codex, and Claude Code.

Runs on Windows, Linux, and macOS using only the Python 3.11+ standard library.
"""

from __future__ import annotations

import hashlib
import pathlib
import re
import subprocess
import sys
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parent.parent

EXPECTED_MASTER_BRIEF_SHA256 = "564AD76CD90047AB07F7D8B53927AFB5C0B4AA1F8CDC08F37FE8C322D9981B27"

REQUIRED_FILES = [
    "README.md",
    "PROJECT_HANDOFF.md",
    "AGENTS.md",
    "CLAUDE.md",
    "AGENT_INTEROPERABILITY.md",
    "CHANGELOG.md",
    ".gitignore",
    ".gitattributes",
    ".env.example",
    "00_project_management/master_project_brief.md",
    "00_project_management/project_roadmap.md",
    "00_project_management/curriculum.md",
    "00_project_management/workshop_schedule.md",
    "00_project_management/workshop_plan_and_gap_analysis.md",
    "00_project_management/decision_log.md",
    "00_project_management/dependencies.md",
    "00_project_management/risk_register.md",
    "00_project_management/deliverables_tracker.md",
    "01_academic_resources/quantitative_risk_management/source_analysis.md",
    "01_academic_resources/quantitative_risk_management/complete_lecture_analysis.md",
    "01_academic_resources/quantitative_risk_management/supporting_materials_analysis.md",
    "01_academic_resources/managerial_economics/source_analysis.md",
    "01_academic_resources/managerial_economics/complete_lecture_analysis.md",
    "01_academic_resources/managerial_economics/supporting_materials_analysis.md",
    "02_handoff/source_inventory.md",
    "02_handoff/transfer_checklist.md",
    "03_workshop/README.md",
    "03_workshop/module_01_ml_fundamentals.md",
    "03_workshop/module_02_agentic_ai_fundamentals.md",
    "04_labs/ml_fundamentals/linear_regression.py",
    "04_labs/agentic_ai/agent_workflow.py",
    "site/index.html",
    "site/day1.html",
    "site/day2.html",
    "site/labs.html",
    "site/gaps.html",
    "site/assets/styles.css",
    "site/assets/site.js",
    "site/assets/qr.js",
    "site/assets/simulators.js",
]

BLOCKED_TRACKED_PATTERNS = [
    re.compile(r"(^|/)\.env$", re.IGNORECASE),
    re.compile(r"(^|/)credentials/", re.IGNORECASE),
    re.compile(r"(^|/)secrets/", re.IGNORECASE),
    re.compile(r"\.pem$", re.IGNORECASE),
    re.compile(r"\.key$", re.IGNORECASE),
]


class HTMLInspector(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.ids: set[str] = set()
        self.links: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        amap = dict(attrs)
        if amap.get("id"):
            self.ids.add(amap["id"])
        for key in ("href", "src"):
            val = amap.get(key)
            if val:
                self.links.append(val)


def check_required_files(failures: list[str]) -> None:
    for rel in REQUIRED_FILES:
        if not (ROOT / rel).is_file():
            failures.append(f"Missing required file: {rel}")


def check_master_brief_hash(failures: list[str]) -> None:
    brief = ROOT / "00_project_management/master_project_brief.md"
    if not brief.is_file():
        return
    digest = hashlib.sha256(brief.read_bytes()).hexdigest().upper()
    if digest != EXPECTED_MASTER_BRIEF_SHA256:
        failures.append(
            f"Master brief SHA-256 mismatch: expected {EXPECTED_MASTER_BRIEF_SHA256}, found {digest}"
        )


def check_tracked_secrets(failures: list[str], warnings: list[str]) -> None:
    try:
        proc = subprocess.run(
            ["git", "-C", str(ROOT), "ls-files"],
            capture_output=True,
            text=True,
            check=True,
        )
        for line in proc.stdout.splitlines():
            tracked = line.strip()
            for pat in BLOCKED_TRACKED_PATTERNS:
                if pat.search(tracked):
                    failures.append(f"Blocked secret pattern tracked in git: {tracked}")
    except Exception as exc:
        warnings.append(f"Git tracked-file check skipped: {exc}")


def check_python_labs(failures: list[str]) -> None:
    for rel in (
        "04_labs/ml_fundamentals/linear_regression.py",
        "04_labs/agentic_ai/agent_workflow.py",
    ):
        path = ROOT / rel
        if not path.is_file():
            continue
        proc = subprocess.run([sys.executable, str(path)], capture_output=True, text=True)
        if proc.returncode != 0:
            failures.append(f"Lab failed ({rel}): {proc.stderr.strip()}")


def check_site_integrity(failures: list[str]) -> None:
    site = ROOT / "site"
    pages = ["index.html", "day1.html", "day2.html", "labs.html", "gaps.html"]
    page_ids: dict[str, set[str]] = {}
    page_links: dict[str, list[str]] = {}

    for name in pages:
        p = site / name
        if not p.is_file():
            return
        ins = HTMLInspector()
        ins.feed(p.read_text(encoding="utf-8"))
        page_ids[name] = ins.ids
        page_links[name] = ins.links

        for link in ins.links:
            if link.startswith(("http://", "https://", "mailto:", "#")):
                continue
            target_file = link.split("#", 1)[0]
            if target_file and not (site / target_file).is_file():
                failures.append(f"Broken link '{link}' in site/{name}")

    for name in pages:
        for link in page_links.get(name, []):
            if "#" in link and not link.startswith("http"):
                file_part, frag = link.split("#", 1)
                target_page = file_part if file_part else name
                if target_page in page_ids and frag not in page_ids[target_page]:
                    failures.append(f"Missing anchor #{frag} in site/{target_page} (from site/{name})")

    sim_path = site / "assets/simulators.js"
    if sim_path.is_file() and "labs.html" in page_ids:
        sim_ids = set(re.findall(r'getElementById\("([^"]+)"\)', sim_path.read_text(encoding="utf-8")))
        missing = sorted(sim_ids - page_ids["labs.html"])
        if missing:
            failures.append(f"Missing simulator DOM IDs in site/labs.html: {missing}")

    for day_page in ("day1.html", "day2.html"):
        raw = (site / day_page).read_text(encoding="utf-8")
        mins = [
            int(m)
            for m in re.findall(
                r'class="leader-title">[^<]+</span><span class="leader-dash"></span><span class="leader-right">(\d+)m</span>',
                raw,
            )
        ]
        if sum(mins) != 420:
            failures.append(f"site/{day_page} instructional minutes sum to {sum(mins)}, expected 420")


def main() -> int:
    failures: list[str] = []
    warnings: list[str] = []

    check_required_files(failures)
    check_master_brief_hash(failures)
    check_tracked_secrets(failures, warnings)
    check_python_labs(failures)
    check_site_integrity(failures)

    print(f"Repository root: {ROOT}")
    print(f"Required files verified: {len(REQUIRED_FILES)}")
    for w in warnings:
        print(f"WARNING: {w}")

    if failures:
        print("\nCROSS-AGENT VERIFICATION FAILED:")
        for f in failures:
            print(f" - {f}")
        return 1

    print("\nCROSS-AGENT VERIFICATION PASSED (Antigravity / Codex / Claude Code ready).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
