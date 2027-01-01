#!/usr/bin/env python3
import json
import uuid
from pathlib import Path

# 1. Populate empty 02.12 Sequence and Series in public/data/course_taxonomy.json
tax_path = Path("public/data/course_taxonomy.json")
tax = json.loads(tax_path.read_text("utf-8"))

UNIT_TEMPLATES = [
    ("01_Introduction", "Introduction & Context", "Foundational context, real-world relevance, and syllabus mapping."),
    ("02_Learning_Objectives", "Learning Objectives", "Key concepts and procedural competencies to master."),
    ("03_Concepts_and_Theory", "Concepts & Core Theory", "Rigorous conceptual breakdown, principles, and theoretical frameworks."),
    ("04_Detailed_Notes", "Detailed Study Notes", "Comprehensive reference notes with analytical depth."),
    ("05_Important_Facts", "Important Facts & High-Yield Points", "Essential formulas, theorems, and high-frequency examination facts."),
    ("06_Formulas_and_Rules", "Formulas & Rules", "Standard formulas, shortcuts, rules of thumb, and mnemonics."),
    ("07_Examples", "Illustrative Examples", "Step-by-step worked examples demonstrating direct problem application."),
    ("08_Solved_Questions", "Solved Questions & Explanations", "Representative questions with detailed step-by-step explanations."),
    ("09_Practice_Questions", "Practice Questions (Easy · Medium · Hard)", "Graded exercises partitioned into foundational, moderate, and advanced tiers."),
    ("10_Previous_Year_Questions", "Previous Year Questions", "Curated questions from competitive and placement papers."),
    ("11_Revision_Notes", "Revision Notes & Mind-Maps", "Condensation of core concepts for rapid active recall."),
    ("12_Quick_Revision", "Quick Revision Bullets", "One-liner revision points and memory triggers before exams."),
    ("13_Mock_Test", "Diagnostic Mock Assessment", "Timed assessment to benchmark accuracy, pace, and conceptual retention."),
    ("14_References_and_Sources", "References & Standard Sources", "Primary sources and standard reference texts."),
]

NEW_SERIES_CHAPTERS = [
    ("02.12.01", "Arithmetic_Progression", "Arithmetic Progression (AP)", "Common difference, nth term, sum of n terms, and arithmetic mean."),
    ("02.12.02", "Geometric_Progression", "Geometric Progression (GP)", "Common ratio, nth term, finite and infinite sums, and geometric mean."),
    ("02.12.03", "Harmonic_and_Special_Series", "Harmonic & Special Series", "HP reciprocals, AM-GM-HM inequality, and telescoping sums."),
    ("02.12.04", "Logarithms_and_Exponents", "Logarithms & Exponential Identities", "Laws of logarithms, base change, and exponential equations."),
]

for branch in tax.get("branches", []):
    if branch.get("slug") == "02_Quantitative_Aptitude":
        for sub in branch.get("children", []):
            if sub.get("slug") == "12_Sequence_and_Series" and len(sub.get("children", [])) == 0:
                sub["children"] = []
                for idx, (serial, slug, title, desc) in enumerate(NEW_SERIES_CHAPTERS, start=1):
                    ch_path = f"02_Quantitative_Aptitude/12_Sequence_and_Series/{slug}"
                    ch_id = str(uuid.uuid5(uuid.NAMESPACE_DNS, ch_path))
                    units = []
                    for u_idx, (u_slug, u_title, u_desc) in enumerate(UNIT_TEMPLATES, start=1):
                        u_path = f"{ch_path}/{u_slug}"
                        units.append({
                            "id": str(uuid.uuid5(uuid.NAMESPACE_DNS, u_path)),
                            "parent_id": ch_id,
                            "course_branch": "02_Quantitative_Aptitude",
                            "serial_number": f"{serial}.{u_idx:02d}",
                            "slug": u_slug,
                            "title": u_title,
                            "node_type": "unit",
                            "depth": 4,
                            "path": u_path,
                            "description": u_desc,
                            "display_order": u_idx,
                            "is_topic": False,
                            "children_count": 0,
                        })
                    sub["children"].append({
                        "id": ch_id,
                        "parent_id": sub["id"],
                        "course_branch": "02_Quantitative_Aptitude",
                        "serial_number": serial,
                        "slug": slug,
                        "title": title,
                        "node_type": "chapter",
                        "depth": 3,
                        "path": ch_path,
                        "description": desc,
                        "display_order": idx,
                        "is_topic": True,
                        "children": units,
                    })
                sub["children_count"] = len(sub["children"])

