import os
import sys
import json
import uuid
import re

BRANCH_METADATA = [
    {
        "id": "01",
        "slug": "01_Reasoning_Ability",
        "title": "Reasoning Ability",
        "description": "Verbal, logical, analytical, critical, deductive, inductive and quantitative reasoning.",
        "category": "Reasoning & Logic"
    },
    {
        "id": "02",
        "slug": "02_Quantitative_Aptitude",
        "title": "Quantitative Aptitude",
        "description": "Arithmetic, speed calculation, algebra, geometry, mensuration and data interpretation.",
        "category": "Aptitude & Calculation"
    },
    {
        "id": "03",
        "slug": "03_Mathematics",
        "title": "Mathematics",
        "description": "Foundations, linear algebra, calculus, coordinate geometry, discrete math and analysis.",
        "category": "Advanced Mathematics"
    },
    {
        "id": "04",
        "slug": "04_General_Studies",
        "title": "General Studies",
        "description": "UPSC-oriented foundation: Indian history, polity, geography, economy, science & technology.",
        "category": "Core General Studies"
    },
    {
        "id": "05",
        "slug": "05_General_Knowledge",
        "title": "General Knowledge",
        "description": "Indian GK, Odisha State GK (history, polity, geography, literature), world GK and awards.",
        "category": "General Knowledge"
    },
    {
        "id": "06",
        "slug": "06_English_Language",
        "title": "English Language",
        "description": "Grammar, vocabulary, reading comprehension, sentence correction and verbal ability.",
        "category": "Language & Verbal"
    },
    {
        "id": "07",
        "slug": "07_Computer_Awareness",
        "title": "Computer Awareness",
        "description": "Hardware, operating systems, networking, DBMS, cybersecurity, digital literacy and AI basics.",
        "category": "Information Technology"
    },
    {
        "id": "08",
        "slug": "08_Current_Affairs",
        "title": "Current Affairs",
        "description": "Daily dispatches, monthly digests, national schemes, summits, economic surveys and state updates.",
        "category": "Current Affairs"
    },
    {
        "id": "09",
        "slug": "09_Banking_and_Financial_Awareness",
        "title": "Banking & Financial Awareness",
        "description": "RBI guidelines, monetary policy, financial markets, digital banking, Basel norms and insurance.",
        "category": "Banking & Finance"
    },
    {
        "id": "10",
        "slug": "10_Exam_Specific_Preparation",
        "title": "Exam-Specific Preparation",
        "description": "Targeted pathways for UPSC CSE, OPSC, SSC, Banking, Railway, Odisha State and Campus Placements.",
        "category": "Exam Pathways"
    }
]

DELIVERY_UNITS = [
    {"serial": "01", "slug": "01_Introduction", "title": "Introduction & Context", "desc": "Foundational context, real-world relevance, and syllabus mapping."},
    {"serial": "02", "slug": "02_Learning_Objectives", "title": "Learning Objectives", "desc": "Key concepts and procedural competencies to master."},
    {"serial": "03", "slug": "03_Concepts_and_Theory", "title": "Concepts & Core Theory", "desc": "Rigorous conceptual breakdown, principles, and theoretical frameworks."},
    {"serial": "04", "slug": "04_Detailed_Notes", "title": "Detailed Study Notes", "desc": "Comprehensive reference notes with historical/analytical depth."},
    {"serial": "05", "slug": "05_Important_Facts", "title": "Important Facts & High-Yield Points", "desc": "Essential data, dates, milestones, and high-frequency examination facts."},
    {"serial": "06", "slug": "06_Formulas_and_Rules", "title": "Formulas & Rules", "desc": "Standard formulas, shortcuts, rules of thumb, and mnemonics."},
    {"serial": "07", "slug": "07_Examples", "title": "Illustrative Examples", "desc": "Step-by-step worked examples demonstrating direct problem application."},
    {"serial": "08", "slug": "08_Solved_Questions", "title": "Solved Questions & Explanations", "desc": "Representative questions with detailed step-by-step explanations."},
    {"serial": "09", "slug": "09_Practice_Questions", "title": "Practice Questions (Easy · Medium · Hard)", "desc": "Graded exercises partitioned into foundational, moderate, and advanced tiers."},
    {"serial": "10", "slug": "10_Previous_Year_Questions", "title": "Previous Year Questions", "desc": "Curated questions from UPSC, OPSC, SSC, Banking, and State PSC papers."},
    {"serial": "11", "slug": "11_Revision_Notes", "title": "Revision Notes & Mind-Maps", "desc": "Condensation of core concepts for rapid active recall."},
    {"serial": "12", "slug": "12_Quick_Revision", "title": "Quick Revision Bullets", "desc": "One-liner revision points and memory triggers before exams."},
    {"serial": "13", "slug": "13_Mock_Test", "title": "Diagnostic Mock Assessment", "desc": "Timed assessment to benchmark accuracy, pace, and conceptual retention."},
    {"serial": "14", "slug": "14_References_and_Sources", "title": "References & Standard Sources", "desc": "Primary sources, NCERT citations, standard textbooks, and official gazettes."}
]

