#!/usr/bin/env python3
"""
Converts the `Placement material/` directory (PDF, DOCX, TXT, HTML) into
structured JSON datasets for Aptixa:
  - public/data/placement_index.json   (lightweight company & resource index)
  - data/placement_materials.json      (structured study material sections)
  - data/placement_questions.json      (extracted & deduplicated MCQs)
"""

import hashlib
import json
import os
import re
import subprocess
import sys
import xml.etree.ElementTree as ET
import zipfile
from collections import defaultdict
from pathlib import Path

from bs4 import BeautifulSoup

ROOT_DIR = Path(__file__).resolve().parent.parent
SOURCE_DIR = ROOT_DIR / "Placement material"
DATA_DIR = ROOT_DIR / "data"
PUBLIC_DATA_DIR = ROOT_DIR / "public" / "data"

SUPPORTED_EXTS = {".pdf", ".docx", ".txt", ".html", ".htm"}

COMPANY_DISPLAY_MAP = {
    "accenture": "Accenture",
    "amcat": "AMCAT",
    "audi time": "Audi Time",
    "capgemini": "Capgemini",
    "c & dsa note": "C & DSA Notes",
    "cocubes": "CoCubes",
    "cognizant": "Cognizant",
    "dell": "Dell",
    "delloite": "Deloitte",
    "elitmus": "eLitmus",
    "epam": "EPAM",
    "hcl": "HCL",
    "hexaware": "Hexaware",
    "huawei tech": "Huawei Tech",
    "ibm": "IBM",
    "infosys": "Infosys",
    "ion idea": "Ion Idea",
    "lg soft": "LG Soft",
    "l_t": "L&T",
    "lumen data": "Lumen Data",
    "mindtree": "Mindtree",
    "mphasis": "Mphasis",
    "pseudocode papers": "Pseudocode Papers",
    "robert bosch": "Robert Bosch",
    "secureeyes": "SecureEyes",
    "sopra steria": "Sopra Steria",
    "tcs": "TCS",
    "tech mahindra": "Tech Mahindra",
    "tek system": "TEKsystems",
    "unisys": "Unisys",
    "wipro": "Wipro",
    "zenpact": "Genpact",
    "zenq": "ZenQ",
    "zoho": "Zoho",
}


def slugify(text: str) -> str:
    s = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return s or "general"


PROMO_PATTERNS = [
    r"Join\s+Telegram\s+(?:Channel|Group)(?:\s+for\s+more\s+updates)?\s*:\s*https?://t\.me/\S*",
    r"Join\s+Telegram\s+(?:Channel|Group)\b[^.\n]*",
    r"500\+\s*Free\s+Mock\s+Test\s+visit\s*:\s*(?:https?://|www\.)\S*",
    r"Free\s+Placement\s+Preparation\s+Online\s+Course\s+with\s+Free\s+Mock\s+Test\s+visit\s*:\s*(?:https?://|www\.)\S*",
    r"\bPro\s+Material\s+Series\b",
    r"https?://\S+",
    r"\bwww\.[A-Za-z0-9.-]+\.[A-Za-z]{2,}\S*",
    r"\b(?:FreshersNow\.com|PrepInsta\.com|MyPlacementPrep\.com|AllIndiaJobs\.in|MatterHere\.com|PlacementPapers\.net)\b",
]


def clean_text(text: str) -> str:
    # Remove zero-width chars, null bytes, replacement chars, and normalize whitespace
    text = text.replace("\u200b", "").replace("\ufeff", "").replace("\xa0", " ").replace("\x00", "").replace("\ufffd", " ")
    for pat in PROMO_PATTERNS:
        text = re.sub(pat, " ", text, flags=re.IGNORECASE)
    text = re.sub(r"\r\n?", "\n", text)
    # Collapse excessive blank lines
    text = re.sub(r"\n{4,}", "\n\n\n", text)
    return text.strip()


def clean_title(filename: str) -> str:
    stem = Path(filename).stem
    # If filename is a numeric Telegram ID like 5_6055159642542047333, label it cleanly
    if re.fullmatch(r"\d+_\d+", stem):
        return f"Placement Paper ({stem})"
    title = re.sub(r"[_]+", " ", stem)
    title = re.sub(r"\s+", " ", title).strip()
    return title


