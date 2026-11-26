import json
import uuid
import os
import subprocess

def escape_sql(text):
    if text is None:
        return 'NULL'
    return "'" + str(text).replace("'", "''").replace('\\', '\\\\') + "'"

with open('scripts/questions_data/all_300_questions.json', 'r') as f:
    questions_data = json.load(f)

print(f"Loaded {len(questions_data)} questions for SQL compilation.")

CHUNK_SIZE = 50
chunks = [questions_data[i:i + CHUNK_SIZE] for i in range(0, len(questions_data), CHUNK_SIZE)]

print(f"Divided into {len(chunks)} chunks of {CHUNK_SIZE} questions.")

token = os.environ.get('SUPABASE_ACCESS_TOKEN')
if not token:
    raise ValueError("SUPABASE_ACCESS_TOKEN environment variable is required.")
project_ref = 'fszgvzgpckiqtzxlpsqa'
endpoint = f"https://api.supabase.com/v1/projects/{project_ref}/database/query"

for chunk_idx, chunk in enumerate(chunks):
    q_rows = []
    opt_rows = []
    ans_rows = []
    exp_rows = []
    src_rows = []

    for q in chunk:
        q_id = str(uuid.uuid4())
        q_rows.append(f"({escape_sql(q_id)}, {escape_sql(q['topic_id'])}, {escape_sql(q['question_text'])}, 'single_choice', {escape_sql(q['difficulty'])}, {q['marks']}, {q['negative_marks']}, 'en', 'published', NOW(), NOW())")

        opt_ids = []
        for order, opt in enumerate(q['options'], start=1):
            opt_id = str(uuid.uuid4())
            opt_ids.append(opt_id)
            opt_rows.append(f"({escape_sql(opt_id)}, {escape_sql(q_id)}, {escape_sql(opt)}, {order})")

        correct_opt_id = opt_ids[q['correct_idx']]
        ans_rows.append(f"({escape_sql(str(uuid.uuid4()))}, {escape_sql(q_id)}, {escape_sql(correct_opt_id)})")

        exp_rows.append(f"({escape_sql(str(uuid.uuid4()))}, {escape_sql(q_id)}, {escape_sql(q['explanation'])}, {escape_sql(q['solution'])})")

        src_rows.append(f"({escape_sql(str(uuid.uuid4()))}, {escape_sql(q_id)}, 'manual', 'Aptixa Curricular Lessons — Master Assessment Series 2026', 'system_editorial')")

    sql = f"""
    BEGIN;
    INSERT INTO public.questions (id, topic_id, question_text, question_type, difficulty, marks, negative_marks, language, status, created_at, updated_at)
    VALUES
    {',\n'.join(q_rows)};

    INSERT INTO public.question_options (id, question_id, option_text, option_order)
    VALUES
    {',\n'.join(opt_rows)};

    INSERT INTO public.question_answers (id, question_id, correct_option_id)
    VALUES
    {',\n'.join(ans_rows)};

    INSERT INTO public.question_explanations (id, question_id, explanation, solution)
    VALUES
    {',\n'.join(exp_rows)};

    INSERT INTO public.question_sources (id, question_id, source_type, source_reference, created_by)
    VALUES
    {',\n'.join(src_rows)};
    COMMIT;
    """

    tmp_file = f"/tmp/sql_chunk_{chunk_idx}.json"
    with open(tmp_file, 'w') as f:
        json.dump({"query": sql}, f)

    print(f"Executing chunk {chunk_idx + 1}/{len(chunks)} ({len(chunk)} questions)...")
    res = subprocess.run([
        'curl', '-s', '-S',
        '--connect-timeout', '15',
        '--max-time', '120',
        '-X', 'POST',
        endpoint,
        '-H', f'Authorization: Bearer {token}',
        '-H', 'Content-Type: application/json',
        '-d', f'@{tmp_file}'
    ], capture_output=True, text=True)

    if os.path.exists(tmp_file):
        os.remove(tmp_file)

    if res.returncode != 0 or 'error' in res.stdout.lower():
        print(f"Error executing chunk {chunk_idx}:", res.stdout or res.stderr)
        raise RuntimeError(f"Chunk {chunk_idx} failed")
    else:
        print(f"Chunk {chunk_idx + 1} inserted successfully! (res: {res.stdout.strip()[:100]})")

print("All 6 chunks executed successfully!")
