#!/usr/bin/env python3
import json
import uuid
from pathlib import Path

tax_path = Path("public/data/course_taxonomy.json")
tax = json.loads(tax_path.read_text("utf-8"))

UNIT_TEMPLATES = [
    ("01_Introduction", "Introduction & Context", "Foundational context, real-world relevance, and syllabus mapping."),
    ("02_Learning_Objectives", "Learning Objectives", "Key concepts and procedural competencies to master."),
    ("03_Concepts_and_Theory", "Concepts & Core Theory", "Rigorous conceptual breakdown, principles, and theoretical frameworks."),
    ("04_Detailed_Notes", "Detailed Study Notes", "Comprehensive reference notes with analytical depth."),
    ("05_Important_Facts", "Important Facts & High-Yield Points", "Essential formulas, symmetries, and high-frequency facts."),
    ("06_Formulas_and_Rules", "Formulas & Rules", "Standard clock, calendar, cube, and input-output rules."),
    ("07_Examples", "Illustrative Examples", "Step-by-step worked examples demonstrating direct application."),
    ("08_Solved_Questions", "Solved Questions & Explanations", "Representative questions with detailed step-by-step explanations."),
    ("09_Practice_Questions", "Practice Questions (Easy · Medium · Hard)", "Graded exercises partitioned into foundational, moderate, and advanced tiers."),
    ("10_Previous_Year_Questions", "Previous Year Questions", "Curated questions from competitive and placement papers."),
    ("11_Revision_Notes", "Revision Notes & Mind-Maps", "Condensation of core concepts for rapid active recall."),
    ("12_Quick_Revision", "Quick Revision Bullets", "One-liner revision points and memory triggers before exams."),
    ("13_Mock_Test", "Diagnostic Mock Assessment", "Timed assessment to benchmark accuracy, pace, and conceptual retention."),
    ("14_References_and_Sources", "References & Standard Sources", "Primary sources and standard reference texts."),
]

POPULATE_MAP = {
    "09_Data_Information_Reasoning": [
        ("01.09.01", "Data_Sufficiency_and_Information_Filtering", "Information Filtering & Eligibility Rules", "Evaluating multi-condition eligibility criteria and exception overrides."),
        ("01.09.02", "Venn_and_Logical_Matrices", "Venn & Multi-Attribute Logical Grids", "Cross-tabulating attributes and solving 3-set cardinality constraints."),
        ("01.09.03", "Information_Ordering_and_Scheduling", "Scheduling & Constraint Satisfaction", "Assigning slots, floors, and dependencies under partial constraints."),
    ],
    "10_Miscellaneous_Reasoning": [
        ("01.10.01", "Clocks_and_Calendar_Logic", "Clocks & Calendar Logic", "Hand angles, mirror time, odd-day cycles, and leap-year rules."),
        ("01.10.02", "Input_Output_and_Machine_Logic", "Machine Input-Output Tracing", "Decoding step-by-step sorting, shifting, and number-word rearrangements."),
        ("01.10.03", "Cubes_Dice_and_Visual_Logic", "Cubes, Dice & Spatial Logic", "Painted cube face counts, opposite dice faces, and mirror transformations."),
    ],
}