def infer_category(path_str: str, text_sample: str) -> str:
    combined = f"{path_str} {text_sample[:800]}".lower()
    if any(k in combined for k in ["pseudocode", "pseudo code", "pseudo-code"]):
        return "Coding & Pseudocode"
    if any(k in combined for k in ["coding", "automata", "c program", "c++", "python", "java", "dsa", "algorithm", "data structure"]):
        return "Coding & Pseudocode"
    if any(k in combined for k in ["interview", "hr ", "technical interview", "viva"]):
        return "Interview Questions"
    if any(k in combined for k in ["verbal", "english", "grammar", "comprehension", "vocabulary", "synonym"]):
        return "Verbal Ability"
    if any(k in combined for k in ["logical", "reasoning", "puzzle", "syllogism", "blood relation"]):
        return "Logical Reasoning"
    if any(k in combined for k in ["quant", "apti", "numerical", "math", "percentage", "probability"]):
        return "Aptitude"
    if any(k in combined for k in ["computer", "network", "dbms", "os ", "operating system", "sql", "oops"]):
        return "Technical & CS"
    return "Placement Paper"


def extract_pdf(file_path: Path) -> str:
    try:
        res = subprocess.run(
            ["pdftotext", "-layout", str(file_path), "-"],
            capture_output=True,
            text=True,
            timeout=10,
            errors="replace",
        )
        if res.returncode == 0:
            return clean_text(res.stdout)
    except Exception:
        pass
    return ""


def extract_docx(file_path: Path) -> str:
    try:
        with zipfile.ZipFile(file_path, "r") as z:
            if "word/document.xml" not in z.namelist():
                return ""
            xml_content = z.read("word/document.xml")
            tree = ET.fromstring(xml_content)
            paragraphs = []
            for p in tree.iter():
                if p.tag.endswith("}p"):
                    texts = [node.text for node in p.iter() if node.tag.endswith("}t") and node.text]
                    if texts:
                        paragraphs.append("".join(texts))
            return clean_text("\n".join(paragraphs))
    except Exception:
        return ""


def extract_txt(file_path: Path) -> str:
    for enc in ("utf-8", "latin-1"):
        try:
            return clean_text(file_path.read_text(encoding=enc, errors="replace"))
        except Exception:
            continue
    return ""


def extract_html(file_path: Path) -> str:
    try:
        raw = file_path.read_text(encoding="utf-8", errors="replace")
        soup = BeautifulSoup(raw, "html.parser")
        for tag in soup(["script", "style", "nav", "footer", "header"]):
            tag.decompose()
        return clean_text(soup.get_text(separator="\n"))
    except Exception:
        return ""


def extract_text(file_path: Path) -> str:
    ext = file_path.suffix.lower()
    if ext == ".pdf":
        return extract_pdf(file_path)
    if ext == ".docx":
        return extract_docx(file_path)
    if ext == ".txt":
        return extract_txt(file_path)
    if ext in (".html", ".htm"):
        return extract_html(file_path)
    return ""


def split_into_sections(text: str, max_chars: int = 45000, chunk_size: int = 3500) -> list[str]:
    trimmed = text[:max_chars]
    paragraphs = [p.strip() for p in re.split(r"\n{2,}", trimmed) if p.strip()]
    sections: list[str] = []
    current: list[str] = []
    current_len = 0

    for p in paragraphs:
        if current_len + len(p) > chunk_size and current:
            sections.append("\n\n".join(current))
            current = [p]
            current_len = len(p)
        else:
            current.append(p)
            current_len += len(p) + 2

    if current:
        sections.append("\n\n".join(current))

    return sections[:15]


Q_START_RE = re.compile(r"^(?:Q\.?\s*)?\d{1,3}[.)]\s+(.+)$")
OPT_A_RE = re.compile(r"^(?:\(?A\)?|[Aa])[.)]\s*(.+)$")
OPT_B_RE = re.compile(r"^(?:\(?B\)?|[Bb])[.)]\s*(.+)$")
OPT_C_RE = re.compile(r"^(?:\(?C\)?|[Cc])[.)]\s*(.+)$")
OPT_D_RE = re.compile(r"^(?:\(?D\)?|[Dd])[.)]\s*(.+)$")
ANS_RE = re.compile(r"^(?:Ans(?:wer)?|Correct\s*Answer)\s*[:\-–—]?\s*(?:Option\s*)?\(?([A-Da-d])\)?(?:\b|[.)]|\s|$)", re.IGNORECASE)
EXP_RE = re.compile(r"^(?:Explanation|Solution|Exp\.?)\s*[:\-–—]?\s*(.*)$", re.IGNORECASE)


