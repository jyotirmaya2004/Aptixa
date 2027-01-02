import fs from 'node:fs';
import path from 'node:path';

const LMS_PATH = path.join(process.cwd(), 'data', 'lms_content.json');
const QB_PATH = path.join(process.cwd(), 'data', 'question_bank.json');
const NOW = new Date().toISOString();

const NODE_WJP = 'e1a994b9-77b1-5eb9-bb7e-c09539667691';
const NODE_ETH = '873147b7-df09-5165-ae2e-d293b489b6b8';
const NODE_CRIS = '3439fb50-329d-5f5a-a989-fd83ba7eb777';

const LESSONS = [
  {
    id: 'lesson-reason-workplace-judgment',
    course_node_id: NODE_WJP,
    title: 'Workplace Judgment & Prioritization: Eisenhower Matrix & Ownership',
    slug: 'workplace-judgment-and-prioritization',
    summary: 'Prioritize competing tasks via Urgency × Impact, communicate capacity proactively, and resolve team blockers constructively.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-wjp-1',
        title: 'Eisenhower Prioritization Matrix',
        content: '1) Urgent + Important (customer outages, today\'s deadlines): DO FIRST.  2) Important + Not Urgent (process fixes, planning): SCHEDULE.  3) Urgent + Not Important: DELEGATE.  4) Neither: DROP/DEFER.',
      },
      {
        id: 'sec-wjp-2',
        title: 'Constructive Ownership & Communication',
        content: 'When overloaded or when a teammate slips, never stay silent or blame publicly — flag conflicts early with proposed trade-offs and collaborate to unblock the milestone.',
      },
    ],
    methods: [
      {
        id: 'meth-wjp-1',
        name: 'SJT Option Elimination Filter',
        description: 'Reject extreme options (ignoring the issue, aggressive blame, or silently taking on impossible work) and pick the collaborative, proactive, goal-aligned option.',
      },
    ],
    tricks: [
      {
        id: 'trick-wjp-1',
        title: 'Transparent Trade-Off Rule',
        content: 'If two urgent tasks collide, ask the stakeholder/manager to rank them instead of guessing or missing both.',
      },
    ],
    examples: [
      {
        id: 'ex-wjp-1',
        problem: 'Manager gives an urgent report when you already have a client deadline today. Best step?',
        solution: 'Share your current client deadline transparently and ask the manager which should take priority.',
      },
    ],
  },
  {
    id: 'lesson-reason-ethics-compliance',
    course_node_id: NODE_ETH,
    title: 'Ethics, Compliance & Escalation: Integrity, Data Privacy & Whistleblowing',
    slug: 'ethical-dilemmas-and-escalation',
    summary: 'Handle conflicts of interest, data-security violations, and pressure from authority with zero-compromise integrity and proper escalation.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-eth-1',
        title: 'Zero-Compromise Compliance Principles',
        content: '1) Never accept gifts/favours that create a conflict of interest. 2) Never move sensitive/customer data to unapproved personal devices. 3) Never conceal fraud, falsification, or major security flaws.',
      },
      {
        id: 'sec-eth-2',
        title: 'Fact-Based Escalation & Accountability',
        content: 'When a mistake happens (even your own), report it IMMEDIATELY to IT/compliance/management so damage can be contained. Document facts objectively when escalating violations.',
      },
    ],
    methods: [
      {
        id: 'meth-eth-1',
        name: 'Policy-First Escalation Check',
        description: 'Ask: Does this violate law, safety, privacy, or fairness? If yes, refuse/mitigate and escalate through official compliance channels.',
      },
    ],
    tricks: [
      {
        id: 'trick-eth-1',
        title: 'Avoid "Quiet Cover-Up" Options',
        content: 'In SJT and CSAT ethics questions, any option that hides an error or bends rules for a friend/politician is ALWAYS wrong.',
      },
    ],
    examples: [
      {
        id: 'ex-eth-1',
        problem: 'Vendor offers an expensive smartphone before bidding closes. Action?',
        solution: 'Decline politely, disclose the offer under conflict-of-interest policy, and keep evaluation objective.',
      },
    ],
  },
  {
    id: 'lesson-reason-crisis-decision',
    course_node_id: NODE_CRIS,
    title: 'Crisis & Resource Decision Making: Triage, Containment & Continuity',
    slug: 'crisis-and-resource-decision-making',
    summary: 'Stabilize live crises first (human safety & service restoration), reallocate scarce resources to critical paths, and keep backup plans ready.',
    duration_minutes: 12,
    display_order: 1,
    is_published: true,
    sections: [
      {
        id: 'sec-cris-1',
        title: 'Crisis Triage Hierarchy',
        content: '1) Human life & safety FIRST. 2) Stop active bleeding / restore critical service (rollback/failover). 3) Communicate clearly with stakeholders. 4) Root-cause analysis AFTER stabilization.',
      },
      {
        id: 'sec-cris-2',
        title: 'Scarce Resource Reallocation',
        content: 'When time, budget, or headcount drops suddenly, protect the critical path by cutting/deferring low-impact polish and shifting capacity to core deliverables.',
      },
    ],
    methods: [
      {
        id: 'meth-cris-1',
        name: 'Stabilize-Then-Diagnose Sequence',
        description: 'Never delay an immediate rollback or evacuation to run a lengthy investigation during an active emergency.',
      },
    ],
    tricks: [
      {
        id: 'trick-cris-1',
        title: 'Parallel Delegation in Multi-Front Crises',
        content: 'Handle the highest-risk threat yourself immediately while dispatching a secondary team to the secondary issue.',
      },
    ],
    examples: [
      {
        id: 'ex-cris-1',
        problem: 'Live site crashes during peak flash sale. First priority?',
        solution: 'Triage and restore service (rollback/failover) first, then run post-mortem analysis.',
      },
    ],
  },
];