def clean_title(raw_name):
    # Remove leading numbering like 01_, 01., 04.01_
    name = re.sub(r'^[\d._\s]+', '', raw_name)
    name = name.replace('_', ' ').strip()
    return name

def make_slug(raw_name):
    clean = raw_name.strip().rstrip('/')
    # Keep underscore or hyphen based slug
    slug = re.sub(r'[^\w\-]', '_', clean)
    return slug

def parse_tree_from_markdown(raw_path):
    with open(raw_path, 'r', encoding='utf-8') as f:
        text = f.read()

    sections = re.split(r'## \*\*\d+\.\s+([^*]+)\*\*', text)
    
    all_branch_trees = []

    for b_idx, meta in enumerate(BRANCH_METADATA):
        sec_idx = b_idx * 2 + 1
        if sec_idx >= len(sections):
            break
        
        branch_body = sections[sec_idx + 1] if sec_idx + 1 < len(sections) else ""
        
        # Parse tree lines
        lines = branch_body.split('\n')
        stack = [] # (col, node)
        branch_children = []

        branch_id = str(uuid.uuid5(uuid.NAMESPACE_DNS, f"aptixa.course.{meta['slug']}"))
        branch_node = {
            "id": branch_id,
            "parent_id": None,
            "course_branch": meta['slug'],
            "serial_number": meta['id'],
            "slug": meta['slug'],
            "title": meta['title'],
            "node_type": "branch",
            "depth": 1,
            "path": meta['slug'],
            "description": meta['description'],
            "category": meta['category'],
            "display_order": b_idx + 1,
            "children": []
        }

        order_counter = 0

        for line in lines:
            match = re.search(r'([│\s]*)([├──|└──]+)\s+(.*)', line)
            if not match:
                continue
            prefix, symbol, name = match.groups()
            name = name.strip().rstrip('/')
            if not name or name.startswith('...') or 'etc.' in name.lower():
                continue

            col = len(prefix)
            while stack and stack[-1][0] >= col:
                stack.pop()

            parent = stack[-1][1] if stack else branch_node
            parent_serial = parent["serial_number"]
            parent_path = parent["path"]
            depth = parent["depth"] + 1

            # Determine sibling index
            sibling_idx = len(parent["children"]) + 1
            serial_suffix = f"{sibling_idx:02d}"
            
            # Check if name has embedded serial prefix like 01_ or 02_
            prefix_match = re.match(r'^(\d+)[._]', name)
            if prefix_match:
                serial_suffix = f"{int(prefix_match.group(1)):02d}"

            serial_number = f"{parent_serial}.{serial_suffix}"
            slug = make_slug(name)
            node_path = f"{parent_path}/{slug}"
            title = clean_title(name)
            order_counter += 1

            # Determine node_type
            if depth == 2:
                node_type = "subject"
            elif depth == 3:
                node_type = "chapter"
            elif depth == 4:
                node_type = "topic"
            else:
                node_type = "subtopic"

            node_id = str(uuid.uuid5(uuid.NAMESPACE_DNS, f"aptixa.course.{node_path}"))

            node = {
                "id": node_id,
                "parent_id": parent["id"],
                "course_branch": meta['slug'],
                "serial_number": serial_number,
                "slug": slug,
                "title": title,
                "node_type": node_type,
                "depth": depth,
                "path": node_path,
                "description": f"{title} curriculum module in {parent['title']}.",
                "display_order": order_counter,
                "children": []
            }

            parent["children"].append(node)
            stack.append((col, node))

        # Add delivery units to leaf topics (deepest granular syllabus nodes)
        def attach_delivery_units(n):
            if not n["children"]:
                n["is_topic"] = True
                n["delivery_units"] = []
                for u in DELIVERY_UNITS:
                    unit_path = f"{n['path']}/{u['slug']}"
                    u_node = {
                        "id": str(uuid.uuid5(uuid.NAMESPACE_DNS, f"aptixa.course.{unit_path}")),
                        "parent_id": n["id"],
                        "course_branch": n["course_branch"],
                        "serial_number": f"{n['serial_number']}.{u['serial']}",
                        "slug": u["slug"],
                        "title": u["title"],
                        "node_type": "unit",
                        "depth": n["depth"] + 1,
                        "path": unit_path,
                        "description": u["desc"]
                    }
                    n["delivery_units"].append(u_node)
            else:
                for c in n["children"]:
                    attach_delivery_units(c)

        for c in branch_node["children"]:
            attach_delivery_units(c)

        all_branch_trees.append(branch_node)

    return all_branch_trees