def extract_mcqs(text: str, company: str, company_slug: str, category: str, source_file: str) -> list[dict]:
    """O(n) line-by-line MCQ parser (avoids regex backtracking on large documents)."""
    questions = []
    lines = [line.strip() for line in text.splitlines()]

    state = "IDLE"  # IDLE, Q, A, B, C, D, ANS, EXP
    q_lines: list[str] = []
    opts: dict[str, list[str]] = {"A": [], "B": [], "C": [], "D": []}
    ans_letter = ""
    exp_lines: list[str] = []

    def flush() -> None:
        nonlocal state, q_lines, opts, ans_letter, exp_lines
        if ans_letter and all(opts[k] for k in ("A", "B", "C", "D")):
            stem = re.sub(r"\s+", " ", " ".join(q_lines)).strip()
            options = [re.sub(r"\s+", " ", " ".join(opts[k])).strip() for k in ("A", "B", "C", "D")]
            if 12 <= len(stem) <= 900 and all(0 < len(o) <= 250 for o in options):
                correct_idx = {"A": 0, "B": 1, "C": 2, "D": 3}.get(ans_letter.upper(), 0)
                q_hash = hashlib.sha1(stem.lower().encode("utf-8")).hexdigest()[:12]
                explanation = re.sub(r"\s+", " ", " ".join(exp_lines)).strip()
                questions.append(
                    {
                        "id": f"pm-{company_slug}-{q_hash}",
                        "company": company,
                        "companySlug": company_slug,
                        "category": category,
                        "question": stem,
                        "options": options,
                        "correctOption": correct_idx,
                        "explanation": explanation[:800] if explanation else None,
                        "source": source_file,
                    }
                )
        state = "IDLE"
        q_lines = []
        opts = {"A": [], "B": [], "C": [], "D": []}
        ans_letter = ""
        exp_lines = []

    for line in lines:
        if not line:
            continue

        m_q = Q_START_RE.match(line)
        if m_q and state in ("IDLE", "ANS", "EXP"):
            if state in ("ANS", "EXP"):
                flush()
            state = "Q"
            q_lines = [m_q.group(1)]
            continue

        if state == "Q":
            m_a = OPT_A_RE.match(line)
            if m_a:
                state = "A"
                opts["A"] = [m_a.group(1)]
            elif m_q:
                q_lines = [m_q.group(1)]
            else:
                q_lines.append(line)
                if len(q_lines) > 12:
                    flush()
            continue

        if state == "A":
            m_b = OPT_B_RE.match(line)
            if m_b:
                state = "B"
                opts["B"] = [m_b.group(1)]
            else:
                opts["A"].append(line)
            continue

        if state == "B":
            m_c = OPT_C_RE.match(line)
            if m_c:
                state = "C"
                opts["C"] = [m_c.group(1)]
            else:
                opts["B"].append(line)
            continue

        if state == "C":
            m_d = OPT_D_RE.match(line)
            if m_d:
                state = "D"
                opts["D"] = [m_d.group(1)]
            else:
                opts["C"].append(line)
            continue

        if state == "D":
            m_ans = ANS_RE.match(line)
            if m_ans:
                state = "ANS"
                ans_letter = m_ans.group(1).upper()
            elif m_q:
                flush()
                state = "Q"
                q_lines = [m_q.group(1)]
            else:
                opts["D"].append(line)
            continue

        if state == "ANS":
            m_exp = EXP_RE.match(line)
            if m_exp:
                state = "EXP"
                if m_exp.group(1):
                    exp_lines.append(m_exp.group(1))
            elif m_q:
                flush()
                state = "Q"
                q_lines = [m_q.group(1)]
            continue

        if state == "EXP":
            if m_q:
                flush()
                state = "Q"
                q_lines = [m_q.group(1)]
            else:
                exp_lines.append(line)
                if len(exp_lines) > 10:
                    flush()

    if state in ("ANS", "EXP"):
        flush()

    return questions