function makeQuestion({
  id,
  topic_id,
  question_text,
  options,
  correctIndex,
  explanation,
  difficulty = 'medium',
  tags = [],
  source = 'Aptixa Practice',
}) {
  const optObjs = options.map((text, idx) => ({
    id: `${id}-opt-${idx + 1}`,
    question_id: id,
    option_text: text,
    option_order: idx + 1,
  }));
  return {
    id,
    topic_id,
    question_text,
    question_type: 'single_choice',
    difficulty,
    marks: 1,
    negative_marks: 0.25,
    language: 'en',
    status: 'published',
    image_url: null,
    passage_context: null,
    created_at: NOW,
    updated_at: NOW,
    options: optObjs,
    correct_answers: [optObjs[correctIndex].id],
    explanation: {
      id: `${id}-exp`,
      question_id: id,
      explanation,
      solution: explanation,
    },
    tags,
    source,
    reviews: [],
  };
}

const TAG_WJP = { id: 'tag-workplace-judgment', name: 'Workplace Judgment & Prioritization', slug: 'workplace-judgment-and-prioritization' };
const TAG_ETH = { id: 'tag-ethics-compliance', name: 'Ethics, Compliance & Escalation', slug: 'ethical-dilemmas-and-escalation' };
const TAG_CRIS = { id: 'tag-crisis-decision', name: 'Crisis & Resource Decision Making', slug: 'crisis-and-resource-decision-making' };
const TAG_PYQ = { id: 'tag-pyq', name: 'PYQ', slug: 'pyq' };

