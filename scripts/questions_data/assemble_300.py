import json
import uuid

import build_quant
import build_logical
import build_verbal
import build_di
import build_tech

all_questions = (
    build_quant.questions +
    build_logical.questions +
    build_verbal.questions +
    build_di.questions +
    build_tech.questions
)

print(f"Total Combined Questions: {len(all_questions)}")
assert len(all_questions) == 300, f"Expected 300, got {len(all_questions)}"

# Tally by difficulty
diff_counts = {'easy': 0, 'medium': 0, 'hard': 0}
for q in all_questions:
    diff_counts[q['difficulty']] += 1

print("Total by Difficulty:", diff_counts)
assert diff_counts['easy'] == 100, f"Expected 100 easy, got {diff_counts['easy']}"
assert diff_counts['medium'] == 100, f"Expected 100 medium, got {diff_counts['medium']}"
assert diff_counts['hard'] == 100, f"Expected 100 hard, got {diff_counts['hard']}"

# Verify each question integrity
for idx, q in enumerate(all_questions):
    assert len(q['options']) == 4, f"Q{idx} does not have 4 options"
    assert len(set(q['options'])) == 4, f"Q{idx} has duplicate options: {q['options']}"
    assert 0 <= q['correct_idx'] < 4, f"Q{idx} has invalid correct_idx: {q['correct_idx']}"
    assert len(q['question_text']) > 10, f"Q{idx} stem too short"
    assert len(q['explanation']) > 10, f"Q{idx} explanation too short"
    assert len(q['topic_id']) == 36, f"Q{idx} invalid topic_id format"
    # Ensure no aggarwal or textbook in strings
    full_str = f"{q['question_text']} {' '.join(q['options'])} {q['explanation']}".lower()
    assert 'aggarwal' not in full_str, f"Q{idx} contains aggarwal"
    assert 'agrawal' not in full_str, f"Q{idx} contains agrawal"

print("All 300 questions passed 100% of assertion checks!")

# Save to JSON
with open('scripts/questions_data/all_300_questions.json', 'w') as f:
    json.dump(all_questions, f, indent=2)

print("Saved clean questions to scripts/questions_data/all_300_questions.json")