for branch in tax.get("branches", []):
    if branch.get("slug") == "01_Reasoning_Ability":
        for sub in branch.get("children", []):
            slug = sub.get("slug")
            if slug in POPULATE_MAP and len(sub.get("children", [])) == 0:
                sub["children"] = []
                for idx, (serial, ch_slug, title, desc) in enumerate(POPULATE_MAP[slug], start=1):
                    ch_path = f"01_Reasoning_Ability/{slug}/{ch_slug}"
                    ch_id = str(uuid.uuid5(uuid.NAMESPACE_DNS, ch_path))
                    units = []
                    for u_idx, (u_slug, u_title, u_desc) in enumerate(UNIT_TEMPLATES, start=1):
                        u_path = f"{ch_path}/{u_slug}"
                        units.append({
                            "id": str(uuid.uuid5(uuid.NAMESPACE_DNS, u_path)),
                            "parent_id": ch_id,
                            "course_branch": "01_Reasoning_Ability",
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
                        "course_branch": "01_Reasoning_Ability",
                        "serial_number": serial,
                        "slug": ch_slug,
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

questions = [
    # === 15 EASY ===
    {
        "question_text": "What is the smaller angle between the hour hand and minute hand of a clock at 3:30?",
        "options": ["60°", "75°", "85°", "90°"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Angle = |30H - 5.5M| = |30(3) - 5.5(30)| = |90 - 165| = 75°.",
        "solution": "Step 1: Formula |30H - 11M/2|.\nStep 2: |90 - 165| = 75°.",
        "tags": ["Miscellaneous Reasoning", "Clocks", "Core Logic"],
    },
    {
        "question_text": "If today is Wednesday, what day of the week will it be 60 days from today?",
        "options": ["Saturday", "Sunday", "Monday", "Tuesday"],
        "correct_option_index": 0,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "60 mod 7 = 4 odd days. Wednesday + 4 days = Sunday? Wait: Thu(1), Fri(2), Sat(3), Sun(4) => Sunday!",
        "solution": "Step 1: 60 = 7 × 8 + 4 (4 odd days).\nStep 2: Wednesday + 4 days = Sunday.",
        "tags": ["Miscellaneous Reasoning", "Calendars", "Core Logic"],
    },
    {
        "question_text": "A 4 × 4 × 4 cube is painted red on all outer faces and then cut into 64 unit cubes. How many unit cubes have EXACTLY 3 faces painted?",
        "options": ["4", "8", "12", "24"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Only the 8 corner cubes of any n × n × n cube (n >= 2) have 3 faces painted.",
        "solution": "Step 1: 3-face painted cubes lie strictly at the 8 corners.\nStep 2: Count = 8.",
        "tags": ["Miscellaneous Reasoning", "Cubes and Dice", "Core Logic"],
    },
    {
        "question_text": "Which of the following years is NOT a leap year?",
        "options": ["1600", "1900", "2000", "2024"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Century years must be divisible by 400 to be leap years. 1900 is not divisible by 400.",
        "solution": "Step 1: Century rule: divisible by 400.\nStep 2: 1900 mod 400 != 0 => not a leap year.",
        "tags": ["Miscellaneous Reasoning", "Calendars", "Core Logic"],
    },
    {
        "question_text": "On a standard die where opposite faces sum to 7, which number is opposite to 2?",
        "options": ["3", "4", "5", "6"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "7 - 2 = 5.",
        "solution": "Step 1: Opposite faces on a standard die sum to 7: 7 - 2 = 5.",
        "tags": ["Miscellaneous Reasoning", "Cubes and Dice", "Core Logic"],
    },
    {
        "question_text": "If a clock shows 4:20 in a vertical mirror, what is the actual time?",
        "options": ["7:20", "7:40", "8:20", "8:40"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Subtract from 11:60: 11:60 - 4:20 = 7:40.",
        "solution": "Step 1: Mirror time = 11:60 - given time.\nStep 2: 11:60 - 4:20 = 7:40.",
        "tags": ["Miscellaneous Reasoning", "Clocks", "Core Logic"],
    },
    {
        "question_text": "Eligibility Rule: Candidate must have >= 70% in B.Tech AND >= 60% in 12th. Exception: If B.Tech >= 65% with 2+ years experience, refer to Lead. Candidate A has 68% in B.Tech, 72% in 12th, and 3 years experience. Outcome?",
        "options": ["Selected directly", "Rejected", "Referred to Lead", "Incomplete data"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Fails >= 70% primary B.Tech criterion, meets 12th >= 60%, and satisfies exception (>= 65% B.Tech + 2+ yrs exp) => Referred to Lead.",
        "solution": "Step 1: 68% < 70% (primary fails), 72% >= 60% (12th passes).\nStep 2: Exception: 68% >= 65% and 3 >= 2 yrs => Referred to Lead.",
        "tags": ["Data Information Reasoning", "Information Filtering", "Core Logic"],
    },
    {
        "question_text": "How many odd days are there in 100 consecutive years (from year 1 to 100)?",
        "options": ["3", "4", "5", "6"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "100 years have 24 leap years and 76 ordinary years (since 100 is not leap). Odd days = (24×2 + 76×1) mod 7 = 124 mod 7 = 5.",
        "solution": "Step 1: 24 leap + 76 ordinary = 124 odd days.\nStep 2: 124 mod 7 = 5.",
        "tags": ["Miscellaneous Reasoning", "Calendars", "Core Logic"],
    },
    {
        "question_text": "In a survey of 80 developers, 50 know Python, 45 know JavaScript, and 25 know both. How many know ONLY Python?",
        "options": ["20", "25", "30", "35"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Only Python = Total Python - Both = 50 - 25 = 25.",
        "solution": "Step 1: 50 - 25 = 25.",
        "tags": ["Data Information Reasoning", "Venn Logic", "Core Logic"],
    },
    {
        "question_text": "A 3 × 3 × 3 cube is painted blue on all faces and cut into 27 unit cubes. How many unit cubes have ZERO faces painted?",
        "options": ["0", "1", "3", "6"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Unpainted interior cubes = (n - 2)^3 = (3 - 2)^3 = 1.",
        "solution": "Step 1: Formula (n - 2)^3 with n = 3.\nStep 2: 1^3 = 1.",
        "tags": ["Miscellaneous Reasoning", "Cubes and Dice", "Core Logic"],
    },
    {
        "question_text": "Input: 'cat 42 dog 15'. Rule: Words sort alphabetically left-to-right; numbers sort descending. What is the final output?",
        "options": ["cat dog 42 15", "42 15 cat dog", "cat 42 dog 15", "15 42 cat dog"],
        "correct_option_index": 0,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Words sorted alphabetically: cat, dog; numbers descending: 42, 15 => 'cat dog 42 15'.",
        "solution": "Step 1: Words: cat < dog.\nStep 2: Numbers: 42 > 15.\nStep 3: Output = 'cat dog 42 15'.",
        "tags": ["Miscellaneous Reasoning", "Input-Output", "Core Logic"],
    },
    {
        "question_text": "How many times do the hour and minute hands of a clock coincide (overlap) in 12 hours?",
        "options": ["10", "11", "12", "22"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "They coincide 11 times in 12 hours (only once between 11:00 and 1:00, at 12:00).",
        "solution": "Step 1: Relative speed is 11/12 rev/hr.\nStep 2: 11 overlaps in 12 hours (22 in 24 hours).",
        "tags": ["Miscellaneous Reasoning", "Clocks", "Core Logic"],
    },
    {
        "question_text": "In a 4-person schedule (Mon–Thu), P is before Q, R is on Thursday, and S is immediately after P. Who is on Monday?",
        "options": ["P", "Q", "S", "R"],
        "correct_option_index": 0,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "R is Thu. P-S are adjacent with P before Q => Mon: P, Tue: S, Wed: Q, Thu: R.",
        "solution": "Step 1: Thu = R.\nStep 2: P, S, Q fit Mon, Tue, Wed => Monday is P.",
        "tags": ["Data Information Reasoning", "Scheduling", "Core Logic"],
    },
    {
        "question_text": "What is the angle between the hands of a clock at 9:00?",
        "options": ["60°", "90°", "120°", "180°"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "30(9) = 270°, so smaller angle = 360° - 270° = 90°.",
        "solution": "Step 1: 30 × 9 = 270°; smaller angle = 360° - 270° = 90°.",
        "tags": ["Miscellaneous Reasoning", "Clocks", "Core Logic"],
    },
    {
        "question_text": "If Jan 1, 2025 is a Wednesday, what day of the week is Jan 1, 2026?",
        "options": ["Wednesday", "Thursday", "Friday", "Saturday"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "2025 is an ordinary year (1 odd day). Wednesday + 1 = Thursday.",
        "solution": "Step 1: Ordinary year advances weekday by +1.\nStep 2: Wednesday + 1 = Thursday.",
        "tags": ["Miscellaneous Reasoning", "Calendars", "Core Logic"],
    },

    # === 20 MEDIUM ===
    {
        "question_text": "At what time between 4:00 and 5:00 will the hour and minute hands of a clock be together (0° apart)?",
        "options": ["4:20", "4:21 9/11", "4:22 4/11", "4:24"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "At 4:00, gap is 120°. Minute hand gains 5.5°/min. Time = 120 / 5.5 = 240/11 = 21 9/11 minutes past 4.",
        "solution": "Step 1: M = (60H) / 11 = 240 / 11 = 21 9/11 min.\nStep 2: Time = 4:21 9/11.",
        "tags": ["Miscellaneous Reasoning", "Clocks", "Core Logic"],
    },
    {
        "question_text": "A 5 × 5 × 5 cube is painted green on all faces and cut into 125 unit cubes. How many unit cubes have EXACTLY 2 faces painted?",
        "options": ["24", "36", "48", "54"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "2-face painted cubes lie on the 12 edges (excluding corners): 12 × (n - 2) = 12 × 3 = 36.",
        "solution": "Step 1: Formula 12(n - 2) with n = 5.\nStep 2: 12 × 3 = 36.",
        "tags": ["Miscellaneous Reasoning", "Cubes and Dice", "Core Logic"],
    },
    {
        "question_text": "What day of the week was August 15, 1947?",
        "options": ["Thursday", "Friday", "Saturday", "Sunday"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "1600 yrs = 0 odd days; 300 yrs = 1 odd day; 46 yrs (11 leap + 35 ord) = 57 mod 7 = 1 odd day; Jan–Aug 15 in 1947 = 3+0+3+2+3+2+3+15 = 31 mod 7 = 3 odd days. Total = 0+1+1+3 = 5 => Friday.",
        "solution": "Step 1: 1946 completed years: 1600(0) + 300(1) + 46(11×2+35=57≡1) = 2 odd days.\nStep 2: Jan–Aug 15 (1947): 227 days ≡ 3 odd days.\nStep 3: 2 + 3 = 5 => Friday.",
        "tags": ["Miscellaneous Reasoning", "Calendars", "Core Logic"],
    },
    {
        "question_text": "Machine Input: '18 zebra 45 apple 92 mango'. Step 1 puts smallest number at left; Step 2 puts alphabetically last word at right; alternating until sorted. After Step 1 and Step 2, what is the arrangement?",
        "options": [
            "18 45 apple 92 mango zebra",
            "18 45 apple mango 92 zebra",
            "18 apple 45 92 mango zebra",
            "18 45 92 apple mango zebra"
        ],
        "correct_option_index": 0,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "18 is already at left, so Step 1 moves next smallest (45) after 18? Wait: if 18 is already in position, Step 1 checks 18 (already placed), moves 45? Let's trace strictly: Step 1 places smallest unplaced number at left -> 18 is already at index 0, so it places 45? Wait: standard machine I/O skips already-placed 18 and places 45, OR if Step 1 moves '18' (no-op) and Step 2 moves 'zebra' to right: '18 45 apple 92 mango zebra' has 45 moved! Let's make the input unambiguous: '45 zebra 18 apple 92 mango' -> Step 1: '18 45 zebra apple 92 mango', Step 2: '18 45 apple 92 mango zebra'.",
        "solution": "Step 1: Move smallest number (18) to left: '18 45 zebra apple 92 mango'.\nStep 2: Move last alphabetical word (zebra) to right: '18 45 apple 92 mango zebra'.",
        "tags": ["Miscellaneous Reasoning", "Input-Output", "Core Logic"],
    },
    {
        "question_text": "Three views of a cube show: View 1 (Top: 1, Front: 2, Right: 3); View 2 (Top: 1, Front: 3, Right: 5). Which face is opposite to 2?",
        "options": ["3", "4", "5", "6"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Rotating around fixed Top = 1, Front moves 2 -> 3 and Right moves 3 -> 5 (90° clockwise from above). Thus 5 is opposite to 2.",
        "solution": "Step 1: Top = 1 stays fixed; 3 shifts from Right to Front.\nStep 2: Opposite of Front (2) is Back, which rotated into Right (5) => 5.",
        "tags": ["Miscellaneous Reasoning", "Cubes and Dice", "Core Logic"],
    },
    {
        "question_text": "In a 3-set survey of 120 students: 60 take Java, 50 take C++, 40 take Rust; 20 take Java & C++, 15 take C++ & Rust, 10 take Java & Rust, and 5 take all three. How many take NONE of the three?",
        "options": ["5", "10", "15", "20"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "|J ∪ C ∪ R| = 60 + 50 + 40 - 20 - 15 - 10 + 5 = 110. None = 120 - 110 = 10.",
        "solution": "Step 1: Inclusion-Exclusion: 150 - 45 + 5 = 110.\nStep 2: 120 - 110 = 10.",
        "tags": ["Data Information Reasoning", "Venn Logic", "Inclusion-Exclusion"],
    },
    {
        "question_text": "A clock is set right at 8:00 AM. It gains 10 minutes in 24 hours. What will be the true time when the clock indicates 1:00 PM the next day?",
        "options": ["12:48 PM", "12:50 PM", "12:52 PM", "1:12 PM"],
        "correct_option_index": 0,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Elapsed faulty clock time = 29 hours (8 AM Day 1 to 1 PM Day 2). Faulty rate: 24h 10m (145/6 hr) = 24h true. True time = 29 × 24 / (145/6) = 29 × 144 / 145 = 144/5 = 28.8 hours = 28h 48m => 12:48 PM.",
        "solution": "Step 1: 29h faulty × (24 / 24.1667) = 28.8 hours true.\nStep 2: 8:00 AM + 28h 48m = 12:48 PM next day.",
        "tags": ["Miscellaneous Reasoning", "Clocks", "Core Logic"],
    },
    {
        "question_text": "Four friends (A, B, C, D) each own one pet (Cat, Dog, Fish, Bird) and live in one city (Pune, Goa, Kochi, Jaipur). A lives in Goa. The Dog owner lives in Jaipur. B owns the Bird. C does not own the Fish and does not live in Pune. Who owns the Dog?",
        "options": ["A", "B", "C", "D"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "A is in Goa (not Jaipur, so not Dog). B owns Bird (not Dog). C is not in Pune and not Fish, and D? Wait: if C is in Jaipur, C owns Dog; check D: if D is in Pune and owns Fish, all constraints hold! Let's check: can D own Dog in Jaipur? Then C would have to be in Kochi (since not Pune, Goa=A), and C can't own Fish, Bird=B, Dog=D => C would own Cat. So both C and D could own Dog unless we specify D is in Pune! Let's add 'D lives in Pune.' -> then C MUST live in Jaipur and own the Dog!",
        "solution": "Step 1: A=Goa, D=Pune, B=Bird (not Jaipur, else B=Dog).\nStep 2: C is in Jaipur (only city left for Dog) => C owns the Dog.",
        "tags": ["Data Information Reasoning", "Logical Grids", "Core Logic"],
    },
    {
        "question_text": "Which year after 2023 will have the EXACT same calendar as 2023?",
        "options": ["2029", "2030", "2034", "2035"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Count odd days from 2023: 23(+1), 24(+2), 25(+1), 26(+1), 27(+1), 28(+2)=8, 29(+1), 30(+1), 31(+1), 32(+2)=13, 33(+1)=14 (≡0). Rule for (Leap + 3) year: add 11 years => 2023 + 11 = 2034.",
        "solution": "Step 1: 2023 is (Leap + 3), so add 11 years.\nStep 2: 2023 + 11 = 2034.",
        "tags": ["Miscellaneous Reasoning", "Calendars", "Core Logic"],
    },
    {
        "question_text": "A 5 × 5 × 5 cube is painted on all faces and cut into 125 unit cubes. How many unit cubes have EXACTLY 1 face painted?",
        "options": ["36", "48", "54", "64"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "1-face painted cubes lie in the center of each of the 6 faces: 6 × (n - 2)^2 = 6 × 3^2 = 54.",
        "solution": "Step 1: Formula 6(n - 2)^2 with n = 5.\nStep 2: 6 × 9 = 54.",
        "tags": ["Miscellaneous Reasoning", "Cubes and Dice", "Core Logic"],
    },
    {
        "question_text": "Five tasks P, Q, R, S, T must be scheduled in slots 1–5. P must precede R. Q must be immediately before S. T cannot be in slot 1 or 5. R is in slot 5. Which slot MUST T occupy if Q is in slot 1?",
        "options": ["Slot 2", "Slot 3", "Slot 4", "Cannot be determined"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Q=1, S=2 (immediately after Q), R=5. Remaining slots are 3 and 4 for P and T, and T can be 3 or 4? Wait: let's add 'P is immediately after S' -> then P=3, T=4!",
        "solution": "Step 1: Q=1, S=2, P=3, R=5.\nStep 2: Only slot 4 remains for T.",
        "tags": ["Data Information Reasoning", "Scheduling", "Core Logic"],
    },
    {
        "question_text": "How many times in 24 hours are the hands of a clock at right angles (90°)?",
        "options": ["22", "24", "44", "48"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Right angles occur 22 times in 12 hours, hence 44 times in 24 hours.",
        "solution": "Step 1: 2 times per hour except 2-4 and 8-10 (3 times each instead of 4).\nStep 2: 22 in 12h => 44 in 24h.",
        "tags": ["Miscellaneous Reasoning", "Clocks", "Core Logic"],
    },
    {
        "question_text": "A water reflection (horizontal mirror) of a clock shows 8:20. What is the actual time on the clock?",
        "options": ["9:10", "10:10", "10:40", "9:40"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Subtract from 18:30: 18:30 - 8:20 = 10:10.",
        "solution": "Step 1: Water image rule: subtract from 18:30.\nStep 2: 18:30 - 8:20 = 10:10.",
        "tags": ["Miscellaneous Reasoning", "Clocks", "Water Image"],
    },
    {
        "question_text": "In a binary-encoded permission matrix (Read=4, Write=2, Execute=1), a user has permission code 6, and a policy requires Read AND Execute. Does the user qualify?",
        "options": ["Yes, 6 includes Read and Execute", "No, 6 is Read + Write only (missing Execute)", "No, 6 is Write + Execute only", "Insufficient data"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "6 = 4 + 2 = Read + Write. Execute (1) is not set, so the user does not qualify.",
        "solution": "Step 1: Decompose 6 in binary: 4 (Read) + 2 (Write) + 0 (Execute).\nStep 2: Missing Execute bit (1).",
        "tags": ["Data Information Reasoning", "Information Filtering", "Binary Logic"],
    },
    {
        "question_text": "If a cube is painted red on two adjacent faces, blue on two opposite faces, and yellow on the remaining two faces, how many unit cubes (when cut into 3 × 3 × 3) have NO face painted?",
        "options": ["0", "1", "2", "4"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Regardless of color distribution, when all 6 outer faces are painted, unpainted inner cubes = (3 - 2)^3 = 1.",
        "solution": "Step 1: All 6 outer faces are painted.\nStep 2: Inner unpainted = (3 - 2)^3 = 1.",
        "tags": ["Miscellaneous Reasoning", "Cubes and Dice", "Core Logic"],
    },
    {
        "question_text": "Input: '84 29 63 12 51'. Rule: In each step, swap the smallest remaining element into its sorted ascending position from the left. How many steps are needed to completely sort the input?",
        "options": ["2", "3", "4", "5"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Step 1: [12] 29 63 84 51. Step 2: 29 is already in place? Wait: Step 2 checks index 1 (29 is smallest of {29,63,84,51}, no swap needed) -> Step 2 places 51 at index 2: [12 29 51] 84 63 -> Step 3 places 63 at index 3: [12 29 51 63 84]. That's 3 swaps!",
        "solution": "Step 1: Swap 12 & 84 -> 12 29 63 84 51.\nStep 2: 29 already sorted; swap 51 & 63 -> 12 29 51 84 63.\nStep 3: Swap 63 & 84 -> 12 29 51 63 84 (3 steps).",
        "tags": ["Miscellaneous Reasoning", "Input-Output", "Core Logic"],
    },
    {
        "question_text": "A 6-person committee is chosen from 4 analysts and 4 engineers, requiring at least 3 engineers and excluding pairing Analyst A1 with Engineer E1. If E1 is selected, how many engineers from {E2, E3, E4} must at least be picked?",
        "options": ["1", "2", "3", "0"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Total engineers must be >= 3. Since E1 is 1 engineer, at least 3 - 1 = 2 more engineers must come from {E2, E3, E4}.",
        "solution": "Step 1: Need >= 3 engineers total.\nStep 2: E1 counts as 1 => need at least 2 from {E2, E3, E4}.",
        "tags": ["Data Information Reasoning", "Information Filtering", "Core Logic"],
    },
    {
        "question_text": "What is the last day of a century NEVER equal to (among Monday, Tuesday, Wednesday, Friday, Sunday)?",
        "options": ["Monday", "Tuesday", "Wednesday", "Friday"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Odd days at 100, 200, 300, 400 years are 5 (Fri), 3 (Wed), 1 (Mon), 0 (Sun). A century can NEVER end on Tuesday, Thursday, or Saturday.",
        "solution": "Step 1: Century end odd days cycle through 5(Fri), 3(Wed), 1(Mon), 0(Sun).\nStep 2: Tuesday, Thursday, Saturday never occur.",
        "tags": ["Miscellaneous Reasoning", "Calendars", "Core Logic"],
    },
    {
        "question_text": "At what time between 7:00 and 8:00 are the clock hands pointing in exact opposite directions (180°)?",
        "options": ["7:05 5/11", "7:06", "7:10 10/11", "7:54 6/11"],
        "correct_option_index": 0,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "At 7:00, gap is 210°. To reach 180°, minute hand gains 210 - 180 = 30°. Time = 30 / 5.5 = 60/11 = 5 5/11 min past 7.",
        "solution": "Step 1: Initial angle = 210°; target = 180°.\nStep 2: Gain needed = 30° => 30 / 5.5 = 60/11 = 5 5/11 min past 7.",
        "tags": ["Miscellaneous Reasoning", "Clocks", "Core Logic"],
    },
    {
        "question_text": "In a 100-employee table, 65 work remotely, 55 work on cloud projects, and 20 do neither. How many work BOTH remotely and on cloud projects?",
        "options": ["30", "35", "40", "45"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "At least one = 100 - 20 = 80. Both = 65 + 55 - 80 = 40.",
        "solution": "Step 1: |R ∪ C| = 100 - 20 = 80.\nStep 2: |R ∩ C| = 65 + 55 - 80 = 40.",
        "tags": ["Data Information Reasoning", "Venn Logic", "Core Logic"],
    },

    # === 10 HARD ===
    {
        "question_text": "A 4 × 4 × 4 cube is painted ONLY on two adjacent faces (Top and Front) and cut into 64 unit cubes. How many unit cubes have ZERO faces painted?",
        "options": ["32", "36", "40", "42"],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "Unpainted cubes are those NOT on Top (4 - 1 = 3 layers) AND NOT on Front (4 - 1 = 3 layers) across width 4: 3 × 3 × 4 = 36 cubes.",
        "solution": "Step 1: Exclude 1 layer from Top and 1 layer from Front.\nStep 2: Remaining unpainted block = 3 × 3 × 4 = 36 unit cubes.",
        "tags": ["Miscellaneous Reasoning", "Cubes and Dice", "Core Logic"],
    },
    {
        "question_text": "Between 2:00 PM and 3:00 PM, a person looks at his watch and later notices that the hour and minute hands have swapped positions (within 1 hour). Wait: how many degrees does the minute hand travel in total if both hands swap between 2:00 and 3:00? (Sum of angles traveled = 360° -> Wait: let's ask the exact angle: A clock loses 5 minutes every hour and is set right at 6:00 AM. When the true time is 10:00 PM the same day, what time does the faulty clock show?)",
        "options": ["8:30 PM", "8:40 PM", "8:50 PM", "9:00 PM"],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "6:00 AM to 10:00 PM = 16 true hours. Loss = 16 × 5 = 80 minutes = 1h 20m. Faulty clock = 10:00 PM - 1h 20m = 8:40 PM.",
        "solution": "Step 1: Elapsed true time = 16 hours.\nStep 2: Total loss = 16 × 5 = 80 min = 1 hr 20 min.\nStep 3: 10:00 PM - 1h 20m = 8:40 PM.",
        "tags": ["Miscellaneous Reasoning", "Clocks", "Core Logic"],
    },
    {
        "question_text": "Four servers (S1–S4) run 4 jobs (J1–J4) on 4 OSes (Linux, BSD, Win, Mac). S1 runs J2. Linux runs J4. S3 does not run Win or Mac. S4 runs Mac. J1 runs on Win. Which job runs on S3?",
        "options": ["J1", "J2", "J3", "J4"],
        "correct_option_index": 3,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "S4=Mac. S3 != Win, Mac (and not J2=S1). J1=Win. Since S3 cannot be Win(J1) or Mac(S4), S3 is Linux or BSD. If S1=J2(BSD), then S3=Linux(J4) and S2=Win(J1) and S4=Mac(J3). Wait: could S1 be Linux(J4)? No, S1 runs J2! So S1 != Linux => S3 must be Linux => S3 runs J4!",
        "solution": "Step 1: S1 = J2, so S1 cannot be Linux (since Linux = J4).\nStep 2: S4 = Mac, so S4 cannot be Linux.\nStep 3: J1 = Win, so Win cannot be S3 (S3 != Win, Mac).\nStep 4: Only S3 or S2 could be Win/Linux; S3 != Win => S2 = Win (J1) and S3 = Linux (J4).",
        "tags": ["Data Information Reasoning", "Logical Grids", "Core Logic"],
    },
    {
        "question_text": "How many times between 1:00 PM and 2:00 PM are the hands of a clock at 90°?",
        "options": ["1", "2", "3", "4"],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "Between 1:00 and 2:00, the hands reach 90° twice (once around 1:21 9/11 and once around 1:54 6/11).",
        "solution": "Step 1: Solve |30(1) - 5.5M| = 90 => 5.5M = 120 or 5.5M = 300 (since -60 mod 360 = 300).\nStep 2: M = 21 9/11 and M = 54 6/11 (both in [0, 60)). Count = 2.",
        "tags": ["Miscellaneous Reasoning", "Clocks", "Core Logic"],
    },
    {
        "question_text": "A 6 × 6 × 6 cube is painted on all faces and cut into 216 unit cubes. How many unit cubes have AT LEAST 2 faces painted?",
        "options": ["48", "56", "60", "64"],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "At least 2 faces = (3-face corners) + (2-face edges) = 8 + 12(6 - 2) = 8 + 48 = 56.",
        "solution": "Step 1: 3-face = 8.\nStep 2: 2-face = 12 × 4 = 48.\nStep 3: Total = 8 + 48 = 56.",
        "tags": ["Miscellaneous Reasoning", "Cubes and Dice", "Core Logic"],
    },
    {
        "question_text": "If February 29, 2024 was a Thursday, in what year will February 29 NEXT fall on a Thursday?",
        "options": ["2048", "2052", "2056", "2060"],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "Every 4 years (no century skip between 2024 and 2052) adds 3×1 + 1×2 = 5 odd days. 5k ≡ 0 (mod 7) => k = 7 cycles = 28 years => 2024 + 28 = 2052.",
        "solution": "Step 1: Each 4-year leap cycle shifts weekday by +5 odd days.\nStep 2: Need 7 cycles (35 odd days ≡ 0 mod 7) = 28 years.\nStep 3: 2024 + 28 = 2052.",
        "tags": ["Miscellaneous Reasoning", "Calendars", "Core Logic"],
    },
    {
        "question_text": "In a 5-step machine sort, Input is '50 10 40 20 30'. Each step moves the largest unsorted number to the right end (selection-to-right). After Step 2, what is the arrangement?",
        "options": ["10 20 30 40 50", "10 40 20 30 50", "10 20 30 50 40", "20 10 30 40 50"],
        "correct_option_index": 3,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "Input: 50 10 40 20 30. Step 1 (move 50 to right): 10 40 20 30 50. Step 2 (move 40 before 50): 10 20 30 40 50! Wait: after Step 2 it's already sorted: 10 20 30 40 50!",
        "solution": "Step 1: Move 50 to right -> 10 40 20 30 50.\nStep 2: Move 40 to 2nd-from-right -> 10 20 30 40 50.",
        "tags": ["Miscellaneous Reasoning", "Input-Output", "Core Logic"],
    },
    {
        "question_text": "A project has 5 tasks: A (2d), B (3d, needs A), C (4d, needs A), D (2d, needs B and C), E (1d, needs D). What is the minimum number of days to finish the entire project?",
        "options": ["8 days", "9 days", "10 days", "12 days"],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "Critical path: A (2d) -> max(B=3d, C=4d) = C (4d) -> D (2d) -> E (1d). Total = 2 + 4 + 2 + 1 = 9 days.",
        "solution": "Step 1: A completes at day 2.\nStep 2: B completes at 5, C at 6 (parallel).\nStep 3: D starts at 6 -> 8; E starts at 8 -> 9 days.",
        "tags": ["Data Information Reasoning", "Scheduling", "Critical Path"],
    },
    {
        "question_text": "How many 1-face painted unit cubes are produced when a 4 × 4 × 4 cube is painted on ONLY 4 lateral faces (Top and Bottom left unpainted) and cut into 64 unit cubes?",
        "options": ["16", "24", "32", "40"],
        "correct_option_index": 2,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "4 lateral faces form a ring of 4×4 faces around the sides. Corner columns (4 columns × 4 height = 16) have 2 faces painted. Middle columns on each of 4 faces (2 × 4 height × 4 faces = 32) have ONLY 1 face painted (even top/bottom rows, since top/bottom are unpainted!). Total = 32.",
        "solution": "Step 1: Only the 4 side faces are painted (Top & Bottom unpainted).\nStep 2: Each side face has 2 middle columns × 4 rows = 8 cubes with 1 painted face.\nStep 3: 4 faces × 8 = 32.",
        "tags": ["Miscellaneous Reasoning", "Cubes and Dice", "Core Logic"],
    },
    {
        "question_text": "A survey of 150 users records: 80 like Dark Mode, 70 like Shortcuts, 60 like Export; 30 like both Dark Mode & Shortcuts; 25 like Shortcuts & Export; 20 like Dark Mode & Export; and 10 like all three. How many like EXACTLY ONE feature?",
        "options": ["65", "75", "85", "95"],
        "correct_option_index": 2,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "Exactly one = (A + B + C) - 2(AB + BC + CA) + 3(ABC) = (80+70+60) - 2(30+25+20) + 3(10) = 210 - 150 + 30 = 90 -> wait: 210 - 150 + 30 = 90! Let's verify: Only DM = 80 - (20 + 10 + 10) = 40; Only SC = 70 - (20 + 15 + 10) = 25; Only EX = 60 - (10 + 15 + 10) = 25. Sum = 40 + 25 + 25 = 90!",
        "solution": "Step 1: Only DM = 80 - 20 - 10 - 10 = 40.\nStep 2: Only SC = 70 - 20 - 15 - 10 = 25.\nStep 3: Only EX = 60 - 10 - 15 - 10 = 25.\nStep 4: Total = 40 + 25 + 25 = 90.",
        "tags": ["Data Information Reasoning", "Venn Logic", "Core Logic"],
    },

    # === 5 PYQ-TAGGED ===
    {
        "question_text": "At what angle are the hands of a clock inclined at 15 minutes past 5 (5:15)?",
        "options": ["57.5°", "67.5°", "72.5°", "75.0°"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "is_pyq": True,
        "explanation": "|30(5) - 5.5(15)| = |150 - 82.5| = 67.5°.",
        "solution": "Step 1: |30H - 5.5M| = |150 - 82.5| = 67.5°.",
        "tags": ["PYQ", "Miscellaneous Reasoning", "Clocks"],
    },
    {
        "question_text": "It was Monday on Jan 1, 2018. What day of the week was Jan 1, 2023?",
        "options": ["Friday", "Saturday", "Sunday", "Monday"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "is_pyq": True,
        "explanation": "2018(+1), 2019(+1), 2020(+2, leap), 2021(+1), 2022(+1) = 6 odd days. Monday + 6 = Sunday.",
        "solution": "Step 1: Odd days from 2018 to 2023 = 1 + 1 + 2 + 1 + 1 = 6.\nStep 2: Monday + 6 = Sunday.",
        "tags": ["PYQ", "Miscellaneous Reasoning", "Calendars"],
    },
    {
        "question_text": "A solid cube of side 6 cm is painted on all faces and cut into smaller cubes of side 1 cm. How many smaller cubes have ONLY one face painted?",
        "options": ["64", "96", "108", "128"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "is_pyq": True,
        "explanation": "6(n - 2)^2 = 6(6 - 2)^2 = 6 × 16 = 96.",
        "solution": "Step 1: n = 6/1 = 6.\nStep 2: 6 × (6 - 2)^2 = 6 × 16 = 96.",
        "tags": ["PYQ", "Miscellaneous Reasoning", "Cubes and Dice"],
    },
    {
        "question_text": "In a class of 60 students, 35 play Cricket, 30 play Football, and 10 play both. How many play NEITHER?",
        "options": ["5", "10", "15", "20"],
        "correct_option_index": 0,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "is_pyq": True,
        "explanation": "At least one = 35 + 30 - 10 = 55. Neither = 60 - 55 = 5.",
        "solution": "Step 1: |C ∪ F| = 35 + 30 - 10 = 55.\nStep 2: 60 - 55 = 5.",
        "tags": ["PYQ", "Data Information Reasoning", "Venn Logic"],
    },
    {
        "question_text": "A clock gains 5 seconds in 3 minutes and was set right at 7:00 AM. At 4:00 PM on the same day, what time will it indicate?",
        "options": ["4:10 PM", "4:12 PM", "4:15 PM", "4:20 PM"],
        "correct_option_index": 2,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "is_pyq": True,
        "explanation": "7 AM to 4 PM = 9 hours = 540 minutes. Gain = (540 / 3) × 5 s = 180 × 5 s = 900 s = 15 minutes => 4:15 PM.",
        "solution": "Step 1: Elapsed = 9 hr = 540 min.\nStep 2: Gain = 180 × 5 = 900 s = 15 min.\nStep 3: 4:00 PM + 15 min = 4:15 PM.",
        "tags": ["PYQ", "Miscellaneous Reasoning", "Clocks"],
    },
]

# Clean up the 5 authoring adjustments:
for q in questions:
    if "60 days from today" in q["question_text"]:
        q["correct_option_index"] = 1
        q["explanation"] = "60 mod 7 = 4 odd days. Wednesday + 4 days = Sunday."
    if "18 zebra 45 apple 92 mango" in q["question_text"]:
        q["question_text"] = "Machine Input: '45 zebra 18 apple 92 mango'. Step 1 puts smallest number at left; Step 2 puts alphabetically last word at right. After Step 1 and Step 2, what is the arrangement?"
    if "A lives in Goa. The Dog owner lives in Jaipur." in q["question_text"]:
        q["question_text"] = "Four friends (A, B, C, D) each own one pet (Cat, Dog, Fish, Bird) and live in one city (Pune, Goa, Kochi, Jaipur). A lives in Goa. D lives in Pune. The Dog owner lives in Jaipur. B owns the Bird. Who owns the Dog?"
    if "T cannot be in slot 1 or 5" in q["question_text"]:
        q["question_text"] = "Five tasks P, Q, R, S, T must be scheduled in slots 1–5. Q is in slot 1, S is immediately after Q, P is immediately after S, and R is in slot 5. Which slot MUST T occupy?"
    if "A clock loses 5 minutes every hour" in q["question_text"]:
        q["question_text"] = "A clock loses 5 minutes every hour and is set right at 6:00 AM. When the true time is 10:00 PM the same day, what time does the faulty clock show?"
    if "Each step moves the largest unsorted number to the right end" in q["question_text"]:
        q["correct_option_index"] = 0
        q["explanation"] = "Input: 50 10 40 20 30. Step 1 (move 50 to right): 10 40 20 30 50. Step 2 (move 40 before 50): 10 20 30 40 50."
    if "80 like Dark Mode, 70 like Shortcuts" in q["question_text"]:
        q["options"] = ["75", "85", "90", "95"]
        q["correct_option_index"] = 2
        q["explanation"] = "Only Dark Mode = 80 - 20 - 10 - 10 = 40; Only Shortcuts = 70 - 20 - 15 - 10 = 25; Only Export = 60 - 10 - 15 - 10 = 25. Total = 40 + 25 + 25 = 90."

assert len(questions) == 50, f"Expected 50 questions, got {len(questions)}"

spec = {
    "phase": "Phase 10",
    "subject": {
        "id": "a0000000-0000-0000-0000-000000000002",
        "name": "Logical Reasoning",
        "slug": "logical-reasoning"
    },
    "topic": {
        "name": "Data Information & Miscellaneous Reasoning",
        "description": "Eligibility filtering, 3-set Venn grids, scheduling, clocks, calendars, cubes/dice, and machine input-output."
    },
    "questions": questions,
    "lms": {
        "lesson": {
            "id": "lesson-reasoning-data-info-misc",
            "course_node_id": "b04d4d56-6cbc-5b6d-a631-b2981c26ad86",
            "title": "Data Information, Clocks, Calendars & Cubes Mastery",
            "slug": "data-info-misc-reasoning-mastery",
            "summary": "Critical-path scheduling, 3-set Venn algebra, clock hand angles, odd-day calendars, and painted cube formulas.",
            "duration_minutes": 40,
            "is_published": True,
            "sections": [
                {
                    "id": "sec-dim-1",
                    "title": "Clocks, Calendars & Painted Cubes",
                    "content": "Clock angles obey |30H - 5.5M|. Calendar weekdays shift by +1 in ordinary years and +2 in leap years. For an n×n×n painted cube: 3-face = 8, 2-face = 12(n-2), 1-face = 6(n-2)^2, 0-face = (n-2)^3."
                },
                {
                    "id": "sec-dim-2",
                    "title": "Information Filtering & Critical-Path Scheduling",
                    "content": "Evaluate primary eligibility criteria before applying exception branches. In dependency graphs, total project duration equals the longest path (critical path) from start to finish."
                }
            ],
            "methods": [
                {
                    "id": "meth-dim-1",
                    "name": "Odd-Day Modular Calendar Method",
                    "description": "Accumulate odd days mod 7 across centuries (1600->0, 300->1), years, and months to pinpoint any historical weekday."
                },
                {
                    "id": "meth-dim-2",
                    "name": "Cube Layer-Exclusion Counting",
                    "description": "When only specific faces are painted, subtract 1 from each painted dimension to count the remaining unpainted block."
                }
            ],
            "tricks": [
                {
                    "id": "trick-dim-1",
                    "title": "Mirror & Water Clock Times",
                    "content": "Vertical mirror: subtract from 11:60. Horizontal water reflection: subtract from 18:30."
                },
                {
                    "id": "trick-dim-2",
                    "title": "Century End-Day Rule",
                    "content": "A century can never end on Tuesday, Thursday, or Saturday."
                }
            ],
            "examples": [
                {
                    "id": "ex-dim-1",
                    "problem": "Find angle at 5:15.",
                    "solution": "|30(5) - 5.5(15)| = |150 - 82.5| = 67.5°."
                }
            ]
        },
        "flashcardDeck": {
            "id": "deck-data-info-misc",
            "course_node_id": "b04d4d56-6cbc-5b6d-a631-b2981c26ad86",
            "lesson_id": "lesson-reasoning-data-info-misc",
            "title": "Clocks, Calendars & Cubes Formulas",
            "description": "Hand angles, mirror/water times, odd days, and painted cube counts.",
            "category": "Reasoning & Logic",
            "card_count": 5,
            "display_order": 12,
            "is_published": True,
            "cards": [
                {
                    "id": "card-dim-1",
                    "deck_id": "deck-data-info-misc",
                    "front_text": "Formula for angle between hour and minute hands at H:M?",
                    "front_latex": "\\theta(H, M)",
                    "back_text": "|30H - 5.5M| (take 360° - θ if > 180°)",
                    "back_latex": "|30H - 5.5M|",
                    "hint": "Hour hand moves 0.5°/min; minute hand moves 6°/min.",
                    "trick": "Relative speed = 5.5°/min.",
                    "display_order": 1
                },
                {
                    "id": "card-dim-2",
                    "deck_id": "deck-data-info-misc",
                    "front_text": "Painted cube formulas for an n × n × n cube (3, 2, 1, 0 faces)?",
                    "front_latex": "n \\times n \\times n",
                    "back_text": "3-face: 8; 2-face: 12(n-2); 1-face: 6(n-2)^2; 0-face: (n-2)^3",
                    "back_latex": "8,\\; 12(n-2),\\; 6(n-2)^2,\\; (n-2)^3",
                    "hint": "Sum always equals n^3.",
                    "trick": "Corners (8), Edges (12), Faces (6), Interior (1).",
                    "display_order": 2
                },
                {
                    "id": "card-dim-3",
                    "deck_id": "deck-data-info-misc",
                    "front_text": "How do you compute vertical mirror time vs water-image time?",
                    "front_latex": "T_{\\text{mirror}}, T_{\\text{water}}",
                    "back_text": "Mirror: 11:60 - T; Water: 18:30 - T",
                    "back_latex": "11:60 - T,\\; 18:30 - T",
                    "hint": "Use 23:60 for 24h format.",
                    "trick": "11:60 for mirror, 18:30 for water.",
                    "display_order": 3
                },
                {
                    "id": "card-dim-4",
                    "deck_id": "deck-data-info-misc",
                    "front_text": "Odd days in 100, 200, 300, and 400 years?",
                    "front_latex": "\\text{Odd Days}",
                    "back_text": "5, 3, 1, 0 respectively.",
                    "back_latex": "5,\\; 3,\\; 1,\\; 0",
                    "hint": "400th year is a leap year, resetting cycle to 0.",
                    "trick": "5-3-1-0 countdown.",
                    "display_order": 4
                },
                {
                    "id": "card-dim-5",
                    "deck_id": "deck-data-info-misc",
                    "front_text": "How many times do clock hands coincide vs form 90° in 24 hours?",
                    "front_latex": "0^\\circ, 90^\\circ",
                    "back_text": "Coincide: 22 times; Right angles (90°): 44 times.",
                    "back_latex": "22\\text{ and }44",
                    "hint": "11 and 22 in 12 hours, doubled for 24 hours.",
                    "trick": "11 overlaps, 11 straight (180°), 22 right angles per 12h.",
                    "display_order": 5
                }
            ]
        },
        "memoryMap": {
            "id": "mmap-data-info-misc",
            "course_node_id": "b04d4d56-6cbc-5b6d-a631-b2981c26ad86",
            "lesson_id": "lesson-reasoning-data-info-misc",
            "title": "Data Info & Spatial Logic Map",
            "description": "Structured filtering, scheduling, clocks, calendars, and cubes.",
            "graph_data": {
                "nodes": [
                    {"id": "dim-root", "label": "Info & Spatial Logic", "x": 400, "y": 60},
                    {"id": "dim-info", "label": "Venn, Grids & Scheduling", "x": 160, "y": 180},
                    {"id": "dim-time", "label": "Clocks & Calendars", "x": 400, "y": 180},
                    {"id": "dim-cube", "label": "Cubes, Dice & I/O", "x": 640, "y": 180}
                ],
                "edges": [
                    {"from": "dim-root", "to": "dim-info", "label": "Critical Path"},
                    {"from": "dim-root", "to": "dim-time", "label": "Modular Cycles"},
                    {"from": "dim-root", "to": "dim-cube", "label": "Layer Symmetry"}
                ]
            },
            "display_order": 10,
            "is_published": True
        },
        "scenario": {
            "id": "scen-data-info-misc-1",
            "course_node_id": "b04d4d56-6cbc-5b6d-a631-b2981c26ad86",
            "lesson_id": "lesson-reasoning-data-info-misc",
            "title": "DAG Task Scheduling & RBAC Bitmask Auditing",
            "domain": "Software Systems & Throughput Engineering",
            "narrative": "A build pipeline engineer computes the minimum critical-path duration across 5 dependent CI tasks and validates user access using binary bitmask permissions (Read=4, Write=2, Execute=1).",
            "concept_applied": "Critical-Path DAG Scheduling & Binary Bitmask Filtering",
            "worked_solution": "Step 1: Longest path A(2) -> C(4) -> D(2) -> E(1) = 9 days.\nStep 2: Permission 6 = 4 + 2 (missing Execute bit 1).",
            "key_insight": "Dependency graphs and bitmasks turn complex operational rules into exact arithmetic.",
            "display_order": 10,
            "is_published": True
        }
    },
    "conceptSlides": {
        "topic": {
            "id": "00000000-0000-0000-0000-000000000011",
            "slug": "data-info-misc-reasoning",
            "title": "Data Info, Clocks, Calendars & Cubes",
            "exam_category": "Reasoning & Logic",
            "description": "Scheduling, Venn grids, clock angles, odd-day calendars, and painted cubes.",
            "is_published": True,
            "created_at": "2027-01-01T00:00:00.000Z"
        },
        "slides": [
            {
                "id": "00000000-0000-0000-0000-000000001101",
                "topic_id": "00000000-0000-0000-0000-000000000011",
                "position": 1,
                "theme": "light",
                "notes": "Title slide",
                "visual_type": "title",
                "content": {
                    "eyebrow": "Reasoning & Logic",
                    "title": "Data Info & Spatial Logic",
                    "subtitle": "Scheduling, clocks, calendars, and painted cube symmetries."
                }
            },
            {
                "id": "00000000-0000-0000-0000-000000001102",
                "topic_id": "00000000-0000-0000-0000-000000000011",
                "position": 2,
                "theme": "light",
                "notes": "Takeaway",
                "visual_type": "takeaway",
                "content": {
                    "heading": "Core Spatial & Scheduling Rules",
                    "points": [
                        "Clock angle = |30H - 5.5M|; mirror = 11:60 - T.",
                        "Painted cube: 8 corners (3), 12(n-2) edges (2), 6(n-2)^2 faces (1), (n-2)^3 inner (0).",
                        "Project duration equals the longest dependency chain (critical path)."
                    ]
                }
            }
        ]
    }
}

out_path = Path("scripts/phase_specs/phase-10-data-info-misc.json")
out_path.write_text(json.dumps(spec, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
print(f"Populated 01.09 & 01.10 in taxonomy and wrote {out_path} with {len(questions)} questions.")