tax_path.write_text(json.dumps(tax, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

# 2. Author 50 enriched Algebra & Sequence/Series questions
questions = [
    # === 15 EASY ===
    {
        "question_text": "Solve for x: 5x - 7 = 3x + 11.",
        "options": ["7", "8", "9", "10"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "5x - 3x = 11 + 7 => 2x = 18 => x = 9.",
        "solution": "Step 1: Subtract 3x from both sides: 2x - 7 = 11.\nStep 2: Add 7: 2x = 18 => x = 9.",
        "tags": ["Algebra", "Linear Equations", "Core Aptitude"],
    },
    {
        "question_text": "What is the 15th term of the arithmetic progression 4, 9, 14, 19, ...?",
        "options": ["69", "74", "79", "84"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "a = 4, d = 5. T_15 = 4 + (15 - 1) × 5 = 4 + 70 = 74.",
        "solution": "Step 1: Identify a = 4 and d = 5.\nStep 2: T_15 = 4 + 14 × 5 = 74.",
        "tags": ["Sequence and Series", "Arithmetic Progression", "Core Aptitude"],
    },
    {
        "question_text": "What is the sum of the roots of the quadratic equation 2x^2 - 14x + 15 = 0?",
        "options": ["5", "7", "7.5", "14"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Sum of roots = -b/a = -(-14)/2 = 7.",
        "solution": "Step 1: For ax^2 + bx + c = 0, sum = -b/a.\nStep 2: -(-14)/2 = 7.",
        "tags": ["Algebra", "Quadratic Equations", "Core Aptitude"],
    },
    {
        "question_text": "Find the 6th term of the geometric progression 3, 6, 12, 24, ...",
        "options": ["64", "96", "128", "192"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "a = 3, r = 2. T_6 = 3 × 2^(6 - 1) = 3 × 32 = 96.",
        "solution": "Step 1: a = 3, r = 2.\nStep 2: T_6 = 3 × 2^5 = 3 × 32 = 96.",
        "tags": ["Sequence and Series", "Geometric Progression", "Core Aptitude"],
    },
    {
        "question_text": "What is the value of log_2(64) + log_3(27)?",
        "options": ["7", "8", "9", "10"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "log_2(2^6) = 6 and log_3(3^3) = 3. Sum = 6 + 3 = 9.",
        "solution": "Step 1: log_2(64) = 6.\nStep 2: log_3(27) = 3.\nStep 3: 6 + 3 = 9.",
        "tags": ["Algebra", "Logarithms", "Core Aptitude"],
    },
    {
        "question_text": "If x - y = 5 and xy = 14, what is the value of x^2 + y^2?",
        "options": ["39", "49", "53", "63"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "x^2 + y^2 = (x - y)^2 + 2xy = 25 + 28 = 53.",
        "solution": "Step 1: Use (x - y)^2 = x^2 + y^2 - 2xy.\nStep 2: x^2 + y^2 = 5^2 + 2(14) = 25 + 28 = 53.",
        "tags": ["Algebra", "Identities", "Core Aptitude"],
    },
    {
        "question_text": "Find the sum of the first 20 natural numbers: 1 + 2 + 3 + ... + 20.",
        "options": ["190", "200", "210", "220"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "S_n = n(n + 1)/2 = 20 × 21 / 2 = 210.",
        "solution": "Step 1: S_20 = (20 × 21) / 2 = 210.",
        "tags": ["Sequence and Series", "Arithmetic Progression", "Core Aptitude"],
    },
    {
        "question_text": "If 3x + 2y = 19 and 2x - y = 1, what is the value of x + y?",
        "options": ["6", "7", "8", "9"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "From second equation, y = 2x - 1. Substitute: 3x + 2(2x - 1) = 19 => 7x = 21 => x = 3, y = 5. Thus x + y = 8.",
        "solution": "Step 1: y = 2x - 1.\nStep 2: 3x + 4x - 2 = 19 => x = 3, y = 5.\nStep 3: x + y = 8.",
        "tags": ["Algebra", "Linear Equations", "Core Aptitude"],
    },
    {
        "question_text": "What is the geometric mean of 8 and 18?",
        "options": ["10", "12", "13", "14"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "GM = √(8 × 18) = √144 = 12.",
        "solution": "Step 1: GM = sqrt(a × b) = sqrt(8 × 18) = sqrt(144) = 12.",
        "tags": ["Sequence and Series", "Geometric Progression", "Core Aptitude"],
    },
    {
        "question_text": "Factorize: x^2 - 11x + 28.",
        "options": ["(x - 4)(x - 7)", "(x + 4)(x - 7)", "(x - 2)(x - 14)", "(x - 4)(x + 7)"],
        "correct_option_index": 0,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "(-4) + (-7) = -11 and (-4)(-7) = +28, so (x - 4)(x - 7).",
        "solution": "Step 1: Split -11x into -4x - 7x.\nStep 2: Factor as (x - 4)(x - 7).",
        "tags": ["Algebra", "Polynomials", "Core Aptitude"],
    },
    {
        "question_text": "What is the sum of the infinite geometric series 12 + 6 + 3 + 1.5 + ...?",
        "options": ["18", "20", "24", "30"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "a = 12, r = 1/2. S_∞ = a / (1 - r) = 12 / (1 - 0.5) = 24.",
        "solution": "Step 1: a = 12, r = 0.5 (< 1).\nStep 2: S_∞ = 12 / (1 - 0.5) = 24.",
        "tags": ["Sequence and Series", "Geometric Progression", "Infinite Series"],
    },
    {
        "question_text": "Solve the inequality: 4x - 5 < 2x + 7.",
        "options": ["x < 4", "x < 5", "x < 6", "x > 6"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "2x < 12 => x < 6.",
        "solution": "Step 1: Subtract 2x: 2x - 5 < 7.\nStep 2: Add 5: 2x < 12 => x < 6.",
        "tags": ["Algebra", "Inequalities", "Core Aptitude"],
    },
    {
        "question_text": "If log_10(x) = 3, what is the value of x?",
        "options": ["30", "100", "300", "1,000"],
        "correct_option_index": 3,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "log_10(x) = 3 => x = 10^3 = 1,000.",
        "solution": "Step 1: Convert from log to exponential form: x = 10^3 = 1,000.",
        "tags": ["Algebra", "Logarithms", "Core Aptitude"],
    },
    {
        "question_text": "What is the 10th term of the AP whose first term is 7 and common difference is -2?",
        "options": ["-9", "-11", "-13", "-15"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "T_10 = 7 + 9(-2) = 7 - 18 = -11.",
        "solution": "Step 1: T_10 = a + 9d = 7 + 9(-2) = -11.",
        "tags": ["Sequence and Series", "Arithmetic Progression", "Core Aptitude"],
    },
    {
        "question_text": "If a + b = 9 and a^2 - b^2 = 27, what is the value of a - b?",
        "options": ["2", "3", "4", "6"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "a^2 - b^2 = (a + b)(a - b) => 27 = 9(a - b) => a - b = 3.",
        "solution": "Step 1: Divide (a^2 - b^2) by (a + b): 27 / 9 = 3.",
        "tags": ["Algebra", "Identities", "Core Aptitude"],
    },

    # === 20 MEDIUM ===
    {
        "question_text": "For what value of k does the quadratic equation x^2 - 8x + k = 0 have equal real roots?",
        "options": ["12", "14", "16", "18"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Discriminant D = b^2 - 4ac = 0 => (-8)^2 - 4(1)(k) = 0 => 64 = 4k => k = 16.",
        "solution": "Step 1: Set b^2 - 4ac = 0.\nStep 2: 64 - 4k = 0 => k = 16.",
        "tags": ["Algebra", "Quadratic Equations", "Core Aptitude"],
    },
    {
        "question_text": "Find the sum of the first 15 terms of the AP: 3, 7, 11, 15, ...",
        "options": ["450", "465", "480", "495"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "S_15 = (15/2)[2(3) + 14(4)] = (15/2)(6 + 56) = 15 × 31 = 465.",
        "solution": "Step 1: a = 3, d = 4, n = 15.\nStep 2: S_15 = (15/2)(6 + 56) = 15 × 31 = 465.",
        "tags": ["Sequence and Series", "Arithmetic Progression", "Core Aptitude"],
    },
    {
        "question_text": "If α and β are the roots of x^2 - 5x + 6 = 0, what is the value of α^2 + β^2?",
        "options": ["11", "13", "15", "19"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "α + β = 5 and αβ = 6. α^2 + β^2 = (α + β)^2 - 2αβ = 25 - 12 = 13.",
        "solution": "Step 1: α + β = 5, αβ = 6.\nStep 2: α^2 + β^2 = 5^2 - 2(6) = 13.",
        "tags": ["Algebra", "Quadratic Equations", "Core Aptitude"],
    },
    {
        "question_text": "In a GP, the 3rd term is 24 and the 6th term is 192. What is the 1st term?",
        "options": ["3", "4", "6", "8"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "T_6 / T_3 = r^3 = 192 / 24 = 8 => r = 2. Then T_3 = a × 2^2 = 24 => a = 6.",
        "solution": "Step 1: r^3 = 192/24 = 8 => r = 2.\nStep 2: a × 4 = 24 => a = 6.",
        "tags": ["Sequence and Series", "Geometric Progression", "Core Aptitude"],
    },
    {
        "question_text": "Solve for x: log_2(x) + log_2(x - 2) = 3 (with x > 2).",
        "options": ["3", "4", "5", "6"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "log_2[x(x - 2)] = 3 => x(x - 2) = 8 => x^2 - 2x - 8 = 0 => (x - 4)(x + 2) = 0 => x = 4.",
        "solution": "Step 1: Combine logs: x(x - 2) = 2^3 = 8.\nStep 2: x^2 - 2x - 8 = 0 => x = 4 (since x > 2).",
        "tags": ["Algebra", "Logarithms", "Equations"],
    },
    {
        "question_text": "Find the sum of squares of the first 10 natural numbers: 1^2 + 2^2 + ... + 10^2.",
        "options": ["355", "375", "385", "405"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "S = n(n + 1)(2n + 1)/6 = (10 × 11 × 21)/6 = 385.",
        "solution": "Step 1: Use formula n(n+1)(2n+1)/6.\nStep 2: (10 × 11 × 21)/6 = 2310 / 6 = 385.",
        "tags": ["Sequence and Series", "Special Series", "Core Aptitude"],
    },
    {
        "question_text": "If a + b + c = 12 and ab + bc + ca = 47, what is the value of a^2 + b^2 + c^2?",
        "options": ["48", "50", "52", "54"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "a^2 + b^2 + c^2 = (a + b + c)^2 - 2(ab + bc + ca) = 144 - 94 = 50.",
        "solution": "Step 1: Square (a+b+c): 144 = (a^2 + b^2 + c^2) + 2(47).\nStep 2: 144 - 94 = 50.",
        "tags": ["Algebra", "Identities", "Core Aptitude"],
    },
    {
        "question_text": "The sum of three numbers in AP is 24 and their product is 440. What is the largest of the three numbers?",
        "options": ["10", "11", "12", "13"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Let terms be (a - d), a, (a + d). Sum = 3a = 24 => a = 8. Product = 8(64 - d^2) = 440 => 64 - d^2 = 55 => d = 3. Numbers: 5, 8, 11.",
        "solution": "Step 1: Middle term a = 24/3 = 8.\nStep 2: 8(64 - d^2) = 440 => d^2 = 9 => d = 3.\nStep 3: Largest = 8 + 3 = 11.",
        "tags": ["Sequence and Series", "Arithmetic Progression", "Core Aptitude"],
    },
    {
        "question_text": "What is the harmonic mean of 6 and 12?",
        "options": ["7.5", "8.0", "8.5", "9.0"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "HM = 2ab / (a + b) = (2 × 6 × 12) / (6 + 12) = 144 / 18 = 8.0.",
        "solution": "Step 1: HM = 2ab / (a + b).\nStep 2: 144 / 18 = 8.0.",
        "tags": ["Sequence and Series", "Harmonic Progression", "Core Aptitude"],
    },
    {
        "question_text": "For what value of k does the system 2x + 3y = 7 and 6x + ky = 21 have infinitely many solutions?",
        "options": ["6", "8", "9", "12"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "For infinite solutions: a1/a2 = b1/b2 = c1/c2 => 2/6 = 3/k = 7/21 => k = 9.",
        "solution": "Step 1: Equate ratios: 2/6 = 3/k.\nStep 2: k = 9.",
        "tags": ["Algebra", "Linear Equations", "Core Aptitude"],
    },
    {
        "question_text": "If x + 1/x = 4, what is the value of x^3 + 1/x^3?",
        "options": ["52", "56", "60", "64"],
        "correct_option_index": 0,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "x^3 + 1/x^3 = (x + 1/x)^3 - 3(x + 1/x) = 64 - 12 = 52.",
        "solution": "Step 1: Cube x + 1/x = 4: 4^3 - 3(4) = 64 - 12 = 52.",
        "tags": ["Algebra", "Identities", "Core Aptitude"],
    },
    {
        "question_text": "How many terms of the AP 21, 18, 15, ... must be taken so that their sum is 0?",
        "options": ["13", "14", "15", "16"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "S_n = (n/2)[42 + (n - 1)(-3)] = 0 => 45 - 3n = 0 => n = 15.",
        "solution": "Step 1: Set (n/2)[2(21) + (n-1)(-3)] = 0.\nStep 2: 42 - 3n + 3 = 0 => 3n = 45 => n = 15.",
        "tags": ["Sequence and Series", "Arithmetic Progression", "Core Aptitude"],
    },
    {
        "question_text": "What is the value of log_3(5) × log_25(27)?",
        "options": ["1/2", "2/3", "3/2", "3"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "(ln 5 / ln 3) × (3 ln 3 / 2 ln 5) = 3/2.",
        "solution": "Step 1: Apply base change: (log 5 / log 3) × (log 27 / log 25).\nStep 2: Simplify log 27 = 3 log 3 and log 25 = 2 log 5 => 3/2.",
        "tags": ["Algebra", "Logarithms", "Core Aptitude"],
    },
    {
        "question_text": "Solve the quadratic inequality: x^2 - 5x + 6 < 0.",
        "options": ["x < 2 or x > 3", "2 < x < 3", "-3 < x < -2", "x > 3"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "(x - 2)(x - 3) < 0 holds strictly between the roots: 2 < x < 3.",
        "solution": "Step 1: Factor: (x - 2)(x - 3) < 0.\nStep 2: Product is negative between roots: 2 < x < 3.",
        "tags": ["Algebra", "Inequalities", "Quadratic Equations"],
    },
    {
        "question_text": "If the 4th term of an HP is 1/12 and the 7th term is 1/21, what is the 10th term?",
        "options": ["1/27", "1/30", "1/33", "1/36"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Corresponding AP has T_4 = 12 and T_7 = 21 => 3d = 9 => d = 3. So AP T_10 = 21 + 3(3) = 30. HP T_10 = 1/30.",
        "solution": "Step 1: Invert HP terms to AP: a_4 = 12, a_7 = 21 => d = 3.\nStep 2: a_10 = 21 + 9 = 30.\nStep 3: HP 10th term = 1/30.",
        "tags": ["Sequence and Series", "Harmonic Progression", "Core Aptitude"],
    },
    {
        "question_text": "Find the sum of cubes of the first 6 natural numbers: 1^3 + 2^3 + ... + 6^3.",
        "options": ["361", "400", "441", "484"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Sum = [n(n + 1)/2]^2 = (6 × 7 / 2)^2 = 21^2 = 441.",
        "solution": "Step 1: Sum of first 6 integers = 21.\nStep 2: Square it: 21^2 = 441.",
        "tags": ["Sequence and Series", "Special Series", "Core Aptitude"],
    },
    {
        "question_text": "If |2x - 5| <= 7, how many integer values of x satisfy the inequality?",
        "options": ["6", "7", "8", "9"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "-7 <= 2x - 5 <= 7 => -2 <= 2x <= 12 => -1 <= x <= 6. Integers: -1, 0, 1, 2, 3, 4, 5, 6 (8 values).",
        "solution": "Step 1: -7 <= 2x - 5 <= 7.\nStep 2: -1 <= x <= 6.\nStep 3: Count = 6 - (-1) + 1 = 8.",
        "tags": ["Algebra", "Inequalities", "Absolute Value"],
    },
    {
        "question_text": "A ball dropped from 16 m rebounds to 3/4 of its previous height on every bounce. What total distance does it travel before coming to rest?",
        "options": ["64 m", "96 m", "112 m", "128 m"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Total = 16 + 2 × (12 / (1 - 3/4)) = 16 + 2 × 48 = 112 m.",
        "solution": "Step 1: Initial drop = 16 m.\nStep 2: Rebound + fall series = 2 × [12 / (1/4)] = 96 m.\nStep 3: Total = 16 + 96 = 112 m.",
        "tags": ["Sequence and Series", "Geometric Progression", "Infinite Series"],
    },
    {
        "question_text": "If f(x) = x^3 - 3x^2 + 4x - 7, what is the remainder when f(x) is divided by (x - 2)?",
        "options": ["-3", "-1", "1", "3"],
        "correct_option_index": 0,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "By Remainder Theorem, remainder = f(2) = 8 - 12 + 8 - 7 = -3.",
        "solution": "Step 1: Evaluate f(2) = 2^3 - 3(2^2) + 4(2) - 7.\nStep 2: 8 - 12 + 8 - 7 = -3.",
        "tags": ["Algebra", "Polynomials", "Remainder Theorem"],
    },
    {
        "question_text": "The arithmetic mean of two positive numbers is 10 and their geometric mean is 8. What are the two numbers?",
        "options": ["4 and 16", "5 and 15", "6 and 14", "2 and 18"],
        "correct_option_index": 0,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "a + b = 20 and ab = 64. Solving x^2 - 20x + 64 = 0 gives (x - 4)(x - 16) = 0 => 4 and 16.",
        "solution": "Step 1: a + b = 20, ab = 64.\nStep 2: Roots of t^2 - 20t + 64 = 0 are 4 and 16.",
        "tags": ["Sequence and Series", "AM-GM", "Quadratic Equations"],
    },

    # === 10 HARD ===
    {
        "question_text": "Find the sum of the telescoping series: 1/(1×2) + 1/(2×3) + 1/(3×4) + ... + 1/(49×50).",
        "options": ["48/50", "49/50", "50/51", "49/51"],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "1/[k(k+1)] = 1/k - 1/(k+1). Intermediate terms cancel, leaving 1 - 1/50 = 49/50.",
        "solution": "Step 1: Rewrite each term as 1/k - 1/(k+1).\nStep 2: Telescope: (1 - 1/2) + (1/2 - 1/3) + ... + (1/49 - 1/50) = 1 - 1/50 = 49/50.",
        "tags": ["Sequence and Series", "Telescoping Series", "Core Aptitude"],
    },
    {
        "question_text": "For positive real numbers x and y with x + y = 12, what is the maximum possible value of x^2 y?",
        "options": ["216", "256", "288", "324"],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "By AM-GM on (x/2, x/2, y): [(x/2 + x/2 + y)/3]^3 >= (x^2 y)/4 => 4^3 >= x^2 y / 4 => x^2 y <= 256 (achieved at x=8, y=4).",
        "solution": "Step 1: Split x into x/2 + x/2 so exponents match weights.\nStep 2: AM-GM: (12/3)^3 = 64 >= (x/2)(x/2)y => x^2 y <= 256.",
        "tags": ["Algebra", "AM-GM Inequality", "Optimization"],
    },
    {
        "question_text": "If the sum of the first n terms of a sequence is S_n = 3n^2 + 5n, what is the 10th term of the sequence?",
        "options": ["59", "62", "65", "68"],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "T_10 = S_10 - S_9 = [3(100) + 50] - [3(81) + 45] = 350 - 288 = 62.",
        "solution": "Step 1: S_10 = 3(100) + 50 = 350.\nStep 2: S_9 = 3(81) + 45 = 288.\nStep 3: T_10 = 350 - 288 = 62.",
        "tags": ["Sequence and Series", "Arithmetic Progression", "Core Aptitude"],
    },
    {
        "question_text": "Find the sum of the series 7 + 77 + 777 + ... to n terms when n = 4.",
        "options": ["8638", "8640", "8631", "8540"],
        "correct_option_index": 0,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "Direct sum for n=4: 7 + 77 + 777 + 7777 = 8638.",
        "solution": "Step 1: 7 + 77 = 84.\nStep 2: 84 + 777 = 861.\nStep 3: 861 + 7,777 = 8,638.",
        "tags": ["Sequence and Series", "Geometric Progression", "Core Aptitude"],
    },
    {
        "question_text": "If log_10(2) ≈ 0.3010, how many digits are there in 2^50?",
        "options": ["15", "16", "17", "18"],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "Number of digits = floor(50 × log_10(2)) + 1 = floor(15.05) + 1 = 16 digits.",
        "solution": "Step 1: log_10(2^50) = 50 × 0.3010 = 15.05.\nStep 2: Digits = floor(15.05) + 1 = 16.",
        "tags": ["Algebra", "Logarithms", "Core Aptitude"],
    },
    {
        "question_text": "If x^2 - 3x + 1 = 0, what is the value of x^4 + 1/x^4?",
        "options": ["45", "47", "49", "51"],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "Divide by x: x + 1/x = 3. Then x^2 + 1/x^2 = 9 - 2 = 7, and x^4 + 1/x^4 = 49 - 2 = 47.",
        "solution": "Step 1: x + 1/x = 3.\nStep 2: x^2 + 1/x^2 = 3^2 - 2 = 7.\nStep 3: x^4 + 1/x^4 = 7^2 - 2 = 47.",
        "tags": ["Algebra", "Identities", "Core Aptitude"],
    },
    {
        "question_text": "Find the sum of the infinite arithmetico-geometric series: 1 + 2/3 + 3/9 + 4/27 + ... ∞.",
        "options": ["9/4", "3/2", "2", "5/2"],
        "correct_option_index": 0,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "S = a/(1-r) + dr/(1-r)^2 with a=1, d=1, r=1/3: 1/(2/3) + (1/3)/(4/9) = 3/2 + 3/4 = 9/4.",
        "solution": "Step 1: Let S = 1 + 2/3 + 3/9 + 4/27 + ...\nStep 2: S - S/3 = 1 + 1/3 + 1/9 + ... = 3/2.\nStep 3: (2/3)S = 3/2 => S = 9/4.",
        "tags": ["Sequence and Series", "AGP", "Infinite Series"],
    },
    {
        "question_text": "If the roots of x^2 - px + q = 0 differ by 1, which relation holds?",
        "options": ["p^2 = 4q + 1", "p^2 = 4q - 1", "q^2 = 4p + 1", "p^2 + 4q = 1"],
        "correct_option_index": 0,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "(α - β)^2 = (α + β)^2 - 4αβ => 1 = p^2 - 4q => p^2 = 4q + 1.",
        "solution": "Step 1: α + β = p, αβ = q, |α - β| = 1.\nStep 2: 1^2 = p^2 - 4q => p^2 = 4q + 1.",
        "tags": ["Algebra", "Quadratic Equations", "Core Aptitude"],
    },
    {
        "question_text": "If 2^x = 3^y = 6^(-z), what is the value of 1/x + 1/y + 1/z?",
        "options": ["-1", "0", "1", "2"],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "Set 2^x = 3^y = 6^(-z) = k. Then 2 = k^(1/x), 3 = k^(1/y), 6 = k^(-1/z). Since 2 × 3 = 6, 1/x + 1/y = -1/z => 1/x + 1/y + 1/z = 0.",
        "solution": "Step 1: Let common value = k.\nStep 2: k^(1/x + 1/y) = 2 × 3 = 6 = k^(-1/z).\nStep 3: Equate exponents: 1/x + 1/y + 1/z = 0.",
        "tags": ["Algebra", "Exponents", "Core Aptitude"],
    },
    {
        "question_text": "What is the minimum value of 4x + 9/x for x > 0?",
        "options": ["10", "12", "13", "18"],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "By AM-GM: (4x + 9/x)/2 >= √(4x × 9/x) = √36 = 6 => 4x + 9/x >= 12.",
        "solution": "Step 1: Apply AM >= GM to 4x and 9/x.\nStep 2: 4x + 9/x >= 2 × sqrt(36) = 12.",
        "tags": ["Algebra", "AM-GM Inequality", "Optimization"],
    },

    # === 5 PYQ-TAGGED ===
    {
        "question_text": "If the sum of the first n terms of an AP is equal to the sum of the first m terms (m != n), what is the sum of the first (m + n) terms?",
        "options": ["0", "1", "m + n", "mn"],
        "correct_option_index": 0,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "is_pyq": True,
        "explanation": "S_m = S_n leads to 2a + (m + n - 1)d = 0, which makes S_{m+n} = [(m+n)/2][2a + (m+n-1)d] = 0.",
        "solution": "Step 1: Equate S_m = S_n and factor out (m - n) != 0.\nStep 2: Obtain 2a + (m + n - 1)d = 0.\nStep 3: Therefore S_{m+n} = 0.",
        "tags": ["PYQ", "Sequence and Series", "Arithmetic Progression"],
    },
    {
        "question_text": "What is the value of log_2(log_3(81))?",
        "options": ["1", "2", "3", "4"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "is_pyq": True,
        "explanation": "log_3(81) = 4, and log_2(4) = 2.",
        "solution": "Step 1: Inner log: log_3(3^4) = 4.\nStep 2: Outer log: log_2(4) = 2.",
        "tags": ["PYQ", "Algebra", "Logarithms"],
    },
    {
        "question_text": "If x + y = 7 and xy = 10, what is the value of x^3 + y^3?",
        "options": ["123", "133", "143", "153"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "is_pyq": True,
        "explanation": "x^3 + y^3 = (x + y)^3 - 3xy(x + y) = 343 - 3(10)(7) = 343 - 210 = 133.",
        "solution": "Step 1: 7^3 - 3(10)(7) = 343 - 210 = 133.",
        "tags": ["PYQ", "Algebra", "Identities"],
    },
    {
        "question_text": "Which term of the AP 5, 11, 17, 23, ... is 125?",
        "options": ["20th", "21st", "22nd", "23rd"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "is_pyq": True,
        "explanation": "5 + (n - 1)6 = 125 => 6(n - 1) = 120 => n - 1 = 20 => n = 21.",
        "solution": "Step 1: a = 5, d = 6.\nStep 2: (125 - 5)/6 + 1 = 21st term.",
        "tags": ["PYQ", "Sequence and Series", "Arithmetic Progression"],
    },
    {
        "question_text": "For what value of x is (x - 1), (x + 2), and (3x + 1) in arithmetic progression?",
        "options": ["1", "2", "3", "4"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "is_pyq": True,
        "explanation": "2(x + 2) = (x - 1) + (3x + 1) => 2x + 4 = 4x => 2x = 4 => x = 2.",
        "solution": "Step 1: Use AP middle term property: 2b = a + c.\nStep 2: 2(x + 2) = 4x => x = 2.",
        "tags": ["PYQ", "Sequence and Series", "Arithmetic Progression"],
    },
]

assert len(questions) == 50, f"Expected 50 questions, got {len(questions)}"

spec = {
    "phase": "Phase 4",
    "subject": {
        "id": "a0000000-0000-0000-0000-000000000001",
        "name": "Quantitative Aptitude",
        "slug": "quantitative-aptitude"
    },
    "topic": {
        "name": "Algebra, Sequence & Series",
        "description": "Linear/quadratic equations, polynomials, logarithms, inequalities, and AP/GP/HP series."
    },
    "questions": questions,
    "lms": {
        "lesson": {
            "id": "lesson-quant-algebra-series",
            "course_node_id": "2a9dee3d-dc3e-5a62-be93-08126a44489f",
            "title": "Algebra, Logarithms & Sequence-Series Mastery",
            "slug": "algebra-sequence-series-mastery",
            "summary": "Quadratic root invariants, AM-GM optimization, telescoping sums, and AP/GP/HP progressions.",
            "duration_minutes": 40,
            "is_published": True,
            "sections": [
                {
                    "id": "sec-alg-1",
                    "title": "Quadratic & Identity Invariants",
                    "content": "Symmetric expressions in roots α, β (like α^2 + β^2 or α^3 + β^3) always reduce to polynomials in (α + β) = -b/a and αβ = c/a without ever solving for individual roots."
                },
                {
                    "id": "sec-alg-2",
                    "title": "Progressions & Telescoping Sums",
                    "content": "Arithmetic progressions grow linearly (T_n = a + (n-1)d), Geometric progressions grow exponentially (T_n = ar^(n-1)), and Harmonic progressions invert directly to APs."
                }
            ],
            "methods": [
                {
                    "id": "meth-alg-1",
                    "name": "Symmetric Root Substitution",
                    "description": "Express α^2 + β^2 = (α + β)^2 - 2αβ directly from coefficients."
                },
                {
                    "id": "meth-alg-2",
                    "name": "AM >= GM Optimization",
                    "description": "Minimize sums of reciprocals (ax + b/x) or maximize products under fixed sum using AM >= GM."
                }
            ],
            "tricks": [
                {
                    "id": "trick-alg-1",
                    "title": "S_m = S_n Zero-Sum Shortcut",
                    "content": "In any AP, if S_m = S_n (m != n), then S_{m+n} = 0 immediately."
                },
                {
                    "id": "trick-alg-2",
                    "title": "Telescoping Partial Fractions",
                    "content": "Split 1/[k(k+1)] into 1/k - 1/(k+1) so only the first and last terms survive."
                }
            ],
            "examples": [
                {
                    "id": "ex-alg-1",
                    "problem": "Find minimum of 4x + 9/x for x > 0.",
                    "solution": "AM >= GM gives (4x + 9/x)/2 >= sqrt(36) = 6, so minimum is 12."
                }
            ]
        },
        "flashcardDeck": {
            "id": "deck-algebra-series",
            "course_node_id": "2a9dee3d-dc3e-5a62-be93-08126a44489f",
            "lesson_id": "lesson-quant-algebra-series",
            "title": "Algebra & Series Formulas",
            "description": "Quadratic roots, logarithms, AP/GP/HP, and special summation formulas.",
            "category": "Quantitative Aptitude",
            "card_count": 5,
            "display_order": 6,
            "is_published": True,
            "cards": [
                {
                    "id": "card-alg-1",
                    "deck_id": "deck-algebra-series",
                    "front_text": "What is the sum of an infinite GP with |r| < 1?",
                    "front_latex": "S_{\\infty}",
                    "back_text": "a / (1 - r)",
                    "back_latex": "\\frac{a}{1 - r}",
                    "hint": "r^n -> 0 as n -> infinity when |r| < 1.",
                    "trick": "First term divided by (1 minus common ratio).",
                    "display_order": 1
                },
                {
                    "id": "card-alg-2",
                    "deck_id": "deck-algebra-series",
                    "front_text": "How are AM, GM, and HM related for two positive numbers?",
                    "front_latex": "AM, GM, HM",
                    "back_text": "GM^2 = AM × HM, and AM >= GM >= HM.",
                    "back_latex": "GM^2 = AM \\cdot HM",
                    "hint": "Equality holds iff both numbers are equal.",
                    "trick": "GM is the geometric mean of AM and HM.",
                    "display_order": 2
                },
                {
                    "id": "card-alg-3",
                    "deck_id": "deck-algebra-series",
                    "front_text": "Sum of squares of the first n natural numbers?",
                    "front_latex": "\\sum_{k=1}^n k^2",
                    "back_text": "n(n + 1)(2n + 1) / 6",
                    "back_latex": "\\frac{n(n+1)(2n+1)}{6}",
                    "hint": "Product of n, n+1, and their sum (2n+1) over 6.",
                    "trick": "For n = 10, (10 × 11 × 21)/6 = 385.",
                    "display_order": 3
                },
                {
                    "id": "card-alg-4",
                    "deck_id": "deck-algebra-series",
                    "front_text": "How do you find the number of digits in N = a^k?",
                    "front_latex": "\\text{digits}(N)",
                    "back_text": "floor(k × log_10(a)) + 1",
                    "back_latex": "\\lfloor k \\log_{10}(a) \\rfloor + 1",
                    "hint": "Take base-10 logarithm and add 1 to the integer part.",
                    "trick": "log_10(2) ≈ 0.3010, log_10(3) ≈ 0.4771.",
                    "display_order": 4
                },
                {
                    "id": "card-alg-5",
                    "deck_id": "deck-algebra-series",
                    "front_text": "If x + 1/x = k, what is x^3 + 1/x^3?",
                    "front_latex": "x^3 + \\frac{1}{x^3}",
                    "back_text": "k^3 - 3k",
                    "back_latex": "k^3 - 3k",
                    "hint": "Expand (x + 1/x)^3 = x^3 + 1/x^3 + 3(x + 1/x).",
                    "trick": "Cube k and subtract 3k.",
                    "display_order": 5
                }
            ]
        },
        "memoryMap": {
            "id": "mmap-algebra-series",
            "course_node_id": "2a9dee3d-dc3e-5a62-be93-08126a44489f",
            "lesson_id": "lesson-quant-algebra-series",
            "title": "Algebra & Progressions Map",
            "description": "Unifying equations, logarithms, and sequences.",
            "graph_data": {
                "nodes": [
                    {"id": "alg-root", "label": "Algebra & Series", "x": 400, "y": 60},
                    {"id": "alg-eq", "label": "Quadratics & Identities", "x": 160, "y": 180},
                    {"id": "alg-log", "label": "Logarithms & Inequalities", "x": 400, "y": 180},
                    {"id": "alg-seq", "label": "AP / GP / HP & Sums", "x": 640, "y": 180}
                ],
                "edges": [
                    {"from": "alg-root", "to": "alg-eq", "label": "Vieta Roots"},
                    {"from": "alg-root", "to": "alg-log", "label": "AM >= GM"},
                    {"from": "alg-root", "to": "alg-seq", "label": "Recurrence"}
                ]
            },
            "display_order": 4,
            "is_published": True
        },
        "scenario": {
            "id": "scen-algebra-series-1",
            "course_node_id": "2a9dee3d-dc3e-5a62-be93-08126a44489f",
            "lesson_id": "lesson-quant-algebra-series",
            "title": "Exponential Retry Backoff & Cost Optimization",
            "domain": "Software Systems & Throughput Engineering",
            "narrative": "A distributed systems engineer models exponential backoff retries as a Geometric Progression and uses AM-GM inequality to minimize total memory + compute cost under a fixed budget.",
            "concept_applied": "Geometric Series Bounds & AM-GM Optimization",
            "worked_solution": "Step 1: Total retry delay = a(r^n - 1)/(r - 1).\nStep 2: Balance quadratic cost terms via AM = GM equality.",
            "key_insight": "Balanced resource allocation achieves the AM-GM minimum.",
            "display_order": 4,
            "is_published": True
        }
    },
    "conceptSlides": {
        "topic": {
            "id": "00000000-0000-0000-0000-000000000005",
            "slug": "algebra-series",
            "title": "Algebra & Series",
            "exam_category": "Quantitative Aptitude",
            "description": "Equations, logarithms, AM-GM inequality, and AP/GP/HP series.",
            "is_published": True,
            "created_at": "2027-01-01T00:00:00.000Z"
        },
        "slides": [
            {
                "id": "00000000-0000-0000-0000-000000000501",
                "topic_id": "00000000-0000-0000-0000-000000000005",
                "position": 1,
                "theme": "light",
                "notes": "Title slide",
                "visual_type": "title",
                "content": {
                    "eyebrow": "Quantitative Aptitude",
                    "title": "Algebra & Series",
                    "subtitle": "Root symmetries, logarithms, and progression laws."
                }
            },
            {
                "id": "00000000-0000-0000-0000-000000000502",
                "topic_id": "00000000-0000-0000-0000-000000000005",
                "position": 2,
                "theme": "light",
                "notes": "Takeaway",
                "visual_type": "takeaway",
                "content": {
                    "heading": "Core Algebra & Series Rules",
                    "points": [
                        "Use Vieta's formulas (-b/a, c/a) instead of solving roots explicitly.",
                        "Invert HP terms to AP before computing nth terms.",
                        "Apply AM >= GM for instant min/max optimization."
                    ]
                }
            }
        ]
    }
}

out_path = Path("scripts/phase_specs/phase-4-algebra-series.json")
out_path.write_text(json.dumps(spec, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
print(f"Populated 02.12 Sequence and Series in taxonomy and wrote {out_path} with {len(questions)} questions.")
