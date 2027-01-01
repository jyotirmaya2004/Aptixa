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
    ("05_Important_Facts", "Important Facts & High-Yield Points", "Essential decision frameworks and high-frequency facts."),
    ("06_Formulas_and_Rules", "Formulas & Rules", "Standard decision matrices, sufficiency rules, and shortcuts."),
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
    "07_Situational_Reasoning": [
        ("01.07.01", "Workplace_Judgment_and_Prioritization", "Workplace Judgment & Prioritization", "Eisenhower triage, SLA impact assessment, and constructive team resolution."),
        ("01.07.02", "Ethical_Dilemmas_and_Escalation", "Ethics, Compliance & Escalation", "Handling conflicts of interest, data privacy, and audit compliance."),
        ("01.07.03", "Crisis_and_Resource_Decision_Making", "Crisis & Resource Decision Making", "Managing production outages, tight deadlines, and stakeholder alignment."),
    ],
    "08_Quantitative_Reasoning": [
        ("01.08.01", "Data_Sufficiency_Reasoning", "Data Sufficiency Analysis", "Evaluating whether statements I and II uniquely determine an answer."),
        ("01.08.02", "Quantitative_Comparisons", "Quantitative Comparisons", "Comparing algebraic and numerical quantities under domain constraints."),
        ("01.08.03", "Logical_Word_Equations", "Logical Word Equations & Puzzles", "Translating multi-constraint word scenarios into deterministic equations."),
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
        "question_text": "You discover a minor bug in a non-critical UI tooltip 10 minutes before a major client demo, while a colleague needs help verifying the main payment flow. What should you do FIRST?",
        "options": [
            "Delay the demo to rewrite the tooltip component",
            "Prioritize verifying the critical payment flow and log the minor tooltip bug for post-demo fix",
            "Ignore both and wait for the client to notice",
            "Ask the client to reschedule for next week"
        ],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Critical-path functionality (payment flow) takes priority over cosmetic issues before a live demo.",
        "solution": "Step 1: Assess business impact: payment flow is critical; tooltip is cosmetic.\nStep 2: Secure the demo path first and track the minor issue.",
        "tags": ["Situational Reasoning", "Prioritization", "Core Logic"],
    },
    {
        "question_text": "Data Sufficiency: What is the value of integer x? Statement I: x^2 = 16. Statement II: x > 0.",
        "options": [
            "Statement I alone is sufficient",
            "Statement II alone is sufficient",
            "Both I and II together are required",
            "Even together they are not sufficient"
        ],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "I gives x = ±4 (not unique). II gives x > 0 (infinite). Together, x = +4 uniquely.",
        "solution": "Step 1: I alone => x ∈ {4, -4}.\nStep 2: II alone => x > 0.\nStep 3: Together => x = 4 uniquely.",
        "tags": ["Quantitative Reasoning", "Data Sufficiency", "Core Logic"],
    },
    {
        "question_text": "A teammate accidentally sends an internal pricing sheet to the wrong external client. What is the most responsible immediate action?",
        "options": [
            "Delete the sent email from your own inbox and say nothing",
            "Notify your manager and compliance/IT immediately to trigger recall/mitigation",
            "Blame the email system during the next team meeting",
            "Send a second email with a different client's pricing"
        ],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Prompt, transparent escalation enables immediate damage containment and compliance handling.",
        "solution": "Step 1: Data leaks require immediate escalation to management/security.\nStep 2: Hiding the mistake worsens compliance risk.",
        "tags": ["Situational Reasoning", "Ethics and Compliance", "Core Logic"],
    },
    {
        "question_text": "Quantitative Comparison: Quantity A = 15% of 400. Quantity B = 25% of 240. Which is true?",
        "options": ["Quantity A > Quantity B", "Quantity B > Quantity A", "Quantity A = Quantity B", "Cannot be determined"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Quantity A = 0.15 × 400 = 60. Quantity B = 0.25 × 240 = 60. Both are equal.",
        "solution": "Step 1: A = 60.\nStep 2: B = 60.\nStep 3: A = B.",
        "tags": ["Quantitative Reasoning", "Quantitative Comparison", "Core Logic"],
    },
    {
        "question_text": "A parking lot has 30 vehicles (cars and motorcycles) with a total of 96 wheels. How many cars are in the lot?",
        "options": ["16", "18", "20", "22"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "If all 30 were motorcycles, wheels = 60. Extra 36 wheels / 2 = 18 cars.",
        "solution": "Step 1: 4C + 2(30 - C) = 96.\nStep 2: 2C = 36 => C = 18 cars.",
        "tags": ["Quantitative Reasoning", "Logical Word Equations", "Core Logic"],
    },
    {
        "question_text": "Two team members strongly disagree on a database schema choice, delaying the sprint. As project lead, what is the best next step?",
        "options": [
            "Let them argue until one gives up",
            "Facilitate a short time-boxed review comparing both options against project requirements and decide",
            "Cancel the sprint",
            "Pick whichever friend you prefer"
        ],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Objective criteria and time-boxed facilitation resolve technical deadlocks fairly and keep delivery on track.",
        "solution": "Step 1: Anchor discussion to measurable requirements (latency, maintainability).\nStep 2: Time-box and commit to a decision.",
        "tags": ["Situational Reasoning", "Conflict Resolution", "Core Logic"],
    },
    {
        "question_text": "Data Sufficiency: Is integer n even? Statement I: n + 3 is odd. Statement II: 2n is even.",
        "options": [
            "Statement I alone is sufficient",
            "Statement II alone is sufficient",
            "Both I and II together are required",
            "Even together they are not sufficient"
        ],
        "correct_option_index": 0,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "I: n + 3 odd => n = odd - odd = even (sufficient!). II: 2n is even for ALL integers n (not sufficient).",
        "solution": "Step 1: Statement I alone proves n is even.\nStep 2: Statement II holds for both even and odd n.",
        "tags": ["Quantitative Reasoning", "Data Sufficiency", "Core Logic"],
    },
    {
        "question_text": "You are assigned three tasks due today: Task X (takes 1h, blocks 5 teammates), Task Y (takes 2h, internal cleanup), Task Z (takes 30m, optional reading). What order is optimal?",
        "options": ["Z -> Y -> X", "Y -> X -> Z", "X -> Y -> Z", "Z -> X -> Y"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Unblocking 5 teammates (Task X) has highest team leverage, followed by required Task Y, then optional Task Z.",
        "solution": "Step 1: Unblock others first (X).\nStep 2: Complete core deliverable (Y).\nStep 3: Optional reading last (Z).",
        "tags": ["Situational Reasoning", "Prioritization", "Core Logic"],
    },
    {
        "question_text": "Quantitative Comparison: x > 1. Quantity A = x^2. Quantity B = x. Which is true?",
        "options": ["Quantity A > Quantity B", "Quantity B > Quantity A", "Quantity A = Quantity B", "Cannot be determined"],
        "correct_option_index": 0,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "For all x > 1, multiplying x by x > 1 yields x^2 > x, so Quantity A > Quantity B.",
        "solution": "Step 1: x^2 - x = x(x - 1) > 0 whenever x > 1.\nStep 2: Therefore A > B.",
        "tags": ["Quantitative Reasoning", "Quantitative Comparison", "Core Logic"],
    },
    {
        "question_text": "In a 50-question test, +4 marks are given for each correct answer and -1 for each wrong answer. A student attempts all 50 and scores 135. How many did she answer correctly?",
        "options": ["35", "37", "39", "41"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "4C - (50 - C) = 135 => 5C = 185 => C = 37.",
        "solution": "Step 1: 4C - 1(50 - C) = 135.\nStep 2: 5C - 50 = 135 => 5C = 185 => C = 37.",
        "tags": ["Quantitative Reasoning", "Logical Word Equations", "Core Logic"],
    },
    {
        "question_text": "A vendor offers you a personal gift card worth Rs. 10,000 while their contract renewal is under your review. What should you do?",
        "options": [
            "Accept it privately so it doesn't look awkward",
            "Politely decline the gift and report the offer per company ethics policy",
            "Ask for a larger discount instead",
            "Accept it and give it to a friend"
        ],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Accepting gifts from vendors during active procurement creates a conflict of interest.",
        "solution": "Step 1: Decline gifts that compromise procurement objectivity.\nStep 2: Disclose per compliance policy.",
        "tags": ["Situational Reasoning", "Ethics and Compliance", "Core Logic"],
    },
    {
        "question_text": "Data Sufficiency: What is the area of rectangle R? Statement I: Its perimeter is 24 cm. Statement II: Its length is twice its width.",
        "options": [
            "Statement I alone is sufficient",
            "Statement II alone is sufficient",
            "Both I and II together are required",
            "Even together they are not sufficient"
        ],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Together: 2(2w + w) = 24 => w = 4, l = 8 => Area = 32 cm^2. Neither alone gives a unique area.",
        "solution": "Step 1: I alone leaves infinite (l, w) pairs.\nStep 2: II alone leaves scale unknown.\nStep 3: Together: 6w = 24 => w = 4, l = 8, Area = 32.",
        "tags": ["Quantitative Reasoning", "Data Sufficiency", "Core Logic"],
    },
    {
        "question_text": "A production API starts returning 500 errors to 30% of users right after a new release. What is the best immediate engineering response?",
        "options": [
            "Wait 24 hours to see if users stop complaining",
            "Roll back the release (or disable the feature flag) to restore service, then investigate logs",
            "Restart random servers without checking metrics",
            "Delete the error logs"
        ],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "In production incidents, restore service stability first (rollback), then perform root-cause analysis.",
        "solution": "Step 1: Mitigate user impact immediately via rollback.\nStep 2: Perform post-rollback root cause analysis.",
        "tags": ["Situational Reasoning", "Crisis Management", "Core Logic"],
    },
    {
        "question_text": "Quantitative Comparison: Quantity A = sqrt(144) + sqrt(81). Quantity B = sqrt(144 + 81).",
        "options": ["Quantity A > Quantity B", "Quantity B > Quantity A", "Quantity A = Quantity B", "Cannot be determined"],
        "correct_option_index": 0,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Quantity A = 12 + 9 = 21. Quantity B = sqrt(225) = 15. Thus A > B.",
        "solution": "Step 1: A = 12 + 9 = 21.\nStep 2: B = sqrt(225) = 15.\nStep 3: 21 > 15 => A > B.",
        "tags": ["Quantitative Reasoning", "Quantitative Comparison", "Core Logic"],
    },
    {
        "question_text": "If 3 notebooks and 2 pens cost Rs. 110, and 2 notebooks and 3 pens cost Rs. 90, what is the cost of 1 notebook + 1 pen?",
        "options": ["Rs. 35", "Rs. 40", "Rs. 45", "Rs. 50"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Add both equations: 5(N + P) = 200 => N + P = Rs. 40.",
        "solution": "Step 1: (3N + 2P) + (2N + 3P) = 110 + 90 = 200.\nStep 2: 5(N + P) = 200 => N + P = Rs. 40.",
        "tags": ["Quantitative Reasoning", "Logical Word Equations", "Core Logic"],
    },

    # === 20 MEDIUM ===
    {
        "question_text": "Data Sufficiency: Is x > y? Statement I: x^2 > y^2. Statement II: x - y > 0.",
        "options": [
            "Statement I alone is sufficient",
            "Statement II alone is sufficient",
            "Either statement alone is sufficient",
            "Both I and II together are required"
        ],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "I fails for negatives (e.g., (-5)^2 > 2^2, yet -5 < 2). II directly states x - y > 0 => x > y.",
        "solution": "Step 1: Counterexample for I: x = -5, y = 2 => x < y.\nStep 2: Statement II: x - y > 0 <=> x > y (sufficient).",
        "tags": ["Quantitative Reasoning", "Data Sufficiency", "Core Logic"],
    },
    {
        "question_text": "A key client requests an undocumented custom feature mid-sprint, threatening to escalate if it is not delivered tomorrow. You know adding it untested will break existing workflows. What should you do?",
        "options": [
            "Push untested code tonight to avoid escalation",
            "Explain the risk transparently, offer a safe phased timeline or workaround, and align with your product manager",
            "Ignore the client's emails",
            "Promise delivery tomorrow without telling your team"
        ],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Transparent risk communication + structured timeline + internal alignment prevents outages and builds trust.",
        "solution": "Step 1: Never ship untested breaking changes.\nStep 2: Propose safe alternatives/timeline with PM alignment.",
        "tags": ["Situational Reasoning", "Stakeholder Management", "Core Logic"],
    },
    {
        "question_text": "Quantitative Comparison: 0 < x < 1. Quantity A = x^2. Quantity B = x^3.",
        "options": ["Quantity A > Quantity B", "Quantity B > Quantity A", "Quantity A = Quantity B", "Cannot be determined"],
        "correct_option_index": 0,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "For 0 < x < 1, higher powers are smaller: e.g. (0.5)^2 = 0.25 > (0.5)^3 = 0.125. Thus A > B.",
        "solution": "Step 1: x^2 - x^3 = x^2(1 - x) > 0 for 0 < x < 1.\nStep 2: Therefore A > B.",
        "tags": ["Quantitative Reasoning", "Quantitative Comparison", "Core Logic"],
    },
    {
        "question_text": "Data Sufficiency: How many sisters does Rahul have? Statement I: Rahul's mother has 3 daughters. Statement II: Rahul has 2 brothers.",
        "options": [
            "Statement I alone is sufficient",
            "Statement II alone is sufficient",
            "Both I and II together are required",
            "Even together they are not sufficient"
        ],
        "correct_option_index": 3,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "We do not know if Rahul's father has other daughters from another marriage or if all 3 daughters are Rahul's full sisters? Wait: even simpler, if Rahul is male, 3 daughters = 3 sisters; if Rahul's gender isn't stated as male! 'Rahul' is just a name — we must not assume gender in strict DS!",
        "solution": "Step 1: Statement I doesn't specify Rahul's gender or whether Rahul is one of the 3 daughters.\nStep 2: Statement II doesn't mention sisters.\nStep 3: Together, still insufficient without confirming Rahul's gender.",
        "tags": ["Quantitative Reasoning", "Data Sufficiency", "Core Logic"],
    },
    {
        "question_text": "A junior colleague consistently misses code-review standards despite written feedback. As a senior mentor, what is the most effective approach?",
        "options": [
            "Publicly criticize their pull requests in the general channel",
            "Schedule a 1-on-1 pairing session to walk through the checklist and understand blockers",
            "Quietly rewrite all their code yourself every week",
            "Report them to HR immediately"
        ],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Private constructive pairing identifies skill gaps and builds capability without public embarrassment or bottlenecking.",
        "solution": "Step 1: Address performance privately and constructively.\nStep 2: Pair to transfer standards and remove blockers.",
        "tags": ["Situational Reasoning", "Leadership and Mentoring", "Core Logic"],
    },
    {
        "question_text": "In a tournament of 16 teams, each match eliminates 1 team (single-elimination knockout). How many matches are played in total to crown the champion?",
        "options": ["14", "15", "16", "31"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Every match eliminates 1 team. To eliminate 15 of 16 teams and leave 1 champion requires exactly 15 matches.",
        "solution": "Step 1: 16 teams -> 1 winner means 15 teams must be eliminated.\nStep 2: 1 elimination per match => 15 matches.",
        "tags": ["Quantitative Reasoning", "Logical Word Equations", "Core Logic"],
    },
    {
        "question_text": "Data Sufficiency: What is the two-digit number N? Statement I: The sum of its digits is 9. Statement II: Reversing its digits increases N by 27.",
        "options": [
            "Statement I alone is sufficient",
            "Statement II alone is sufficient",
            "Both I and II together are required",
            "Even together they are not sufficient"
        ],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Let N = 10a + b. I: a + b = 9. II: (10b + a) - (10a + b) = 27 => b - a = 3. Together: a = 3, b = 6 => N = 36.",
        "solution": "Step 1: I alone: (1,8), (2,7), (3,6)... not unique.\nStep 2: II alone: b - a = 3 => 14, 25, 36... not unique.\nStep 3: Together: a = 3, b = 6 => 36.",
        "tags": ["Quantitative Reasoning", "Data Sufficiency", "Core Logic"],
    },
    {
        "question_text": "During a budget cut, you must reduce cloud hosting costs by 20% within 2 weeks without degrading customer SLA. What should you analyze FIRST?",
        "options": [
            "Shut down production databases at night",
            "Audit top cost drivers (idle dev/staging instances, oversized VMs, unattached storage)",
            "Cancel monitoring and alerting tools",
            "Ask customers to use the app less"
        ],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Eliminating idle/oversized non-production waste achieves immediate savings with zero SLA degradation.",
        "solution": "Step 1: Identify Pareto cost drivers.\nStep 2: Cut non-SLA-impacting waste first.",
        "tags": ["Situational Reasoning", "Resource Optimization", "Core Logic"],
    },
    {
        "question_text": "Quantitative Comparison: A store raises a price by 20% and then discounts the new price by 20%. Quantity A = Final price. Quantity B = Original price.",
        "options": ["Quantity A > Quantity B", "Quantity B > Quantity A", "Quantity A = Quantity B", "Cannot be determined"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Final = 1.20 × 0.80 × Original = 0.96 × Original < Original, so Quantity B > Quantity A.",
        "solution": "Step 1: A = 0.96 B.\nStep 2: Since price > 0, B > A.",
        "tags": ["Quantitative Reasoning", "Quantitative Comparison", "Core Logic"],
    },
    {
        "question_text": "A snail climbs 4 m up a 20 m wall each day and slips down 2 m each night. On which day will it first reach the top?",
        "options": ["8th day", "9th day", "10th day", "11th day"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Net gain = 2 m/day. After 8 days, height = 16 m. On the 9th day, it climbs 4 m to reach 20 m without slipping back.",
        "solution": "Step 1: Reserve last day's climb: 20 - 4 = 16 m.\nStep 2: Days to reach 16 m at 2 m/day = 8 days.\nStep 3: Reaches 20 m on Day 9.",
        "tags": ["Quantitative Reasoning", "Logical Word Equations", "Core Logic"],
    },
    {
        "question_text": "You notice a senior colleague claiming credit for an analytics dashboard that another intern actually built. What is the most constructive action?",
        "options": [
            "Ignore it completely",
            "In the team review, acknowledge the intern's specific contributions positively and factually",
            "Start a rumor in the cafeteria",
            "Delete the dashboard"
        ],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Factually recognizing the intern's work in context corrects attribution professionally without unnecessary hostility.",
        "solution": "Step 1: Ensure fair credit through factual, public recognition of the intern's deliverables.",
        "tags": ["Situational Reasoning", "Workplace Ethics", "Core Logic"],
    },
    {
        "question_text": "Data Sufficiency: What is the average speed of a car for a 200 km trip? Statement I: It covered the first 100 km in 2 hours. Statement II: It covered the remaining 100 km at 50 km/h.",
        "options": [
            "Statement I alone is sufficient",
            "Statement II alone is sufficient",
            "Both I and II together are required",
            "Even together they are not sufficient"
        ],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "I gives T1 = 2h; II gives T2 = 100/50 = 2h. Total time = 4h => Avg speed = 200/4 = 50 km/h. Both needed.",
        "solution": "Step 1: Need total time T1 + T2.\nStep 2: I gives T1 = 2h; II gives T2 = 2h.\nStep 3: Together: 200 / 4 = 50 km/h.",
        "tags": ["Quantitative Reasoning", "Data Sufficiency", "Core Logic"],
    },
    {
        "question_text": "Quantitative Comparison: x and y are integers with x + y = 10. Quantity A = x × y. Quantity B = 26.",
        "options": ["Quantity A > Quantity B", "Quantity B > Quantity A", "Quantity A = Quantity B", "Cannot be determined"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Max product of two numbers summing to 10 is at x = y = 5 => 5 × 5 = 25 < 26. So Quantity B > Quantity A always!",
        "solution": "Step 1: By AM-GM (or completing square), xy <= ((x+y)/2)^2 = 25.\nStep 2: Since 25 < 26, B > A always.",
        "tags": ["Quantitative Reasoning", "Quantitative Comparison", "AM-GM"],
    },
    {
        "question_text": "At a party, every guest shakes hands with every other guest. If there are 45 handshakes in total, how many guests attended?",
        "options": ["9", "10", "11", "12"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "n(n - 1)/2 = 45 => n(n - 1) = 90 => n = 10.",
        "solution": "Step 1: C(n, 2) = 45 => n(n - 1) = 90.\nStep 2: 10 × 9 = 90 => n = 10.",
        "tags": ["Quantitative Reasoning", "Logical Word Equations", "Core Logic"],
    },
    {
        "question_text": "Your team's deliverable depends on an external team's API that is delayed by 3 days. What is the best proactive action?",
        "options": [
            "Wait silently until their API is ready",
            "Build against an agreed mock/JSON contract now and flag the 3-day dependency risk to stakeholders",
            "Cancel your part of the project",
            "Blame the external team after missing the deadline"
        ],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Using mock contracts decouples parallel development while early risk flagging keeps stakeholders informed.",
        "solution": "Step 1: Unblock your own work with a mock interface.\nStep 2: Communicate dependency risk early.",
        "tags": ["Situational Reasoning", "Project Management", "Core Logic"],
    },
    {
        "question_text": "Data Sufficiency: Is integer k divisible by 6? Statement I: k is divisible by 2. Statement II: k is divisible by 3.",
        "options": [
            "Statement I alone is sufficient",
            "Statement II alone is sufficient",
            "Both I and II together are required",
            "Even together they are not sufficient"
        ],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Since gcd(2, 3) = 1, divisibility by both 2 and 3 guarantees divisibility by 6. Neither alone suffices.",
        "solution": "Step 1: I alone: 4 is divisible by 2, not 6.\nStep 2: II alone: 9 is divisible by 3, not 6.\nStep 3: Together: lcm(2, 3) = 6 divides k.",
        "tags": ["Quantitative Reasoning", "Data Sufficiency", "Core Logic"],
    },
    {
        "question_text": "Quantitative Comparison: Quantity A = 2^30. Quantity B = 3^20.",
        "options": ["Quantity A > Quantity B", "Quantity B > Quantity A", "Quantity A = Quantity B", "Cannot be determined"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "2^30 = (2^3)^10 = 8^10. 3^20 = (3^2)^10 = 9^10. Since 9 > 8, Quantity B > Quantity A.",
        "solution": "Step 1: Equalize exponents to 10: 8^10 vs 9^10.\nStep 2: 9^10 > 8^10 => B > A.",
        "tags": ["Quantitative Reasoning", "Quantitative Comparison", "Core Logic"],
    },
    {
        "question_text": "A clock strikes once at 1 o'clock, twice at 2 o'clock, ..., 12 times at 12 o'clock. How many times does it strike in a full 24-hour day?",
        "options": ["78", "144", "156", "168"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "In 12 hours: 1+2+...+12 = 12×13/2 = 78 strikes. In 24 hours (two cycles): 2 × 78 = 156 strikes.",
        "solution": "Step 1: Sum 1 to 12 = 78.\nStep 2: Two 12-hour cycles = 2 × 78 = 156.",
        "tags": ["Quantitative Reasoning", "Logical Word Equations", "Core Logic"],
    },
    {
        "question_text": "A customer submits an angry support ticket because a feature they expected was not part of their subscription tier. What is the best response?",
        "options": [
            "Tell them they didn't read the contract",
            "Acknowledge their frustration empathetically, clarify what is included, and offer a clear upgrade or workaround path",
            "Close the ticket without replying",
            "Give them free enterprise access permanently without approval"
        ],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Empathy + clarity + actionable options de-escalates customer friction while respecting policy.",
        "solution": "Step 1: Validate frustration calmly.\nStep 2: Clarify scope and present actionable next steps.",
        "tags": ["Situational Reasoning", "Customer Judgment", "Core Logic"],
    },
    {
        "question_text": "Data Sufficiency: What is the value of a + b? Statement I: 2a + 2b = 18. Statement II: a - b = 3.",
        "options": [
            "Statement I alone is sufficient",
            "Statement II alone is sufficient",
            "Both I and II together are required",
            "Even together they are not sufficient"
        ],
        "correct_option_index": 0,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "From Statement I alone, dividing 2a + 2b = 18 by 2 gives a + b = 9 directly.",
        "solution": "Step 1: Statement I: 2(a + b) = 18 => a + b = 9.\nStep 2: Statement I alone is sufficient.",
        "tags": ["Quantitative Reasoning", "Data Sufficiency", "Core Logic"],
    },

    # === 10 HARD ===
    {
        "question_text": "Data Sufficiency: If x is an integer, is x > 0? Statement I: x^3 > x. Statement II: x^2 > x.",
        "options": [
            "Statement I alone is sufficient",
            "Statement II alone is sufficient",
            "Both I and II together are required",
            "Even together they are not sufficient"
        ],
        "correct_option_index": 3,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "Both I and II hold for x = 2 (positive) AND for x = -2 (since (-2)^3 = -8 < -2? Wait: (-2)^3 = -8 is NOT > -2! Let's check integer x: for x <= -1, x^3 <= x! Wait: (-2)^3 = -8 < -2! What about x = -1? (-1)^3 = -1! For integers, x^3 > x holds ONLY when x >= 2! So Statement I alone IS sufficient for integers! Let's verify: x=0->0>0(F), x=1->1>1(F), x=-1->-1>-1(F), x=-2->-8>-2(F), x=2->8>2(T)! Yes! Statement I alone IS sufficient for integers!)",
        "solution": "Step 1: Test integers for x^3 > x: fails for x <= 1 (including all negatives since -8 < -2).\nStep 2: Holds only for integers x >= 2 => x > 0.\nStep 3: Statement I alone is sufficient.",
        "tags": ["Quantitative Reasoning", "Data Sufficiency", "Core Logic"],
    },
    {
        "question_text": "Quantitative Comparison: x != 0. Quantity A = (x + 1/x)^2. Quantity B = 4.",
        "options": ["Quantity A > Quantity B", "Quantity B > Quantity A", "Quantity A = Quantity B", "Quantity A >= Quantity B (cannot strictly order)"],
        "correct_option_index": 3,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "(x + 1/x)^2 = x^2 + 1/x^2 + 2 >= 4, with equality at x = ±1 and > 4 for x = 2. Since both = and > are possible, relationship cannot be strictly determined.",
        "solution": "Step 1: At x = 1, A = 4 = B.\nStep 2: At x = 2, A = 6.25 > B.\nStep 3: Cannot be uniquely determined.",
        "tags": ["Quantitative Reasoning", "Quantitative Comparison", "Core Logic"],
    },
    {
        "question_text": "You have 8 identical-looking coins, one of which is slightly heavier. Using a two-pan balance scale, what is the MINIMUM number of weighings guaranteed to identify the heavier coin?",
        "options": ["2", "3", "4", "5"],
        "correct_option_index": 0,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "Weigh 3 vs 3 (leaving 2 aside). If balanced, weigh the 2 remaining (1 vs 1). If unbalanced, weigh 1 vs 1 from the heavier group of 3. Total = 2 weighings.",
        "solution": "Step 1: Split 8 into (3, 3, 2); weigh 3 vs 3.\nStep 2: Weigh 2 coins from the suspect group (1 vs 1).\nStep 3: Guaranteed in 2 weighings.",
        "tags": ["Quantitative Reasoning", "Logic Puzzles", "Core Logic"],
    },
    {
        "question_text": "During a security audit, you discover a hardcoded API key in a public repository that has been live for 6 months, though no breach is visible yet. What is the correct sequence of actions?",
        "options": [
            "Just delete the line in a quiet commit",
            "Immediately revoke/rotate the compromised key, remove it from code/history, audit access logs, and file an incident report",
            "Wait until the next quarterly release to rotate it",
            "Leave it since no breach was reported"
        ],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "Once a secret is in a public git repo, deleting the line doesn't invalidate it—it must be rotated immediately and access logs audited.",
        "solution": "Step 1: Rotate/revoke the exposed key immediately.\nStep 2: Audit logs and scrub secret.",
        "tags": ["Situational Reasoning", "Security Judgment", "Core Logic"],
    },
    {
        "question_text": "Data Sufficiency: What is the remainder when positive integer n is divided by 6? Statement I: n is odd. Statement II: When n is divided by 3, the remainder is 2.",
        "options": [
            "Statement I alone is sufficient",
            "Statement II alone is sufficient",
            "Both I and II together are required",
            "Even together they are not sufficient"
        ],
        "correct_option_index": 2,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "II gives n ≡ 2 (mod 3), so n mod 6 ∈ {2, 5}. I says n is odd, eliminating 2, leaving n ≡ 5 (mod 6) uniquely.",
        "solution": "Step 1: II alone => n mod 6 is 2 or 5.\nStep 2: I (n odd) rules out 2 => remainder is 5 uniquely.",
        "tags": ["Quantitative Reasoning", "Data Sufficiency", "Number Theory"],
    },
    {
        "question_text": "A 100-litre tank has 30 L of water. Tap A pours 5 L/min, Tap B pours 3 L/min, and Drain C removes 2 L/min. If only Tap A and Drain C run for 10 min, then all three run, how many more minutes to fill the tank?",
        "options": ["6.67 min", "7.50 min", "8.00 min", "10.00 min"],
        "correct_option_index": 0,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "First 10 min: net rate = 5 - 2 = 3 L/min => +30 L => tank at 60 L. Remaining = 40 L. All three net rate = 5 + 3 - 2 = 6 L/min. Time = 40 / 6 = 6.67 min.",
        "solution": "Step 1: After 10 min: 30 + 10(5 - 2) = 60 L.\nStep 2: Remaining = 40 L at 6 L/min => 40/6 = 6.67 min.",
        "tags": ["Quantitative Reasoning", "Logical Word Equations", "Core Logic"],
    },
    {
        "question_text": "Quantitative Comparison: A and B are positive integers with A^2 - B^2 = 17. Quantity A = A. Quantity B = 9.",
        "options": ["Quantity A > Quantity B", "Quantity B > Quantity A", "Quantity A = Quantity B", "Cannot be determined"],
        "correct_option_index": 2,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "(A - B)(A + B) = 17 (prime). Since A, B > 0, A - B = 1 and A + B = 17 => A = 9, B = 8. Thus Quantity A = Quantity B = 9.",
        "solution": "Step 1: Factor 17 = 1 × 17 => A + B = 17, A - B = 1.\nStep 2: A = 9 = Quantity B.",
        "tags": ["Quantitative Reasoning", "Quantitative Comparison", "Number Theory"],
    },
    {
        "question_text": "You manage two engineers: one is fast but skips documentation; the other writes thorough docs but misses sprint velocity targets. With a major audit in 3 weeks, how do you assign tasks?",
        "options": [
            "Put the fast engineer on audit compliance docs",
            "Pair them: have the fast engineer drive core build tasks with peer-reviewed doc templates, and the thorough engineer lead audit-evidence & spec verification",
            "Fire both before the audit",
            "Ignore documentation until after the audit"
        ],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "Aligning strengths to audit risk while cross-reviewing prevents both missed velocity and compliance gaps.",
        "solution": "Step 1: Match strengths to deliverables.\nStep 2: Use structured templates/reviews to cover blind spots.",
        "tags": ["Situational Reasoning", "Team Management", "Core Logic"],
    },
    {
        "question_text": "Data Sufficiency: What is the value of x^2 - y^2? Statement I: x + y = 8. Statement II: x - y = 2.",
        "options": [
            "Statement I alone is sufficient",
            "Statement II alone is sufficient",
            "Both I and II together are required",
            "Even together they are not sufficient"
        ],
        "correct_option_index": 2,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "x^2 - y^2 = (x + y)(x - y) = 8 × 2 = 16. Both statements are required.",
        "solution": "Step 1: Neither (x+y) nor (x-y) alone determines the product.\nStep 2: Together: 8 × 2 = 16.",
        "tags": ["Quantitative Reasoning", "Data Sufficiency", "Core Logic"],
    },
    {
        "question_text": "A farmer has 100 m of fencing to enclose a rectangular pen against an existing straight stone wall (needing fencing on only 3 sides). What is the maximum possible area?",
        "options": ["625 m^2", "1,000 m^2", "1,250 m^2", "2,500 m^2"],
        "correct_option_index": 2,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "2w + l = 100 => l = 100 - 2w. Area = w(100 - 2w) is maximized at w = 25, l = 50 => 25 × 50 = 1,250 m^2.",
        "solution": "Step 1: 2w + l = 100; by AM-GM, 2w × l is max when 2w = l = 50.\nStep 2: w = 25, l = 50 => Area = 1,250 m^2.",
        "tags": ["Quantitative Reasoning", "Optimization", "Core Logic"],
    },

    # === 5 PYQ-TAGGED ===
    {
        "question_text": "Data Sufficiency: On which day of the week did Priya's birthday fall? Statement I: Her birthday was in February of a non-leap year. Statement II: That year started on a Monday and her birthday was on Feb 15.",
        "options": [
            "Statement I alone is sufficient",
            "Statement II alone is sufficient",
            "Both I and II together are required",
            "Even together they are not sufficient"
        ],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "is_pyq": True,
        "explanation": "Statement II alone gives Jan 1 = Monday and target = Feb 15 (day 46, which is 45 days after Jan 1: 45 mod 7 = 3 => Thursday), independent of leap year!",
        "solution": "Step 1: Jan 1 to Feb 15 is always 31 + 14 = 45 days (leap day is Feb 29).\nStep 2: Statement II alone determines the day uniquely.",
        "tags": ["PYQ", "Quantitative Reasoning", "Data Sufficiency"],
    },
    {
        "question_text": "A 10-rupee coin and a 5-rupee coin total 40 coins worth Rs. 275. How many 10-rupee coins are there?",
        "options": ["12", "15", "18", "20"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "is_pyq": True,
        "explanation": "10x + 5(40 - x) = 275 => 5x = 75 => x = 15.",
        "solution": "Step 1: 10x + 200 - 5x = 275.\nStep 2: 5x = 75 => x = 15.",
        "tags": ["PYQ", "Quantitative Reasoning", "Logical Word Equations"],
    },
    {
        "question_text": "You are asked to sign off on a QA report that has 2 skipped test cases because the deadline is in 1 hour. What is the most ethical engineering action?",
        "options": [
            "Mark all tests as passed so the release ships on time",
            "Document the 2 skipped tests explicitly in the sign-off report and escalate the residual risk to the release owner",
            "Delete the 2 failing test cases from the suite",
            "Refuse to speak to the team"
        ],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "is_pyq": True,
        "explanation": "Accurate reporting with explicit risk disclosure preserves integrity and enables informed release decisions.",
        "solution": "Step 1: Never falsify QA results.\nStep 2: Report exact status and let the release owner decide.",
        "tags": ["PYQ", "Situational Reasoning", "Ethics and Compliance"],
    },
    {
        "question_text": "Quantitative Comparison: x < 0. Quantity A = x^2. Quantity B = -x^3.",
        "options": ["Quantity A > Quantity B", "Quantity B > Quantity A", "Quantity A = Quantity B", "Cannot be determined"],
        "correct_option_index": 3,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "is_pyq": True,
        "explanation": "At x = -1, A = 1, B = 1 (A = B). At x = -2, A = 4, B = 8 (B > A). At x = -0.5, A = 0.25, B = 0.125 (A > B). Cannot be determined.",
        "solution": "Step 1: Test x = -1 => 1 = 1.\nStep 2: Test x = -2 => 4 < 8.\nStep 3: Cannot be determined.",
        "tags": ["PYQ", "Quantitative Reasoning", "Quantitative Comparison"],
    },
    {
        "question_text": "Data Sufficiency: How many students are in the row? Statement I: Ananya is 12th from the left. Statement II: Ananya is 15th from the right.",
        "options": [
            "Statement I alone is sufficient",
            "Statement II alone is sufficient",
            "Both I and II together are required",
            "Even together they are not sufficient"
        ],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "is_pyq": True,
        "explanation": "Total = Left + Right - 1 = 12 + 15 - 1 = 26. Both statements are needed.",
        "solution": "Step 1: Single-side rank gives no total.\nStep 2: Together: 12 + 15 - 1 = 26.",
        "tags": ["PYQ", "Quantitative Reasoning", "Data Sufficiency"],
    },
]

# Fix Q16 (integer x^3 > x) index: Statement I alone IS sufficient -> index 0!
for q in questions:
    if "If x is an integer, is x > 0? Statement I: x^3 > x." in q["question_text"]:
        q["correct_option_index"] = 0
        q["explanation"] = "For integers, x^3 > x holds ONLY when x >= 2 (since for x <= 1, including all negatives like x = -2, (-2)^3 = -8 < -2). Thus Statement I alone is sufficient."

assert len(questions) == 50, f"Expected 50 questions, got {len(questions)}"

spec = {
    "phase": "Phase 9",
    "subject": {
        "id": "a0000000-0000-0000-0000-000000000002",
        "name": "Logical Reasoning",
        "slug": "logical-reasoning"
    },
    "topic": {
        "name": "Situational & Quantitative Reasoning",
        "description": "Workplace judgment, ethics/escalation, data sufficiency, quantitative comparisons, and word equations."
    },
    "questions": questions,
    "lms": {
        "lesson": {
            "id": "lesson-reasoning-situational-quantitative",
            "course_node_id": "b04d4d56-6cbc-5b6d-a631-b2981c26ad86",
            "title": "Situational Judgment & Quantitative Reasoning Mastery",
            "slug": "situational-quantitative-reasoning-mastery",
            "summary": "Structured workplace prioritization, ethical escalation, Data Sufficiency (AD/BCE) elimination, and boundary testing.",
            "duration_minutes": 40,
            "is_published": True,
            "sections": [
                {
                    "id": "sec-sqr-1",
                    "title": "Situational Judgment Framework",
                    "content": "In workplace scenarios, prioritize: (1) Safety, ethics & compliance, (2) Production stability & critical-path unblocking, (3) Transparent communication with actionable alternatives."
                },
                {
                    "id": "sec-sqr-2",
                    "title": "Data Sufficiency & Boundary Testing",
                    "content": "In Data Sufficiency, never stop at one positive example—test negative numbers, 0, fractions (0 < x < 1), and 1. You only need to know whether a unique answer exists, not its exact value."
                }
            ],
            "methods": [
                {
                    "id": "meth-sqr-1",
                    "name": "AD / BCE Elimination Grid",
                    "description": "Test Statement I alone first: if sufficient, eliminate B, C, E; if insufficient, eliminate A, D."
                },
                {
                    "id": "meth-sqr-2",
                    "name": "5-Point Domain Stress Test",
                    "description": "Test {-2, -0.5, 0, 0.5, 2} in Quantitative Comparisons before concluding A > B or B > A."
                }
            ],
            "tricks": [
                {
                    "id": "trick-sqr-1",
                    "title": "Knockout Match Count",
                    "content": "A single-elimination tournament with N teams always takes N - 1 matches."
                },
                {
                    "id": "trick-sqr-2",
                    "title": "8-Coin 2-Weighing Split",
                    "content": "Divide N coins into 3 equal-ish groups (3, 3, 2) to maximize information per weighing (log_3 N)."
                }
            ],
            "examples": [
                {
                    "id": "ex-sqr-1",
                    "problem": "Compare x^2 vs -x^3 for x < 0.",
                    "solution": "x = -1 gives 1 = 1; x = -2 gives 4 < 8 => Cannot be determined."
                }
            ]
        },
        "flashcardDeck": {
            "id": "deck-situational-quantitative",
            "course_node_id": "b04d4d56-6cbc-5b6d-a631-b2981c26ad86",
            "lesson_id": "lesson-reasoning-situational-quantitative",
            "title": "Situational & Quantitative Reasoning Rules",
            "description": "Data Sufficiency traps, boundary testing, and workplace triage rules.",
            "category": "Reasoning & Logic",
            "card_count": 5,
            "display_order": 11,
            "is_published": True,
            "cards": [
                {
                    "id": "card-sqr-1",
                    "deck_id": "deck-situational-quantitative",
                    "front_text": "What 5 test values expose almost all Quantitative Comparison traps?",
                    "front_latex": "\\text{Test Set}",
                    "back_text": "{-2, -0.5, 0, 0.5, 2}",
                    "back_latex": "\\{-2,\\; -0.5,\\; 0,\\; 0.5,\\; 2\\}",
                    "hint": "Fractions between 0 and 1 reverse power inequalities.",
                    "trick": "Always check fractions and negatives.",
                    "display_order": 1
                },
                {
                    "id": "card-sqr-2",
                    "deck_id": "deck-situational-quantitative",
                    "front_text": "How many weighings guarantee finding 1 heavier coin among 9 coins?",
                    "front_latex": "\\lceil \\log_3(9) \\rceil",
                    "back_text": "2 weighings (split 3-3-3).",
                    "back_latex": "2",
                    "hint": "Each balance weighing has 3 outcomes: Left, Right, Equal.",
                    "trick": "3^k coins take k weighings.",
                    "display_order": 2
                },
                {
                    "id": "card-sqr-3",
                    "deck_id": "deck-situational-quantitative",
                    "front_text": "In Data Sufficiency, when does a 'Yes/No' question count as SUFFICIENT?",
                    "front_latex": "\\text{DS Yes/No}",
                    "back_text": "When the answer is ALWAYS Yes or ALWAYS No.",
                    "back_latex": "\\text{Always Yes OR Always No}",
                    "hint": "A definite 'No' is just as sufficient as a definite 'Yes'.",
                    "trick": "Insufficient only when both Yes and No are possible.",
                    "display_order": 3
                },
                {
                    "id": "card-sqr-4",
                    "deck_id": "deck-situational-quantitative",
                    "front_text": "Matches needed in a knockout tournament with N teams?",
                    "front_latex": "M(N)",
                    "back_text": "N - 1",
                    "back_latex": "N - 1",
                    "hint": "Each match eliminates 1 team.",
                    "trick": "Applies regardless of byes.",
                    "display_order": 4
                },
                {
                    "id": "card-sqr-5",
                    "deck_id": "deck-situational-quantitative",
                    "front_text": "First step when an exposed secret/API key is found in a repo?",
                    "front_latex": "\\text{Incident Triage}",
                    "back_text": "Revoke/rotate the key immediately, then scrub and audit logs.",
                    "back_latex": "\\text{Rotate} \\to \\text{Audit} \\to \\text{Scrub}",
                    "hint": "Deleting a line in git does not remove commit history.",
                    "trick": "Assume any pushed secret is already read.",
                    "display_order": 5
                }
            ]
        },
        "memoryMap": {
            "id": "mmap-situational-quantitative",
            "course_node_id": "b04d4d56-6cbc-5b6d-a631-b2981c26ad86",
            "lesson_id": "lesson-reasoning-situational-quantitative",
            "title": "Situational & Quantitative Reasoning Map",
            "description": "Structured decision-making and sufficiency verification.",
            "graph_data": {
                "nodes": [
                    {"id": "sqr-root", "label": "Decision & Quantitative Logic", "x": 400, "y": 60},
                    {"id": "sqr-sit", "label": "Situational Triage", "x": 180, "y": 180},
                    {"id": "sqr-ds", "label": "Data Sufficiency", "x": 400, "y": 180},
                    {"id": "sqr-qc", "label": "Quantitative Comparison", "x": 620, "y": 180}
                ],
                "edges": [
                    {"from": "sqr-root", "to": "sqr-sit", "label": "Impact & Ethics"},
                    {"from": "sqr-root", "to": "sqr-ds", "label": "Uniqueness"},
                    {"from": "sqr-root", "to": "sqr-qc", "label": "5-Point Stress Test"}
                ]
            },
            "display_order": 9,
            "is_published": True
        },
        "scenario": {
            "id": "scen-situational-quantitative-1",
            "course_node_id": "b04d4d56-6cbc-5b6d-a631-b2981c26ad86",
            "lesson_id": "lesson-reasoning-situational-quantitative",
            "title": "Production Incident Triage & Cloud Budget Audit",
            "domain": "Enterprise Operations & Logistics",
            "narrative": "An engineering lead balances immediate production rollback during a 30% 500-error spike with a 20% non-SLA cloud cost reduction audit.",
            "concept_applied": "SLA-First Incident Response & Pareto Cost Triage",
            "worked_solution": "Step 1: Roll back failing deploy to restore 100% SLA.\nStep 2: Terminate idle non-prod instances to hit 20% savings safely.",
            "key_insight": "Protect customer-facing invariants first, then optimize internal cost.",
            "display_order": 9,
            "is_published": True
        }
    },
    "conceptSlides": {
        "topic": {
            "id": "00000000-0000-0000-0000-000000000010",
            "slug": "situational-quantitative-reasoning",
            "title": "Situational & Quantitative Reasoning",
            "exam_category": "Reasoning & Logic",
            "description": "Workplace judgment, Data Sufficiency, and Quantitative Comparisons.",
            "is_published": True,
            "created_at": "2027-01-01T00:00:00.000Z"
        },
        "slides": [
            {
                "id": "00000000-0000-0000-0000-000000001001",
                "topic_id": "00000000-0000-0000-0000-000000000010",
                "position": 1,
                "theme": "light",
                "notes": "Title slide",
                "visual_type": "title",
                "content": {
                    "eyebrow": "Reasoning & Logic",
                    "title": "Situational & Quantitative Logic",
                    "subtitle": "Structured judgment, sufficiency checks, and boundary testing."
                }
            },
            {
                "id": "00000000-0000-0000-0000-000000001002",
                "topic_id": "00000000-0000-0000-0000-000000000010",
                "position": 2,
                "theme": "light",
                "notes": "Takeaway",
                "visual_type": "takeaway",
                "content": {
                    "heading": "Core Decision & Sufficiency Rules",
                    "points": [
                        "In Data Sufficiency, a definite 'No' is just as sufficient as a definite 'Yes'.",
                        "Test negatives, zero, and fractions (0.5) in Quantitative Comparisons.",
                        "In situational triage, protect ethics, security, and live SLAs first."
                    ]
                }
            }
        ]
    }
}

out_path = Path("scripts/phase_specs/phase-9-situational-quantitative.json")
out_path.write_text(json.dumps(spec, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
print(f"Populated 01.07 & 01.08 in taxonomy and wrote {out_path} with {len(questions)} questions.")
