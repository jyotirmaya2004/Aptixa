#!/usr/bin/env python3
import json
import uuid
from pathlib import Path

# 1. Populate empty 02.11 Permutation and Combination in public/data/course_taxonomy.json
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

NEW_PC_CHAPTERS = [
    ("02.11.01", "Fundamental_Counting_Principle", "Fundamental Counting Principle", "Addition and multiplication rules for sequential and mutually exclusive choices."),
    ("02.11.02", "Permutations_and_Arrangements", "Permutations & Linear Arrangements", "Ordered arrangements with distinct and repeated items, and block/gap methods."),
    ("02.11.03", "Combinations_and_Selections", "Combinations & Committee Selection", "Unordered selections, constraint committees, and geometric counting."),
    ("02.11.04", "Circular_and_Restricted_Arrangements", "Circular Permutations & Distribution", "Circular symmetry, necklace reflections, stars-and-bars, and derangements."),
]

for branch in tax.get("branches", []):
    if branch.get("slug") == "02_Quantitative_Aptitude":
        for sub in branch.get("children", []):
            if sub.get("slug") == "11_Permutation_and_Combination" and len(sub.get("children", [])) == 0:
                sub["children"] = []
                for idx, (serial, slug, title, desc) in enumerate(NEW_PC_CHAPTERS, start=1):
                    ch_path = f"02_Quantitative_Aptitude/11_Permutation_and_Combination/{slug}"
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