const NEW_QUESTIONS = [
  // Workplace Judgment & Prioritization (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph51-wjp-1',
    topic_id: NODE_WJP,
    question_text: 'At 9:00 AM you have four tasks: (A) Live checkout bug blocking all users, (B) Formatting next week\'s team slides, (C) Routine weekly status email due tomorrow, (D) Optional lunch-session prep. Which should you handle FIRST?',
    options: ['Task A', 'Task B', 'Task C', 'Task D'],
    correctIndex: 0,
    explanation: 'Task A is both urgent and high-impact (blocking all users), so by the Eisenhower Matrix it takes top priority.',
    difficulty: 'easy',
    tags: [TAG_WJP],
  }),
  makeQuestion({
    id: 'ph51-wjp-2',
    topic_id: NODE_WJP,
    question_text: 'A teammate misses a deadline on a shared deliverable because they misunderstood the requirements. What is the MOST constructive first response?',
    options: [
      'Complain to senior leadership immediately without speaking to them',
      'Clarify the requirements together, split remaining work to hit the milestone, and update the lead transparently',
      'Redo their entire section silently overnight without telling anyone',
      'Delay your own part until they figure it out on their own',
    ],
    correctIndex: 1,
    explanation: 'Constructive teamwork clarifies the misunderstanding, recovers the deliverable collaboratively, and keeps stakeholders informed.',
    difficulty: 'easy',
    tags: [TAG_WJP],
  }),
  makeQuestion({
    id: 'ph51-wjp-3',
    topic_id: NODE_WJP,
    question_text: 'Your manager assigns an urgent new report while you are already at full capacity for a client deadline due today. What is the BEST action?',
    options: [
      'Accept both silently and miss one of the deadlines',
      'Refuse the manager\'s request abruptly',
      'Communicate your current client deadline transparently and ask the manager to help reprioritize',
      'Delegate both tasks to an intern without informing anyone',
    ],
    correctIndex: 2,
    explanation: 'Proactive capacity communication lets the manager make an informed trade-off instead of risking a silent miss.',
    difficulty: 'easy',
    tags: [TAG_WJP],
  }),
  makeQuestion({
    id: 'ph51-wjp-4',
    topic_id: NODE_WJP,
    question_text: 'During a cross-functional meeting, two senior stakeholders disagree sharply on feature scope. As the project coordinator, what should you do?',
    options: [
      'Side with the louder stakeholder to end the meeting quickly',
      'Summarize both viewpoints neutrally, tie options to project goals/constraints, and propose a data-backed decision path',
      'End the meeting without notes or next steps',
      'Postpone the project indefinitely',
    ],
    correctIndex: 1,
    explanation: 'Neutral synthesis anchored to shared project goals moves conflicting stakeholders toward resolution.',
    difficulty: 'medium',
    tags: [TAG_WJP],
  }),
  makeQuestion({
    id: 'ph51-wjp-pyq-1',
    topic_id: NODE_WJP,
    question_text: 'You notice a recurring bottleneck in your team\'s daily handoff that wastes 30 minutes every day, though nobody asked you to fix it. What should you do?',
    options: [
      'Ignore it because it is not in your job description',
      'Document the bottleneck with a practical solution and propose the improvement to your team/manager',
      'Complain about it informally to peers without suggesting fixes',
      'Change the process unilaterally without informing anyone',
    ],
    correctIndex: 1,
    explanation: 'Taking proactive ownership with a documented, practical proposal demonstrates strong workplace judgment.',
    difficulty: 'easy',
    tags: [TAG_WJP, TAG_PYQ],
    source: 'Placement SJT Archive',
  }),
  makeQuestion({
    id: 'ph51-wjp-pyq-2',
    topic_id: NODE_WJP,
    question_text: 'A subordinate submits a report with minor calculation errors two hours before a board review. What is the MOST appropriate action?',
    options: [
      'Present the flawed report as-is to teach them a lesson',
      'Point out the exact errors calmly and work with them to correct the figures before the review',
      'Reprimand them publicly in front of the entire team',
      'Cancel the board review',
    ],
    correctIndex: 1,
    explanation: 'Correcting the errors calmly with the subordinate ensures accuracy for the board while coaching them constructively.',
    difficulty: 'easy',
    tags: [TAG_WJP, TAG_PYQ],
    source: 'UPSC CSAT Decision Making Archive',
  }),

  // Ethics, Compliance & Escalation (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph51-eth-1',
    topic_id: NODE_ETH,
    question_text: 'A vendor offers you an expensive flagship smartphone as a personal gift right before contract renewal bidding closes. What MUST you do?',
    options: [
      'Accept it quietly since it will not affect your judgment',
      'Accept it and share it with your team',
      'Politely decline the gift, disclose the offer under company conflict-of-interest policy, and keep bidding objective',
      'Ask the vendor to deliver it to your home address instead',
    ],
    correctIndex: 2,
    explanation: 'Declining and disclosing preserves impartiality and complies with anti-bribery and conflict-of-interest rules.',
    difficulty: 'easy',
    tags: [TAG_ETH],
  }),
  makeQuestion({
    id: 'ph51-eth-2',
    topic_id: NODE_ETH,
    question_text: 'A colleague asks you to copy customer email lists onto a personal USB drive "so they can work faster from home." What is the RIGHT action?',
    options: [
      'Copy the file for them to be helpful',
      'Refuse to copy sensitive customer data to personal media and direct them to approved secure access channels',
      'Email the list to their personal Gmail instead',
      'Let them borrow your laptop without logging out',
    ],
    correctIndex: 1,
    explanation: 'Customer data must remain within approved, secured systems to prevent data breaches and privacy violations.',
    difficulty: 'easy',
    tags: [TAG_ETH],
  }),
  makeQuestion({
    id: 'ph51-eth-3',
    topic_id: NODE_ETH,
    question_text: 'You discover a colleague has been falsifying expense receipts, and they ask you to stay quiet because "everyone does it." What should you do?',
    options: [
      'Stay quiet to avoid workplace tension',
      'Join them so you do not miss out',
      'Report the policy violation through the designated compliance/HR channel with factual documentation',
      'Post accusations on social media',
    ],
    correctIndex: 2,
    explanation: 'Financial fraud must be escalated factually through official internal compliance or HR channels.',
    difficulty: 'easy',
    tags: [TAG_ETH],
  }),
  makeQuestion({
    id: 'ph51-eth-4',
    topic_id: NODE_ETH,
    question_text: 'While testing a release, you find a security flaw that exposes user phone numbers, and a manager suggests shipping anyway and fixing it next month. What is the MOST ethical action?',
    options: [
      'Ship it quietly and hope nobody notices',
      'Escalate the privacy/security risk clearly to security and engineering leadership and recommend blocking release until fixed',
      'Delete the test case so the build passes',
      'Leak the vulnerability publicly before telling your team',
    ],
    correctIndex: 1,
    explanation: 'User data exposure is a high-severity risk that must be escalated to leadership to prevent harm before release.',
    difficulty: 'medium',
    tags: [TAG_ETH],
  }),
  makeQuestion({
    id: 'ph51-eth-pyq-1',
    topic_id: NODE_ETH,
    question_text: 'You are an officer overseeing disaster relief distribution. A local politician pressures you to divert supplies to his area ahead of severely affected villages. What should you do?',
    options: [
      'Comply immediately to avoid political trouble',
      'Refuse politely and allocate supplies strictly based on objective need and official guidelines',
      'Split half the supplies secretly for the politician',
      'Halt all relief distribution until elections end',
    ],
    correctIndex: 1,
    explanation: 'Public resources in relief operations must be allocated strictly on objective need and fairness, resisting undue pressure.',
    difficulty: 'easy',
    tags: [TAG_ETH, TAG_PYQ],
    source: 'UPSC CSAT Decision Making Archive',
  }),
  makeQuestion({
    id: 'ph51-eth-pyq-2',
    topic_id: NODE_ETH,
    question_text: 'You accidentally email a confidential salary sheet to the wrong internal distribution list. What should you do IMMEDIATELY?',
    options: [
      'Delete the sent email from your Sent folder and say nothing',
      'Blame the email system',
      'Notify your manager and IT/compliance immediately, attempt recall/mitigation, and take full accountability',
      'Ask recipients casually next week if they opened it',
    ],
    correctIndex: 2,
    explanation: 'Immediate disclosure to IT/compliance and management enables rapid containment and demonstrates integrity.',
    difficulty: 'easy',
    tags: [TAG_ETH, TAG_PYQ],
    source: 'Placement SJT Archive',
  }),

  // Crisis & Resource Decision Making (4 Practice + 2 PYQ)
  makeQuestion({
    id: 'ph51-cris-1',
    topic_id: NODE_CRIS,
    question_text: 'An e-commerce website goes down during a peak flash sale with 10,000 active users. As incident commander, what is your FIRST priority?',
    options: [
      'Hold a 2-hour meeting to assign blame for the bug',
      'Triage and restore service immediately (e.g., rollback or failover) before running root-cause analysis',
      'Redesign the checkout UI',
      'Wait until traffic drops naturally',
    ],
    correctIndex: 1,
    explanation: 'In live operational crises, service restoration (stopping the bleeding) always precedes post-mortem root-cause analysis.',
    difficulty: 'easy',
    tags: [TAG_CRIS],
  }),
  makeQuestion({
    id: 'ph51-cris-2',
    topic_id: NODE_CRIS,
    question_text: 'Your 5-person team has 2 days left before a major client demo, and 1 key developer falls ill. How should you manage the remaining resources?',
    options: [
      'Force the ill developer to work from bed',
      'Reallocate critical-path tasks among available members, defer non-essential polish items, and inform stakeholders of scope adjustments',
      'Cancel the entire project',
      'Pretend the missing features exist during the demo',
    ],
    correctIndex: 1,
    explanation: 'Protecting the critical path by deferring nice-to-haves and communicating transparently maximizes demo success.',
    difficulty: 'easy',
    tags: [TAG_CRIS],
  }),
  makeQuestion({
    id: 'ph51-cris-3',
    topic_id: NODE_CRIS,
    question_text: 'You have a fixed ₹1,00,000 emergency budget. Option X stabilizes 80% of critical operations immediately for ₹90,000; Option Y polishes non-critical dashboards for ₹60,000. Which should you fund first?',
    options: [
      'Fund Option Y first and request more money later',
      'Fund Option X first to stabilize critical operations, keeping ₹10,000 in reserve',
      'Split ₹50,000 each so neither completes',
      'Hold the entire budget unspent',
    ],
    correctIndex: 1,
    explanation: 'Under crisis budget constraints, allocate funds to stabilizing critical operations first rather than non-critical polish.',
    difficulty: 'easy',
    tags: [TAG_CRIS],
  }),
  makeQuestion({
    id: 'ph51-cris-4',
    topic_id: NODE_CRIS,
    question_text: 'During a live client presentation, the demo environment suddenly crashes. What is the BEST immediate response?',
    options: [
      'Panic and end the call immediately',
      'Stay calm, switch smoothly to backup screenshots or recorded demo, acknowledge briefly, and continue presenting value',
      'Spend 20 minutes debugging live on screen while the client waits',
      'Blame the client\'s internet connection',
    ],
    correctIndex: 1,
    explanation: 'Pivoting calmly to prepared backups keeps the presentation focused on business value without wasting client time.',
    difficulty: 'easy',
    tags: [TAG_CRIS],
  }),
  makeQuestion({
    id: 'ph51-cris-pyq-1',
    topic_id: NODE_CRIS,
    question_text: 'As district magistrate during sudden floods, you receive simultaneous reports of a breached embankment threatening a village and a blocked highway delaying supply trucks. What should you prioritize FIRST?',
    options: [
      'Clear the highway first and check the village later',
      'Evacuate and protect human lives at the breached embankment immediately while dispatching a secondary team to clear the highway',
      'Wait for a formal written report from both sites',
      'Close both sites to traffic and take no further action',
    ],
    correctIndex: 1,
    explanation: 'Human life and safety at the breached embankment take top priority, while delegating highway clearance in parallel.',
    difficulty: 'easy',
    tags: [TAG_CRIS, TAG_PYQ],
    source: 'UPSC CSAT Decision Making Archive',
  }),
  makeQuestion({
    id: 'ph51-cris-pyq-2',
    topic_id: NODE_CRIS,
    question_text: 'A critical supplier cancels delivery 24 hours before manufacturing starts. What is the MOST effective immediate action?',
    options: [
      'Shut down the factory for the month',
      'Activate backup suppliers, use existing buffer stock to keep priority lines running, and alert production/sales leads',
      'Wait 3 days to see if the supplier changes their mind',
      'Ship incomplete products to customers',
    ],
    correctIndex: 1,
    explanation: 'Activating backup suppliers and buffer stock preserves continuity while keeping downstream teams aligned.',
    difficulty: 'easy',
    tags: [TAG_CRIS, TAG_PYQ],
    source: 'Placement SJT Archive',
  }),
];

const lms = JSON.parse(fs.readFileSync(LMS_PATH, 'utf8'));
const existingLessonIds = new Set((lms.lessons || []).map((l) => l.id));
let addedLessons = 0;
for (const lesson of LESSONS) {
  if (!existingLessonIds.has(lesson.id)) {
    lms.lessons.push(lesson);
    addedLessons++;
  }
}
fs.writeFileSync(LMS_PATH, JSON.stringify(lms, null, 2) + '\n', 'utf8');

const qb = JSON.parse(fs.readFileSync(QB_PATH, 'utf8'));
const list = Array.isArray(qb) ? qb : qb.questions;
const existingIds = new Set(list.map((q) => q.id));
let addedQ = 0;
for (const q of NEW_QUESTIONS) {
  if (!existingIds.has(q.id)) {
    list.push(q);
    addedQ++;
  }
}
fs.writeFileSync(QB_PATH, JSON.stringify(qb, null, 2) + '\n', 'utf8');

console.log(`Phase 51 complete: added ${addedLessons} lessons and ${addedQ} questions (total lessons=${lms.lessons.length}, total questions=${list.length}).`);