def main() -> None:
    if not SOURCE_DIR.exists():
        print(f"Source directory not found: {SOURCE_DIR}", file=sys.stderr)
        sys.exit(1)

    DATA_DIR.mkdir(parents=True, exist_ok=True)
    PUBLIC_DATA_DIR.mkdir(parents=True, exist_ok=True)

    materials = []
    questions_by_hash: dict[str, dict] = {}
    company_stats: dict[str, dict] = defaultdict(
        lambda: {
            "slug": "",
            "name": "",
            "materialCount": 0,
            "questionCount": 0,
            "categories": set(),
        }
    )

    all_files = sorted(
        p for p in SOURCE_DIR.rglob("*") if p.is_file() and p.suffix.lower() in SUPPORTED_EXTS
    )
    print(f"Found {len(all_files)} supported files in {SOURCE_DIR.name}...")

    processed = 0
    skipped = 0

    for file_path in all_files:
        rel_path = file_path.relative_to(SOURCE_DIR)
        parts = rel_path.parts
        if len(parts) > 1:
            raw_company = parts[0]
            company_name = COMPANY_DISPLAY_MAP.get(raw_company.lower(), raw_company.title())
        else:
            company_name = "General Placement Prep"
        company_slug = slugify(company_name)

        text = extract_text(file_path)
        if len(text) < 80:
            skipped += 1
            continue

        processed += 1
        title = clean_title(file_path.name)
        if title.startswith("Placement Paper ("):
            title = f"{company_name} {title}"
        category = infer_category(str(rel_path), text)
        sections = split_into_sections(text)
        word_count = len(text.split())
        excerpt = re.sub(r"\s+", " ", text[:260]).strip()
        mat_id = f"{company_slug}-{hashlib.sha1(str(rel_path).encode('utf-8')).hexdigest()[:10]}"

        materials.append(
            {
                "id": mat_id,
                "company": company_name,
                "companySlug": company_slug,
                "title": title,
                "category": category,
                "fileType": file_path.suffix.lower().lstrip("."),
                "sourceFile": str(rel_path).replace("\\", "/"),
                "wordCount": word_count,
                "excerpt": excerpt,
                "sections": sections,
            }
        )

        c_stat = company_stats[company_slug]
        c_stat["slug"] = company_slug
        c_stat["name"] = company_name
        c_stat["materialCount"] += 1
        c_stat["categories"].add(category)

        extracted_qs = extract_mcqs(
            text, company_name, company_slug, category, str(rel_path).replace("\\", "/")
        )
        for q in extracted_qs:
            q_key = hashlib.sha1(q["question"].lower().encode("utf-8")).hexdigest()[:16]
            if q_key not in questions_by_hash:
                questions_by_hash[q_key] = q
                c_stat["questionCount"] += 1

    questions_list = list(questions_by_hash.values())

    companies_list = sorted(
        [
            {
                "slug": v["slug"],
                "name": v["name"],
                "materialCount": v["materialCount"],
                "questionCount": v["questionCount"],
                "categories": sorted(v["categories"]),
            }
            for v in company_stats.values()
        ],
        key=lambda x: (-x["materialCount"], x["name"]),
    )

    index_payload = {
        "generatedAt": __import__("datetime").datetime.utcnow().isoformat() + "Z",
        "totalMaterials": len(materials),
        "totalQuestions": len(questions_list),
        "companies": companies_list,
        "materials": [
            {
                "id": m["id"],
                "company": m["company"],
                "companySlug": m["companySlug"],
                "title": m["title"],
                "category": m["category"],
                "fileType": m["fileType"],
                "sourceFile": m["sourceFile"],
                "wordCount": m["wordCount"],
                "excerpt": m["excerpt"],
                "sectionCount": len(m["sections"]),
            }
            for m in materials
        ],
    }

    (PUBLIC_DATA_DIR / "placement_index.json").write_text(
        json.dumps(index_payload, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    (DATA_DIR / "placement_materials.json").write_text(
        json.dumps({"materials": materials}, ensure_ascii=False), encoding="utf-8"
    )
    (DATA_DIR / "placement_questions.json").write_text(
        json.dumps({"questions": questions_list}, ensure_ascii=False), encoding="utf-8"
    )

    print(
        f"Done! Processed {processed} files (skipped {skipped} empty/unreadable). "
        f"Companies: {len(companies_list)}, Materials: {len(materials)}, Extracted MCQs: {len(questions_list)}"
    )


if __name__ == "__main__":
    main()