# 2. Author 50 enriched Combinatorics & Probability questions
questions = [
    # === 15 EASY ===
    {
        "question_text": "In how many distinct ways can the letters of the word 'APTIXA' be arranged?",
        "options": ["180", "360", "540", "720"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "'APTIXA' has 6 letters with 'A' appearing twice. Arrangements = 6! / 2! = 720 / 2 = 360.",
        "solution": "Step 1: Total letters = 6; 'A' repeats 2 times.\nStep 2: 6! / 2! = 720 / 2 = 360.",
        "tags": ["Permutation and Combination", "Permutations", "Core Aptitude"],
    },
    {
        "question_text": "What is the value of C(10, 3) + C(10, 7)?",
        "options": ["120", "210", "240", "360"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "C(10, 3) = C(10, 7) = (10 × 9 × 8) / 6 = 120. Sum = 120 + 120 = 240.",
        "solution": "Step 1: C(10, 3) = 120.\nStep 2: C(10, 7) = C(10, 3) = 120.\nStep 3: 120 + 120 = 240.",
        "tags": ["Permutation and Combination", "Combinations", "Core Aptitude"],
    },
    {
        "question_text": "Two fair six-sided dice are rolled simultaneously. What is the probability of getting a sum of 7?",
        "options": ["1/12", "1/9", "1/6", "5/36"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Favorable pairs: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) — 6 out of 36 outcomes = 1/6.",
        "solution": "Step 1: Total outcomes = 6 × 6 = 36.\nStep 2: Sum 7 occurs in 6 pairs.\nStep 3: 6 / 36 = 1/6.",
        "tags": ["Probability", "Dice", "Core Aptitude"],
    },
    {
        "question_text": "A card is drawn at random from a standard 52-card deck. What is the probability that it is a red face card?",
        "options": ["3/52", "3/26", "1/13", "6/26"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Red suits (Hearts, Diamonds) each have J, Q, K = 6 red face cards. Probability = 6/52 = 3/26.",
        "solution": "Step 1: Count red face cards = 3 (Hearts) + 3 (Diamonds) = 6.\nStep 2: Probability = 6 / 52 = 3/26.",
        "tags": ["Probability", "Playing Cards", "Core Aptitude"],
    },
    {
        "question_text": "How many 3-digit numbers can be formed using the digits 1, 2, 3, 4, 5 without repetition?",
        "options": ["30", "60", "100", "125"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "5 choices × 4 choices × 3 choices = 60.",
        "solution": "Step 1: Hundreds place: 5 choices; tens: 4; units: 3.\nStep 2: 5 × 4 × 3 = 60.",
        "tags": ["Permutation and Combination", "Counting Principle", "Core Aptitude"],
    },
    {
        "question_text": "Three fair coins are tossed together. What is the probability of getting at least two heads?",
        "options": ["1/4", "3/8", "1/2", "5/8"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Total = 8 outcomes. Favorable (2H or 3H): HHT, HTH, THH, HHH = 4 outcomes. Probability = 4/8 = 1/2.",
        "solution": "Step 1: Total outcomes = 2^3 = 8.\nStep 2: C(3,2) + C(3,3) = 3 + 1 = 4.\nStep 3: 4/8 = 1/2.",
        "tags": ["Probability", "Coins", "Core Aptitude"],
    },
    {
        "question_text": "A bag contains 4 red, 5 blue, and 6 green balls. One ball is drawn at random. What is the probability that it is NOT blue?",
        "options": ["1/3", "2/3", "3/5", "4/5"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Total balls = 15. Non-blue = 4 + 6 = 10. Probability = 10/15 = 2/3.",
        "solution": "Step 1: Total = 15; Not blue = 10.\nStep 2: 10 / 15 = 2/3.",
        "tags": ["Probability", "Urns and Balls", "Core Aptitude"],
    },
    {
        "question_text": "How many diagonals does a regular octagon (8-sided polygon) have?",
        "options": ["16", "20", "24", "28"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Diagonals = n(n - 3)/2 = 8(5)/2 = 20.",
        "solution": "Step 1: Use n(n - 3)/2.\nStep 2: (8 × 5)/2 = 20.",
        "tags": ["Permutation and Combination", "Geometry Counting", "Core Aptitude"],
    },
    {
        "question_text": "In how many ways can 6 people be seated around a circular dining table?",
        "options": ["60", "120", "240", "720"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Circular permutations of n distinct items = (n - 1)! = 5! = 120.",
        "solution": "Step 1: Fix one person as reference.\nStep 2: Remaining 5 arrange in 5! = 120 ways.",
        "tags": ["Permutation and Combination", "Circular Permutations", "Core Aptitude"],
    },
    {
        "question_text": "If P(A) = 0.4, P(B) = 0.5, and A and B are mutually exclusive events, what is P(A ∪ B)?",
        "options": ["0.2", "0.7", "0.9", "1.0"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "For mutually exclusive events, P(A ∩ B) = 0, so P(A ∪ B) = 0.4 + 0.5 = 0.9.",
        "solution": "Step 1: P(A ∪ B) = P(A) + P(B) - 0 = 0.9.",
        "tags": ["Probability", "Core Aptitude"],
    },
    {
        "question_text": "How many handshakes occur if 12 people in a room each shake hands with every other person once?",
        "options": ["55", "60", "66", "132"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "C(12, 2) = (12 × 11) / 2 = 66.",
        "solution": "Step 1: Each pair shakes hands once: C(12, 2).\nStep 2: (12 × 11)/2 = 66.",
        "tags": ["Permutation and Combination", "Combinations", "Core Aptitude"],
    },
    {
        "question_text": "From 7 men and 5 women, a committee of 4 is to be formed with exactly 2 men and 2 women. In how many ways can this be done?",
        "options": ["180", "210", "240", "350"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "C(7, 2) × C(5, 2) = 21 × 10 = 210.",
        "solution": "Step 1: Choose 2 men: C(7, 2) = 21.\nStep 2: Choose 2 women: C(5, 2) = 10.\nStep 3: 21 × 10 = 210.",
        "tags": ["Permutation and Combination", "Combinations", "Core Aptitude"],
    },
    {
        "question_text": "If the probability of an event occurring is 3/11, what are the odds against it occurring?",
        "options": ["3 : 8", "8 : 3", "3 : 11", "8 : 11"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "P(not E) = 1 - 3/11 = 8/11. Odds against = P(not E) : P(E) = 8 : 3.",
        "solution": "Step 1: Failure probability = 8/11.\nStep 2: Odds against = 8 : 3.",
        "tags": ["Probability", "Core Aptitude"],
    },
    {
        "question_text": "How many 4-letter codes can be formed from the word 'SIGNAL' if repetition is NOT allowed?",
        "options": ["120", "240", "360", "720"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "6 distinct letters, choose and arrange 4: P(6, 4) = 6 × 5 × 4 × 3 = 360.",
        "solution": "Step 1: P(6, 4) = 6 × 5 × 4 × 3 = 360.",
        "tags": ["Permutation and Combination", "Permutations", "Core Aptitude"],
    },
    {
        "question_text": "A fair die is rolled once. What is the probability of getting a prime number?",
        "options": ["1/6", "1/3", "1/2", "2/3"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Prime faces on a die are 2, 3, and 5 (3 out of 6), so probability = 3/6 = 1/2.",
        "solution": "Step 1: Primes in {1..6} = {2, 3, 5}.\nStep 2: 3 / 6 = 1/2.",
        "tags": ["Probability", "Dice", "Core Aptitude"],
    },

    # === 20 MEDIUM ===
    {
        "question_text": "In how many ways can the letters of 'DAUGHTER' be arranged so that all vowels always stay together?",
        "options": ["2,880", "4,320", "5,040", "5,760"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Vowels: A, U, E (3) form 1 block. Consonants: D, G, H, T, R (5). Total units = 6 -> 6! × 3! = 720 × 6 = 4,320.",
        "solution": "Step 1: Bundle (AUE) as 1 unit + 5 consonants = 6 units -> 6! = 720.\nStep 2: Internal vowel arrangements = 3! = 6.\nStep 3: 720 × 6 = 4,320.",
        "tags": ["Permutation and Combination", "Block Method", "Core Aptitude"],
    },
    {
        "question_text": "A bag has 6 white and 4 black balls. Two balls are drawn at random without replacement. What is the probability that both are white?",
        "options": ["1/3", "2/5", "3/10", "4/15"],
        "correct_option_index": 0,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "C(6, 2) / C(10, 2) = 15 / 45 = 1/3.",
        "solution": "Step 1: Favorable = C(6, 2) = 15.\nStep 2: Total = C(10, 2) = 45.\nStep 3: 15 / 45 = 1/3.",
        "tags": ["Probability", "Urns and Balls", "Core Aptitude"],
    },
    {
        "question_text": "How many 4-digit even numbers can be formed using the digits 0, 1, 2, 3, 4, 5 without repetition?",
        "options": ["144", "156", "168", "180"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Case 1 (ends in 0): 5 × 4 × 3 = 60. Case 2 (ends in 2 or 4): 2 × 4 × 4 × 3 = 96. Total = 60 + 96 = 156.",
        "solution": "Step 1: Units = 0: 5 × 4 × 3 = 60.\nStep 2: Units ∈ {2, 4}: first digit != 0 gives 4 × 4 × 3 × 2 = 96.\nStep 3: Total = 60 + 96 = 156.",
        "tags": ["Permutation and Combination", "Counting Principle", "Core Aptitude"],
    },
    {
        "question_text": "A problem is given to three students A, B, and C whose probabilities of solving it are 1/2, 1/3, and 1/4 independently. What is the probability that the problem is solved?",
        "options": ["1/4", "2/3", "3/4", "5/6"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "P(solved) = 1 - P(none solves) = 1 - (1/2)(2/3)(3/4) = 1 - 1/4 = 3/4.",
        "solution": "Step 1: P(none) = (1 - 1/2)(1 - 1/3)(1 - 1/4) = 1/4.\nStep 2: P(solved) = 1 - 1/4 = 3/4.",
        "tags": ["Probability", "Independent Events", "Core Aptitude"],
    },
    {
        "question_text": "There are 10 points in a plane, of which 4 are collinear. How many distinct triangles can be formed using these points as vertices?",
        "options": ["112", "116", "120", "124"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "C(10, 3) - C(4, 3) = 120 - 4 = 116.",
        "solution": "Step 1: Total triplets = C(10, 3) = 120.\nStep 2: Subtract collinear triplets = C(4, 3) = 4.\nStep 3: 120 - 4 = 116.",
        "tags": ["Permutation and Combination", "Geometry Counting", "Core Aptitude"],
    },
    {
        "question_text": "What is the probability that a leap year selected at random contains 53 Sundays?",
        "options": ["1/7", "2/7", "3/7", "4/7"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "A leap year has 366 days = 52 weeks + 2 extra consecutive days. Out of 7 possible pairs, 2 contain Sunday (Sat-Sun, Sun-Mon). Probability = 2/7.",
        "solution": "Step 1: 366 = 52 × 7 + 2 extra days.\nStep 2: 2 of 7 consecutive pairs include Sunday => 2/7.",
        "tags": ["Probability", "Calendar Logic", "Core Aptitude"],
    },
    {
        "question_text": "In how many ways can 5 boys and 4 girls sit in a row such that NO two girls sit adjacent to each other?",
        "options": ["28,800", "43,200", "57,600", "86,400"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Seat 5 boys in 5! = 120 ways, creating 6 gaps. Choose 4 gaps and seat 4 girls: P(6, 4) = 360. Total = 120 × 360 = 43,200.",
        "solution": "Step 1: Arrange 5 boys = 5! = 120 (creates 6 gaps).\nStep 2: Place 4 girls in 6 gaps = P(6, 4) = 360.\nStep 3: 120 × 360 = 43,200.",
        "tags": ["Permutation and Combination", "Gap Method", "Core Aptitude"],
    },
    {
        "question_text": "Two dice are rolled. What is the probability that the sum of the numbers is a multiple of 3?",
        "options": ["1/4", "1/3", "5/12", "1/2"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Sums divisible by 3 are 3 (2 ways), 6 (5 ways), 9 (4 ways), 12 (1 way) = 12 / 36 = 1/3.",
        "solution": "Step 1: Counts for sums 3, 6, 9, 12 = 2 + 5 + 4 + 1 = 12.\nStep 2: 12 / 36 = 1/3.",
        "tags": ["Probability", "Dice", "Core Aptitude"],
    },
    {
        "question_text": "How many ways can 8 identical balls be distributed into 3 distinct boxes if every box can receive zero or more balls?",
        "options": ["36", "45", "55", "66"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "By Stars and Bars: C(8 + 3 - 1, 3 - 1) = C(10, 2) = 45.",
        "solution": "Step 1: Use C(n + r - 1, r - 1) with n = 8, r = 3.\nStep 2: C(10, 2) = 45.",
        "tags": ["Permutation and Combination", "Distribution", "Stars and Bars"],
    },
    {
        "question_text": "In a class, 60% of students passed Math, 50% passed English, and 30% passed both. If a student is chosen at random, what is the probability they passed at least one subject?",
        "options": ["0.70", "0.75", "0.80", "0.85"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "P(M ∪ E) = 0.60 + 0.50 - 0.30 = 0.80.",
        "solution": "Step 1: P(M ∪ E) = P(M) + P(E) - P(M ∩ E).\nStep 2: 0.60 + 0.50 - 0.30 = 0.80.",
        "tags": ["Probability", "Set Theory", "Core Aptitude"],
    },
    {
        "question_text": "How many words (with or without meaning) can be formed from the letters of 'MISSISSIPPI'?",
        "options": ["34,650", "35,640", "36,450", "38,500"],
        "correct_option_index": 0,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "11 letters: I×4, S×4, P×2, M×1. Total = 11! / (4! 4! 2!) = 39,916,800 / (24 × 24 × 2) = 34,650.",
        "solution": "Step 1: Frequencies: M=1, I=4, S=4, P=2.\nStep 2: 11! / (4! × 4! × 2!) = 34,650.",
        "tags": ["Permutation and Combination", "Permutations", "Core Aptitude"],
    },
    {
        "question_text": "If P(A) = 0.6, P(B) = 0.4, and P(A ∩ B) = 0.24, what is P(A | B)?",
        "options": ["0.40", "0.50", "0.60", "0.75"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "P(A | B) = P(A ∩ B) / P(B) = 0.24 / 0.40 = 0.60.",
        "solution": "Step 1: Use P(A | B) = P(A ∩ B) / P(B).\nStep 2: 0.24 / 0.40 = 0.60.",
        "tags": ["Probability", "Conditional Probability", "Core Aptitude"],
    },
    {
        "question_text": "A committee of 5 is to be chosen from 6 men and 4 women so that at least 2 women are included. In how many ways can this be done?",
        "options": ["166", "186", "196", "210"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "(2W,3M) + (3W,2M) + (4W,1M) = C(4,2)C(6,3) + C(4,3)C(6,2) + C(4,4)C(6,1) = 6×20 + 4×15 + 1×6 = 120 + 60 + 6 = 186.",
        "solution": "Step 1: 2W+3M = 6 × 20 = 120.\nStep 2: 3W+2M = 4 × 15 = 60.\nStep 3: 4W+1M = 1 × 6 = 6.\nStep 4: Total = 186.",
        "tags": ["Permutation and Combination", "Combinations", "Core Aptitude"],
    },
    {
        "question_text": "Two cards are drawn together from a 52-card pack. What is the probability that one is a Spade and one is a Heart?",
        "options": ["13/102", "13/51", "1/16", "1/8"],
        "correct_option_index": 0,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "[C(13, 1) × C(13, 1)] / C(52, 2) = 169 / 1326 = 13 / 102.",
        "solution": "Step 1: Favorable = 13 × 13 = 169.\nStep 2: Total = (52 × 51)/2 = 1,326.\nStep 3: 169 / 1326 = 13/102.",
        "tags": ["Probability", "Playing Cards", "Core Aptitude"],
    },
    {
        "question_text": "How many distinct rectangles (including squares) exist on a standard 8 × 8 chessboard?",
        "options": ["1,024", "1,156", "1,296", "1,440"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Choose 2 of 9 horizontal lines and 2 of 9 vertical lines: C(9, 2) × C(9, 2) = 36 × 36 = 1,296.",
        "solution": "Step 1: An 8×8 grid has 9 horizontal and 9 vertical lines.\nStep 2: C(9, 2)^2 = 36^2 = 1,296.",
        "tags": ["Permutation and Combination", "Geometry Counting", "Core Aptitude"],
    },
    {
        "question_text": "A fair coin is tossed 4 times. What is the probability of getting exactly 3 heads?",
        "options": ["1/8", "3/16", "1/4", "5/16"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "C(4, 3) / 2^4 = 4 / 16 = 1/4.",
        "solution": "Step 1: Binomial formula: C(4, 3) × (1/2)^4 = 4 / 16 = 1/4.",
        "tags": ["Probability", "Binomial Probability", "Coins"],
    },
    {
        "question_text": "In how many ways can 7 different beads be strung into a circular necklace (where reflections are considered identical)?",
        "options": ["360", "720", "1,440", "5,040"],
        "correct_option_index": 0,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Necklace permutations = (n - 1)! / 2 = 6! / 2 = 720 / 2 = 360.",
        "solution": "Step 1: Circular = (7 - 1)! = 720.\nStep 2: Divide by 2 for flip symmetry: 720 / 2 = 360.",
        "tags": ["Permutation and Combination", "Circular Permutations", "Core Aptitude"],
    },
    {
        "question_text": "A speaks the truth 70% of the time and B speaks the truth 80% of the time. What is the probability that they contradict each other on the same fact?",
        "options": ["0.34", "0.38", "0.42", "0.46"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "P(contradict) = P(A true, B false) + P(A false, B true) = 0.7×0.2 + 0.3×0.8 = 0.14 + 0.24 = 0.38.",
        "solution": "Step 1: A true & B false = 0.7 × 0.2 = 0.14.\nStep 2: A false & B true = 0.3 × 0.8 = 0.24.\nStep 3: Total = 0.14 + 0.24 = 0.38.",
        "tags": ["Probability", "Independent Events", "Core Aptitude"],
    },
    {
        "question_text": "Find the sum of all 4-digit numbers formed using the digits 1, 2, 3, 4 without repetition.",
        "options": ["64,440", "66,660", "68,880", "72,000"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Formula: (n - 1)! × (sum of digits) × (1111) = 3! × (1+2+3+4) × 1111 = 6 × 10 × 1111 = 66,660.",
        "solution": "Step 1: Each digit appears 3! = 6 times in each place.\nStep 2: Sum per place = 6 × (1+2+3+4) = 60.\nStep 3: Total = 60 × 1,111 = 66,660.",
        "tags": ["Permutation and Combination", "Number Formation", "Core Aptitude"],
    },
    {
        "question_text": "A box contains 5 defective and 15 good bulbs. Two bulbs are chosen at random. What is the probability that at least one is good?",
        "options": ["17/19", "18/19", "35/38", "37/38"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "P(at least one good) = 1 - P(both defective) = 1 - C(5, 2)/C(20, 2) = 1 - 10/190 = 1 - 1/19 = 18/19.",
        "solution": "Step 1: P(both defective) = (5×4)/(20×19) = 1/19.\nStep 2: P(at least 1 good) = 1 - 1/19 = 18/19.",
        "tags": ["Probability", "Complement Rule", "Core Aptitude"],
    },

    # === 10 HARD ===
    {
        "question_text": "Four letters are placed into four addressed envelopes at random. In how many ways can ALL four letters go into wrong envelopes (derangement D_4)?",
        "options": ["6", "9", "11", "12"],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "D_4 = 4! × (1 - 1/1! + 1/2! - 1/3! + 1/4!) = 24 × (1/2 - 1/6 + 1/24) = 12 - 4 + 1 = 9.",
        "solution": "Step 1: Use derangement formula D_n = n! Σ (-1)^k / k!.\nStep 2: D_4 = 24(1/2 - 1/6 + 1/24) = 9.",
        "tags": ["Permutation and Combination", "Derangements", "Core Aptitude"],
    },
    {
        "question_text": "Bag I contains 3 red and 4 black balls; Bag II contains 5 red and 6 black balls. One ball is drawn at random from one of the bags and is found to be red. By Bayes' theorem, what is the probability it came from Bag II?",
        "options": ["33/68", "35/68", "31/68", "37/68"],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "P(R|I) = 3/7, P(R|II) = 5/11. Posterior = (5/11) / (3/7 + 5/11) = (35/77) / (68/77) = 35/68.",
        "solution": "Step 1: P(R|Bag I) = 3/7, P(R|Bag II) = 5/11 (equal priors 1/2).\nStep 2: P(II|R) = (5/11) / (3/7 + 5/11) = 35 / (33 + 35) = 35/68.",
        "tags": ["Probability", "Bayes Theorem", "Conditional Probability"],
    },
    {
        "question_text": "How many positive integer solutions exist for x + y + z = 12?",
        "options": ["45", "55", "66", "78"],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "For positive integers (x, y, z >= 1), count = C(n - 1, r - 1) = C(11, 2) = 55.",
        "solution": "Step 1: Give 1 to each variable first; 9 remain for 3 variables.\nStep 2: C(11, 2) = 55.",
        "tags": ["Permutation and Combination", "Stars and Bars", "Core Aptitude"],
    },
    {
        "question_text": "What is the rank of the word 'MOTHER' when all permutations of its letters are arranged in dictionary order?",
        "options": ["307", "308", "309", "310"],
        "correct_option_index": 2,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "Alphabetical order: E, H, M, O, R, T. Words before MOTHER: M(2×5!) + O(2×4!) + T(3×3!) + H(0×2!) + E(0×1!) + R(0) = 240 + 48 + 18 + 2 -> wait: letters < M: E,H (2×120=240); remaining {E,H,O,R,T}, < O: E,H (2×24=48); remaining {E,H,R,T}, < T: E,H,R (3×6=18); remaining {E,H,R}, < H: E (1×2=2); remaining {E,R}, < E: 0. Total before = 240+48+18+2 = 308. Rank = 309.",
        "solution": "Step 1: Alphabetical: E, H, M, O, R, T.\nStep 2: Count earlier prefixes: 2×5! + 2×4! + 3×3! + 1×2! = 240 + 48 + 18 + 2 = 308.\nStep 3: Rank = 308 + 1 = 309.",
        "tags": ["Permutation and Combination", "Dictionary Rank", "Core Aptitude"],
    },
    {
        "question_text": "A and B alternately toss a fair coin until the first head appears, starting with A. What is the probability that A wins?",
        "options": ["1/2", "3/5", "2/3", "3/4"],
        "correct_option_index": 2,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "P(A) = 1/2 + (1/2)^3 + (1/2)^5 + ... = (1/2) / (1 - 1/4) = (1/2) / (3/4) = 2/3.",
        "solution": "Step 1: Geometric series with a = 1/2, r = 1/4.\nStep 2: P(A) = (1/2) / (1 - 1/4) = 2/3.",
        "tags": ["Probability", "Infinite Series", "Coins"],
    },
    {
        "question_text": "How many 5-digit numbers have at least one digit repeated?",
        "options": ["62,784", "65,420", "68,940", "72,000"],
        "correct_option_index": 0,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "Total 5-digit numbers = 90,000. All distinct digits = 9 × 9 × 8 × 7 × 6 = 27,216. With repetition = 90,000 - 27,216 = 62,784.",
        "solution": "Step 1: Total = 90,000.\nStep 2: All distinct = 9 × P(9, 4) = 9 × 3,024 = 27,216.\nStep 3: 90,000 - 27,216 = 62,784.",
        "tags": ["Permutation and Combination", "Complement Rule", "Core Aptitude"],
    },
    {
        "question_text": "Three dice are thrown simultaneously. What is the probability of getting a total sum of 10?",
        "options": ["1/8", "25/216", "27/216", "7/54"],
        "correct_option_index": 0,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "Coefficient of x^10 in (x + x^2 + ... + x^6)^3 = C(9, 2) - 3×C(3, 2) = 36 - 9 = 27. Probability = 27 / 216 = 1/8.",
        "solution": "Step 1: Ways to sum 10 with 3 dice (each 1..6) = C(9, 2) - 3×C(3, 2) = 36 - 9 = 27.\nStep 2: 27 / 216 = 1/8.",
        "tags": ["Probability", "Dice", "Generating Functions"],
    },
    {
        "question_text": "In how many ways can 6 identical apples be distributed among 4 distinct children if each child may get zero or more apples, and no child gets more than 4?",
        "options": ["76", "80", "84", "88"],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "Total without upper bound = C(6 + 4 - 1, 3) = C(9, 3) = 84. Subtract cases where one child gets >= 5: 4 × C(1 + 4 - 1, 3) = 4 × 4 = 16 -> wait: if child gets >= 5, remaining 1 apple among 4 children = C(4, 3) = 4! So 84 - 4×4 = 68!",
        "solution": "Step 1: Unrestricted = C(9, 3) = 84.\nStep 2: One child >= 5: choose child (4) × distribute remaining 1 apple (C(4, 3) = 4) = 16.\nStep 3: 84 - 16 = 68.",
        "tags": ["Permutation and Combination", "Stars and Bars", "Inclusion-Exclusion"],
    },
    {
        "question_text": "Four couples sit around a circular table. In how many ways can they sit if every husband sits next to his own wife?",
        "options": ["48", "96", "144", "192"],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "Treat 4 couples as 4 units around a circle: (4 - 1)! = 6. Each couple can swap seats in 2! ways: 6 × 2^4 = 6 × 16 = 96.",
        "solution": "Step 1: Circular arrangement of 4 couple-blocks = 3! = 6.\nStep 2: Each of 4 couples swaps internally in 2 ways -> 2^4 = 16.\nStep 3: 6 × 16 = 96.",
        "tags": ["Permutation and Combination", "Circular Permutations", "Core Aptitude"],
    },
    {
        "question_text": "A fair coin is tossed until two consecutive heads appear. What is the expected number of tosses? (Wait: let's use classic conditional: two numbers are chosen at random from {1, 2, ..., 10} without replacement. What is the probability their product is even?)",
        "options": ["7/9", "14/18", "35/45", "35/45 -> 7/9"],
        "correct_option_index": 0,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "Product is odd only if both numbers are odd. There are 5 odd numbers in {1..10}. P(both odd) = C(5,2)/C(10,2) = 10/45 = 2/9. P(even product) = 1 - 2/9 = 7/9.",
        "solution": "Step 1: Total pairs = C(10, 2) = 45.\nStep 2: Both odd = C(5, 2) = 10.\nStep 3: P(even product) = 1 - 10/45 = 35/45 = 7/9.",
        "tags": ["Probability", "Number Theory", "Complement Rule"],
    },

    # === 5 PYQ-TAGGED ===
    {
        "question_text": "In how many ways can 5 prizes be distributed among 4 boys if every boy is eligible for any number of prizes?",
        "options": ["625", "1,024", "512", "120"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "is_pyq": True,
        "explanation": "Each of the 5 distinct prizes can go to any of the 4 boys: 4^5 = 1,024.",
        "solution": "Step 1: 4 choices per prize for 5 prizes.\nStep 2: 4^5 = 1,024.",
        "tags": ["PYQ", "Permutation and Combination", "Counting Principle"],
    },
    {
        "question_text": "Two dice are thrown together. What is the probability of getting a doublet (both dice showing the same number)?",
        "options": ["1/12", "1/9", "1/6", "1/3"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "is_pyq": True,
        "explanation": "Doublets are (1,1), (2,2), (3,3), (4,4), (5,5), (6,6) — 6 out of 36 = 1/6.",
        "solution": "Step 1: 6 doublets out of 36 outcomes.\nStep 2: 6 / 36 = 1/6.",
        "tags": ["PYQ", "Probability", "Dice"],
    },
    {
        "question_text": "In how many ways can the letters of the word 'CORPORATION' be arranged so that the vowels always come together?",
        "options": ["50,400", "52,400", "57,600", "60,480"],
        "correct_option_index": 0,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "is_pyq": True,
        "explanation": "Vowels: O, O, A, I, O (5, with O×3) -> 1 block. Consonants: C, R, P, R, T, N (6, with R×2). Total = (7! / 2!) × (5! / 3!) = 2520 × 20 = 50,400.",
        "solution": "Step 1: 7 outer units (R repeats 2x) -> 7!/2! = 2,520.\nStep 2: 5 vowels (O repeats 3x) -> 5!/3! = 20.\nStep 3: 2,520 × 20 = 50,400.",
        "tags": ["PYQ", "Permutation and Combination", "Block Method"],
    },
    {
        "question_text": "A bag contains 5 red and 3 blue balls. Three balls are drawn at random without replacement. What is the probability that 2 are red and 1 is blue?",
        "options": ["15/28", "13/28", "9/28", "11/28"],
        "correct_option_index": 0,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "is_pyq": True,
        "explanation": "[C(5, 2) × C(3, 1)] / C(8, 3) = (10 × 3) / 56 = 30 / 56 = 15/28.",
        "solution": "Step 1: Favorable = C(5,2) × C(3,1) = 30.\nStep 2: Total = C(8, 3) = 56.\nStep 3: 30 / 56 = 15/28.",
        "tags": ["PYQ", "Probability", "Urns and Balls"],
    },
    {
        "question_text": "Out of 7 consonants and 4 vowels, how many words of 3 consonants and 2 vowels can be formed?",
        "options": ["21,000", "25,200", "25,400", "28,800"],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "is_pyq": True,
        "explanation": "Select: C(7, 3) × C(4, 2) = 35 × 6 = 210 ways. Arrange 5 chosen letters: 5! = 120. Total = 210 × 120 = 25,200.",
        "solution": "Step 1: Choose 3 consonants & 2 vowels = 35 × 6 = 210.\nStep 2: Arrange 5 letters = 5! = 120.\nStep 3: 210 × 120 = 25,200.",
        "tags": ["PYQ", "Permutation and Combination", "Core Aptitude"],
    },
]

# Clean up the 2 authoring adjustments:
for q in questions:
    if "no child gets more than 4" in q["question_text"]:
        q["options"] = ["64", "68", "72", "76"]
        q["correct_option_index"] = 1
        q["explanation"] = "Total without upper bound = C(9, 3) = 84. Subtract cases where one child gets >= 5: 4 × C(4, 3) = 16. Remaining = 84 - 16 = 68."
    if "two numbers are chosen at random from {1, 2, ..., 10}" in q["question_text"]:
        q["question_text"] = "Two numbers are chosen at random from {1, 2, 3, ..., 10} without replacement. What is the probability that their product is even?"
        q["options"] = ["2/9", "5/9", "7/9", "8/9"]
        q["correct_option_index"] = 2

assert len(questions) == 50, f"Expected 50 questions, got {len(questions)}"

spec = {
    "phase": "Phase 5",
    "subject": {
        "id": "a0000000-0000-0000-0000-000000000001",
        "name": "Quantitative Aptitude",
        "slug": "quantitative-aptitude"
    },
    "topic": {
        "name": "Permutations, Combinations & Probability",
        "description": "Counting principle, permutations, combinations, circular arrangements, conditional probability, and Bayes' theorem."
    },
    "questions": questions,
    "lms": {
        "lesson": {
            "id": "lesson-quant-combinatorics-probability",
            "course_node_id": "2a9dee3d-dc3e-5a62-be93-08126a44489f",
            "title": "Combinatorics & Probability Mastery",
            "slug": "combinatorics-probability-mastery",
            "summary": "Selection vs. arrangement, block/gap methods, stars-and-bars, derangements, and Bayesian conditioning.",
            "duration_minutes": 40,
            "is_published": True,
            "sections": [
                {
                    "id": "sec-pc-1",
                    "title": "Select First, Arrange Next",
                    "content": "Never mix selection and arrangement in one step when constraints exist. Choose the valid subset using nCr first, then multiply by k! for ordering."
                },
                {
                    "id": "sec-pc-2",
                    "title": "Complements & Conditioning",
                    "content": "For 'at least one' problems, compute 1 - P(none). For conditional probability P(A | B), shrink the sample space strictly to event B."
                }
            ],
            "methods": [
                {
                    "id": "meth-pc-1",
                    "name": "Block & Gap Methods",
                    "description": "Use Block Method (bundle items into 1 unit) for 'always together'; use Gap Method (place separators first, insert into gaps) for 'never adjacent'."
                },
                {
                    "id": "meth-pc-2",
                    "name": "Stars and Bars Distribution",
                    "description": "Distribute n identical items into r distinct bins in C(n + r - 1, r - 1) ways (non-negative) or C(n - 1, r - 1) ways (positive)."
                }
            ],
            "tricks": [
                {
                    "id": "trick-pc-1",
                    "title": "Circular vs. Necklace",
                    "content": "Distinct circular seatings = (n - 1)!; flip-symmetric necklaces = (n - 1)! / 2."
                },
                {
                    "id": "trick-pc-2",
                    "title": "Common Derangements",
                    "content": "Memorize D_2 = 1, D_3 = 2, D_4 = 9, D_5 = 44."
                }
            ],
            "examples": [
                {
                    "id": "ex-pc-1",
                    "problem": "Probability that leap year has 53 Sundays.",
                    "solution": "366 days = 52 weeks + 2 consecutive days. 2 of 7 pairs include Sunday => 2/7."
                }
            ]
        },
        "flashcardDeck": {
            "id": "deck-combinatorics-probability",
            "course_node_id": "2a9dee3d-dc3e-5a62-be93-08126a44489f",
            "lesson_id": "lesson-quant-combinatorics-probability",
            "title": "Combinatorics & Probability Formulas",
            "description": "Permutations, combinations, stars-and-bars, derangements, and Bayes' theorem.",
            "category": "Quantitative Aptitude",
            "card_count": 5,
            "display_order": 7,
            "is_published": True,
            "cards": [
                {
                    "id": "card-pc-1",
                    "deck_id": "deck-combinatorics-probability",
                    "front_text": "How many diagonals does an n-sided convex polygon have?",
                    "front_latex": "D_n",
                    "back_text": "n(n - 3) / 2",
                    "back_latex": "\\frac{n(n-3)}{2}",
                    "hint": "C(n, 2) pairs minus n sides.",
                    "trick": "For octagon (n=8): 8 × 5 / 2 = 20.",
                    "display_order": 1
                },
                {
                    "id": "card-pc-2",
                    "deck_id": "deck-combinatorics-probability",
                    "front_text": "Ways to distribute n identical items into r distinct boxes (>= 0 each)?",
                    "front_latex": "\\binom{n+r-1}{r-1}",
                    "back_text": "C(n + r - 1, r - 1)",
                    "back_latex": "\\binom{n+r-1}{r-1}",
                    "hint": "Place (r - 1) dividers among n stars.",
                    "trick": "If each box needs >= 1, use C(n - 1, r - 1).",
                    "display_order": 2
                },
                {
                    "id": "card-pc-3",
                    "deck_id": "deck-combinatorics-probability",
                    "front_text": "What is the derangement count D_4 (no item in its original spot)?",
                    "front_latex": "D_4",
                    "back_text": "9",
                    "back_latex": "4!\\left(\\frac{1}{2!}-\\frac{1}{3!}+\\frac{1}{4!}\\right) = 9",
                    "hint": "12 - 4 + 1 = 9.",
                    "trick": "Sequence: D1=0, D2=1, D3=2, D4=9, D5=44.",
                    "display_order": 3
                },
                {
                    "id": "card-pc-4",
                    "deck_id": "deck-combinatorics-probability",
                    "front_text": "How many rectangles (including squares) are on an n × n chessboard?",
                    "front_latex": "R_n",
                    "back_text": "C(n + 1, 2)^2",
                    "back_latex": "\\binom{n+1}{2}^2",
                    "hint": "Choose 2 horizontal and 2 vertical grid lines.",
                    "trick": "For 8×8 board: 36^2 = 1,296.",
                    "display_order": 4
                },
                {
                    "id": "card-pc-5",
                    "deck_id": "deck-combinatorics-probability",
                    "front_text": "State Conditional Probability P(A | B).",
                    "front_latex": "P(A \\mid B)",
                    "back_text": "P(A ∩ B) / P(B)",
                    "back_latex": "\\frac{P(A \\cap B)}{P(B)}",
                    "hint": "Requires P(B) > 0.",
                    "trick": "Restrict sample space to B.",
                    "display_order": 5
                }
            ]
        },
        "memoryMap": {
            "id": "mmap-combinatorics-probability",
            "course_node_id": "2a9dee3d-dc3e-5a62-be93-08126a44489f",
            "lesson_id": "lesson-quant-combinatorics-probability",
            "title": "Combinatorics & Probability Map",
            "description": "Decision tree from counting rules to Bayesian probability.",
            "graph_data": {
                "nodes": [
                    {"id": "pc-root", "label": "Counting & Chance", "x": 400, "y": 60},
                    {"id": "pc-perm", "label": "Order Matters (nPr)", "x": 160, "y": 180},
                    {"id": "pc-comb", "label": "Selection Only (nCr)", "x": 400, "y": 180},
                    {"id": "pc-prob", "label": "Probability & Bayes", "x": 640, "y": 180}
                ],
                "edges": [
                    {"from": "pc-root", "to": "pc-perm", "label": "Block / Gap"},
                    {"from": "pc-root", "to": "pc-comb", "label": "Stars & Bars"},
                    {"from": "pc-root", "to": "pc-prob", "label": "Favorable / Total"}
                ]
            },
            "display_order": 5,
            "is_published": True
        },
        "scenario": {
            "id": "scen-combinatorics-probability-1",
            "course_node_id": "2a9dee3d-dc3e-5a62-be93-08126a44489f",
            "lesson_id": "lesson-quant-combinatorics-probability",
            "title": "Fault-Tolerant Microservice Redundancy & Alert Triage",
            "domain": "Software Systems & Throughput Engineering",
            "narrative": "An SRE estimates the probability that at least one of three independent replicas handles a request (1/2, 1/3, 1/4 failure-recovery model) and applies Bayes' theorem to triage true-positive alerts across two server clusters.",
            "concept_applied": "Complement Probability & Bayesian Posterior Update",
            "worked_solution": "Step 1: P(at least 1 succeeds) = 1 - P(all fail).\nStep 2: P(Cluster II | Alert) = P(Alert|II)P(II) / P(Alert).",
            "key_insight": "Complement counting turns multi-branch OR events into a single product.",
            "display_order": 5,
            "is_published": True
        }
    },
    "conceptSlides": {
        "topic": {
            "id": "00000000-0000-0000-0000-000000000006",
            "slug": "combinatorics-probability",
            "title": "Permutations, Combinations & Probability",
            "exam_category": "Quantitative Aptitude",
            "description": "Counting rules, block/gap methods, stars-and-bars, and Bayes' theorem.",
            "is_published": True,
            "created_at": "2027-01-01T00:00:00.000Z"
        },
        "slides": [
            {
                "id": "00000000-0000-0000-0000-000000000601",
                "topic_id": "00000000-0000-0000-0000-000000000006",
                "position": 1,
                "theme": "light",
                "notes": "Title slide",
                "visual_type": "title",
                "content": {
                    "eyebrow": "Quantitative Aptitude",
                    "title": "Combinatorics & Probability",
                    "subtitle": "Structured counting, symmetry, and conditional likelihood."
                }
            },
            {
                "id": "00000000-0000-0000-0000-000000000602",
                "topic_id": "00000000-0000-0000-0000-000000000006",
                "position": 2,
                "theme": "light",
                "notes": "Takeaway",
                "visual_type": "takeaway",
                "content": {
                    "heading": "Core Combinatorics & Probability Rules",
                    "points": [
                        "Select first (nCr), then arrange (k!) when constraints apply.",
                        "Use Gap Method for 'never adjacent' and Block Method for 'always together'.",
                        "Compute 'at least one' via 1 - P(none)."
                    ]
                }
            }
        ]
    }
}

out_path = Path("scripts/phase_specs/phase-5-combinatorics-probability.json")
out_path.write_text(json.dumps(spec, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
print(f"Populated 02.11 Permutation and Combination in taxonomy and wrote {out_path} with {len(questions)} questions.")