if __name__ == "__main__":
    raw_path = "/tmp/course_structure_raw.txt"
    if not os.path.exists(raw_path):
        print(f"Error: {raw_path} not found")
        sys.exit(1)

    trees = parse_tree_from_markdown(raw_path)
    print(f"Parsed {len(trees)} master branches successfully.")

    # Flatten for quick index
    flat_nodes = []
    def flatten(n):
        c_copy = list(n.get("children", []))
        units = list(n.get("delivery_units", []))
        
        flat_item = {
            "id": n["id"],
            "parent_id": n["parent_id"],
            "course_branch": n["course_branch"],
            "serial_number": n["serial_number"],
            "slug": n["slug"],
            "title": n["title"],
            "node_type": n["node_type"],
            "depth": n["depth"],
            "path": n["path"],
            "description": n["description"],
            "display_order": n.get("display_order", 0),
            "is_topic": n.get("is_topic", False),
            "children_count": len(c_copy)
        }
        flat_nodes.append(flat_item)
        for c in c_copy:
            flatten(c)
        for u in units:
            flat_nodes.append({
                "id": u["id"],
                "parent_id": u["parent_id"],
                "course_branch": u["course_branch"],
                "serial_number": u["serial_number"],
                "slug": u["slug"],
                "title": u["title"],
                "node_type": u["node_type"],
                "depth": u["depth"],
                "path": u["path"],
                "description": u["description"],
                "display_order": int(u["slug"].split('_')[0]),
                "is_topic": False,
                "children_count": 0
            })

    for b in trees:
        flatten(b)

    print(f"Total flattened database course nodes: {len(flat_nodes)}")

    # Write public/data/course_taxonomy.json
    out_json = "public/data/course_taxonomy.json"
    os.makedirs(os.path.dirname(out_json), exist_ok=True)
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump({"branches": trees, "flat_nodes": flat_nodes}, f, indent=2)
    print(f"Wrote course taxonomy to {out_json}")

    # Generate SQL seed file: supabase/migrations/005_seed_all_courses.sql
    out_sql = "supabase/migrations/005_seed_all_courses.sql"
    with open(out_sql, "w", encoding="utf-8") as f:
        f.write("-- Aptixa Master Course Taxonomy Database Seed\n")
        f.write("-- Complete Competitive Examination Learning System (10 Branches, Pure Serial Numbers)\n\n")
        
        # Write inserts in chunks of 100
        batch_size = 100
        for i in range(0, len(flat_nodes), batch_size):
            batch = flat_nodes[i:i+batch_size]
            f.write("INSERT INTO public.course_nodes (id, parent_id, course_branch, serial_number, slug, title, node_type, depth, path, description, display_order)\nVALUES\n")
            values = []
            for item in batch:
                p_id = f"'{item['parent_id']}'" if item['parent_id'] else "NULL"
                desc = item['description'].replace("'", "''")
                title = item['title'].replace("'", "''")
                val = f"  ('{item['id']}', {p_id}, '{item['course_branch']}', '{item['serial_number']}', '{item['slug']}', '{title}', '{item['node_type']}', {item['depth']}, '{item['path']}', '{desc}', {item['display_order']})"
                values.append(val)
            f.write(",\n".join(values))
            f.write("\nON CONFLICT (path) DO UPDATE SET\n")
            f.write("  title = EXCLUDED.title,\n")
            f.write("  serial_number = EXCLUDED.serial_number,\n")
            f.write("  description = EXCLUDED.description,\n")
            f.write("  node_type = EXCLUDED.node_type;\n\n")
            
    print(f"Wrote PostgreSQL seed file to {out_sql}")
