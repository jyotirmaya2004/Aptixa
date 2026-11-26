import json

TOPICS = {
    'sc': 'f7f19063-9229-4606-8753-63c3f9204f38',
    'vocab': 'e4782bac-e7d9-4c5f-852f-396f5eceb4b0',
    'rc': 'ce37eeef-acd5-4d4c-8233-5c49b0713ac6',
    'jumbles': 'f0ee2114-6797-4e61-8da4-8c8cce73bfd7',
    'idioms': 'ede155b4-2aa9-40a0-8225-817d76bf441b',
}

questions = []

def add_q(topic, text, options, correct_idx, difficulty, exp, sol):
    assert len(options) == 4, f"Options length is {len(options)}"
    assert 0 <= correct_idx < 4, f"Invalid correct index {correct_idx}"
    assert difficulty in ['easy', 'medium', 'hard']
    marks = 1.0 if difficulty in ['easy', 'medium'] else 2.0
    neg_marks = 0.25 if difficulty in ['easy', 'medium'] else 0.5
    questions.append({
        'topic_id': TOPICS[topic],
        'question_text': text.strip(),
        'options': options,
        'correct_idx': correct_idx,
        'difficulty': difficulty,
        'marks': marks,
        'negative_marks': neg_marks,
        'explanation': exp.strip(),
        'solution': sol.strip()
    })

# ==================== VERBAL EASY (18 Questions) ====================
# Sentence Correction (4 Easy)
add_q('sc', 'Identify the correct option to replace the underlined part: "Neither the manager nor the employees was present at the briefing."',
      ['were present', 'was being present', 'has been present', 'is present'], 0, 'easy',
      "In 'neither... nor' constructions, the verb agrees with the closer subject. Since 'employees' is plural, the plural verb 'were present' is required.",
      "were present")

add_q('sc', 'Select the grammatically correct sentence:',
      ['She don\'t know the answer.', 'She doesn\'t knows the answer.', 'She doesn\'t know the answer.', 'She do not know the answer.'], 2, 'easy',
      "Third-person singular 'She' takes the auxiliary 'does not' (doesn't), followed by the base form of the main verb 'know'.",
      "She doesn't know the answer.")

add_q('sc', 'Choose the option that rectifies the error: "One of the student in the front row has submitted his paper."',
      ['One of the students', 'One of the student', 'Each of the student', 'None of the student'], 0, 'easy',
      "The phrase 'one of the' must be followed by a plural noun ('students') and a singular verb ('has').",
      "One of the students")

add_q('sc', 'Select the correct preposition: "The candidate is proficient _____ English and Spanish."',
      ['with', 'in', 'at', 'on'], 1, 'easy',
      "The adjective 'proficient' takes the preposition 'in' when referring to skills, arts, or languages.",
      "in")

# Synonyms & Antonyms (4 Easy)
add_q('vocab', 'Select the word most similar in meaning (SYNONYM) to "CANDID":',
      ['Deceptive', 'Frank', 'Shy', 'Arrogant'], 1, 'easy',
      "'Candid' means truthful, straightforward, and frank.",
      "Frank")

add_q('vocab', 'Choose the word opposite in meaning (ANTONYM) to "OPTIMISTIC":',
      ['Pessimistic', 'Hopeful', 'Confident', 'Serene'], 0, 'easy',
      "'Optimistic' means expecting the best; its antonym is 'pessimistic' (expecting the worst).",
      "Pessimistic")

add_q('vocab', 'Select the closest synonym for the word "BENEVOLENT":',
      ['Cruel', 'Generous', 'Miserly', 'Indifferent'], 1, 'easy',
      "'Benevolent' describes someone who is kind, charitable, and generous.",
      "Generous")

add_q('vocab', 'Select the word opposite in meaning (ANTONYM) to "EXPAND":',
      ['Enlarge', 'Contract', 'Stretch', 'Broaden'], 1, 'easy',
      "'Expand' means to become larger or spread out; its antonym is 'contract' (to shrink or become smaller).",
      "Contract")

# Idioms & Phrases (4 Easy)
add_q('idioms', 'What does the idiom "A piece of cake" mean?',
      ['A delicious dessert', 'Something very easy to accomplish', 'An expensive gift', 'A sudden challenge'], 1, 'easy',
      "'A piece of cake' is a common idiom meaning something very simple or effortlessly accomplished.",
      "Something very easy to accomplish")

add_q('idioms', 'What is the meaning of the idiom "Break the ice"?',
      ['To freeze water', 'To initiate conversation in a social setting', 'To destroy a relationship', 'To cause an accident'], 1, 'easy',
      "'Break the ice' means to relieve tension or start conversation among strangers.",
      "To initiate conversation in a social setting")

add_q('idioms', 'Choose the correct meaning of "Once in a blue moon":',
      ['Very frequently', 'Almost never / very rarely', 'During night time', 'Every calendar month'], 1, 'easy',
      "'Once in a blue moon' means an event that occurs very rarely.",
      "Almost never / very rarely")

add_q('idioms', 'What does the idiom "Spill the beans" mean?',
      ['To drop food', 'To reveal a secret prematurely', 'To plant seeds', 'To waste resources'], 1, 'easy',
      "'Spill the beans' means to disclose confidential information or reveal a secret.",
      "To reveal a secret prematurely")

# Reading Comprehension (3 Easy)
add_q('rc', 'Passage: "Renewable energy adoption has accelerated globally due to plummeting solar panel manufacturing costs and supportive policy targets."\nWhat primary factor according to the text has driven the acceleration?',
      ['High fossil fuel subsidies', 'Plummeting solar manufacturing costs', 'Decreased demand for power', 'Elimination of all power grids'], 1, 'easy',
      "The passage explicitly states that adoption accelerated due to 'plummeting solar panel manufacturing costs'.",
      "Plummeting solar manufacturing costs")

add_q('rc', 'Passage: "Deep sleep cycles facilitate neural detoxification and memory consolidation in the human cerebral cortex."\nWhich cognitive function is specifically supported during deep sleep according to the excerpt?',
      ['Muscle growth', 'Memory consolidation', 'Reflex acceleration', 'Sight restoration'], 1, 'easy',
      "The passage directly attributes 'memory consolidation' to deep sleep cycles.",
      "Memory consolidation")

add_q('rc', 'Passage: "Effective corporate governance requires transparent reporting, independent audit committees, and aligned executive remuneration."\nWhich of the following is NOT mentioned in the excerpt?',
      ['Transparent reporting', 'Independent audit committees', 'Guaranteed stock appreciation', 'Aligned executive remuneration'], 2, 'easy',
      "'Guaranteed stock appreciation' is not mentioned in the passage.",
      "Guaranteed stock appreciation")

# Para Jumbles (3 Easy)
add_q('jumbles', 'Rearrange the sentences into a logical paragraph:\nP: He decided to start an enterprise.\nQ: After graduating from university,\nR: Within three years, it became profitable.\nS: Amit acquired practical industry experience.',
      ['Q - S - P - R', 'P - Q - R - S', 'S - Q - R - P', 'R - P - Q - S'], 0, 'easy',
      "Logical chronology: Q (After graduating) -> S (Amit acquired experience) -> P (He decided to start an enterprise) -> R (Within three years, it became profitable).",
      "Q - S - P - R")

add_q('jumbles', 'Order the fragments logically:\n1. The alarm rang loudly\n2. and rushed to catch the morning train.\n3. She woke up immediately\n4. at six in the morning.',
      ['1 - 4 - 3 - 2', '3 - 2 - 1 - 4', '4 - 1 - 2 - 3', '2 - 3 - 1 - 4'], 0, 'easy',
      "1 (The alarm rang loudly) 4 (at six in the morning) 3 (She woke up immediately) 2 (and rushed to catch the morning train).",
      "1 - 4 - 3 - 2")

add_q('jumbles', 'Arrange into a coherent sequence:\nA: It poured without interruption for four hours.\nB: The morning sky was overcast with dark clouds.\nC: By afternoon, the streets were inundated.\nD: Soon, heavy rain started to fall.',
      ['B - D - A - C', 'A - B - C - D', 'D - C - B - A', 'B - A - D - C'], 0, 'easy',
      "B describes the initial state (overcast), D notes the onset of rain, A gives the duration of pouring, and C describes the aftermath (flooded streets). Sequence: B - D - A - C.",
      "B - D - A - C")

# ==================== VERBAL MEDIUM (19 Questions) ====================
# Sentence Correction (4 Med)


add_q('sc', 'Identify the grammatically correct sentence:',
      ['Having finished the report, the committee submitted the findings to the board.', 'Having finished the report, the findings were submitted by the committee.', 'The report having been finished, the committee were submitting the findings.', 'Finishing the report, the findings was submitted by the committee.'], 0, 'medium',
      "In the first sentence, the participial phrase 'Having finished the report' correctly modifies the logical subject 'the committee'. The second option creates a dangling modifier.",
      "Having finished the report, the committee submitted the findings to the board.")

add_q('sc', 'Choose the correct form: "The data collected from the field trials _____ that the hypothesis is valid."',
      ['indicates', 'indicate', 'is indicating', 'are indicated'], 1, 'medium',
      "In formal English and academic writing, 'data' is the plural of 'datum' and takes the plural verb 'indicate'.",
      "indicate")

add_q('sc', 'Select the option that fixes the error: "He is not only famous for his poetry but also for his humanitarian deeds."',
      ['famous not only for his poetry but also for', 'not only famous for his poetry but also', 'famous for not only his poetry but also', 'not only famous because of his poetry but also'], 0, 'medium',
      "Parallelism requires 'not only' and 'but also' to precede equivalent structures: 'famous not only for his poetry but also for his humanitarian deeds'.",
      "famous not only for his poetry but also for")

add_q('sc', 'Identify the correct sentence using the subjunctive mood:',
      ['The committee recommended that the budget is approved.', 'The committee recommended that the budget be approved.', 'The committee recommended that the budget was approved.', 'The committee recommended that the budget being approved.'], 1, 'medium',
      "Mandative verbs like 'recommend', 'insist', and 'demand' require the subjunctive bare infinitive 'be approved'.",
      "The committee recommended that the budget be approved.")

# Synonyms & Antonyms (4 Med)
add_q('vocab', 'Select the word that is closest in meaning to "PRAGMATIC":',
      ['Theoretical', 'Practical', 'Idealistic', 'Visionary'], 1, 'medium',
      "'Pragmatic' means dealing with things sensibly and realistically based on practical considerations.",
      "Practical")

add_q('vocab', 'Choose the word that is an ANTONYM to "EPHEMERAL":',
      ['Fleeting', 'Transient', 'Permanent', 'Momentary'], 2, 'medium',
      "'Ephemeral' means lasting for a very short time; its antonym is 'permanent'.",
      "Permanent")

add_q('vocab', 'Select the word most nearly opposite in meaning to "LOQUACIOUS":',
      ['Taciturn', 'Eloquent', 'Voluble', 'Garrulous'], 0, 'medium',
      "'Loquacious' means tending to talk a great deal; its antonym is 'taciturn' (reserved or uncommunicative in speech).",
      "Taciturn")

add_q('vocab', 'Find the closest SYNONYM for the word "UBIQUITOUS":',
      ['Omnipresent', 'Scarce', 'Localized', 'Singular'], 0, 'medium',
      "'Ubiquitous' means present, appearing, or found everywhere; synonymous with 'omnipresent'.",
      "Omnipresent")

# Idioms & Phrases (4 Med)
add_q('idioms', 'What is the precise meaning of the idiom "To burn the candle at both ends"?',
      ['To manage lighting efficiently', 'To exhaust oneself by working excessively hard early and late', 'To waste financial resources foolishly', 'To cause an intentional fire'], 1, 'medium',
      "To 'burn the candle at both ends' means to overwork oneself by rising early and working late without adequate rest.",
      "To exhaust oneself by working excessively hard early and late")

add_q('idioms', 'Choose the correct meaning of "To beat around the bush":',
      ['To avoid addressing the main issue directly', 'To clear vegetation in a forest', 'To attack an enemy stealthily', 'To search for lost items in the woods'], 0, 'medium',
      "'Beat around the bush' means discussing irrelevant matters to avoid talking about what is important.",
      "To avoid addressing the main issue directly")

add_q('idioms', 'What does the expression "Devil\'s advocate" signify?',
      ['An evil legal professional', 'Someone who argues an opposing viewpoint for the sake of thorough debate', 'A person who promotes harmful actions', 'A mediator who settles disputes'], 1, 'medium',
      "A 'devil's advocate' is someone who presents a counterargument to test the strength of the prevailing proposition.",
      "Someone who argues an opposing viewpoint for the sake of thorough debate")

add_q('idioms', 'What is meant by the idiom "To bite the bullet"?',
      ['To accept something unavoidable and unpleasant with fortitude', 'To consume dangerous substances', 'To express sudden anger', 'To engage in military combat'], 0, 'medium',
      "'Bite the bullet' means to face a difficult or grim situation with courage and endurance.",
      "To accept something unavoidable and unpleasant with fortitude")

# Reading Comprehension (4 Med)
add_q('rc', 'Passage: "Algorithmic decision-making in credit scoring can replicate historical societal inequities unless the training datasets are deliberately sanitized and balanced for socioeconomic representation."\nWhat is the central implication of the passage?',
      ['Algorithms are intrinsically unbiased and objective.', 'Historical biases can be automated and perpetuated by algorithms.', 'Credit scoring should be discontinued completely.', 'Training data has no bearing on model outcomes.'], 1, 'medium',
      "The passage argues that without active sanitization, algorithms will mirror and replicate historical inequities.",
      "Historical biases can be automated and perpetuated by algorithms.")

add_q('rc', 'Passage: "While microfinance has expanded access to working capital for rural entrepreneurs, empirical studies show that without financial literacy training, repayment stress often negates consumption smoothing."\nAccording to the author, what is essential to realize the full benefits of microfinance?',
      ['Unrestricted loan sizes', 'Financial literacy training', 'Higher interest rates', 'Collateral requirements'], 1, 'medium',
      "The passage explicitly highlights that without financial literacy training, the benefits of microfinance are undermined by repayment stress.",
      "Financial literacy training")

add_q('rc', 'Passage: "The paradox of choice posits that while autonomy in selection is inherently satisfying, an overabundance of options induces cognitive fatigue and diminishes post-purchase contentment."\nWhich outcome is associated with an overabundance of options?',
      ['Enhanced decision certainty', 'Elevated long-term contentment', 'Cognitive fatigue', 'Zero regret'], 2, 'medium',
      "The author explicitly notes that too many options induce 'cognitive fatigue' and lower satisfaction.",
      "Cognitive fatigue")

add_q('rc', 'Passage: "Urban sprawl fragments natural ecosystems, transforming continuous wildlife corridors into isolated habitat islands that are vulnerable to genetic bottlenecks."\nWhat consequence does habitat fragmentation have on wildlife populations according to the excerpt?',
      ['Increased genetic diversity', 'Vulnerability to genetic bottlenecks', 'Rapid expansion of territory', 'Elimination of predation'], 1, 'medium',
      "The excerpt states that isolated habitat islands become 'vulnerable to genetic bottlenecks'.",
      "Vulnerability to genetic bottlenecks")

# Para Jumbles (3 Med)
add_q('jumbles', 'Arrange the sentences into a logical sequence:\n1. This reliance, however, exposes systems to systemic cyber vulnerabilities.\n2. Modern infrastructure relies extensively on cloud-native compute networks.\n3. Consequently, regulatory bodies are mandating stringent zero-trust frameworks.\n4. Distributed architectures deliver unmatched scalability and uptime.',
      ['2 - 4 - 1 - 3', '4 - 1 - 2 - 3', '2 - 1 - 4 - 3', '1 - 3 - 2 - 4'], 0, 'medium',
      "Sentence 2 introduces cloud networks. Sentence 4 expands on their benefit (scalability). Sentence 1 introduces the counterpoint (vulnerabilities). Sentence 3 concludes with the regulatory response. Sequence: 2 - 4 - 1 - 3.",
      "2 - 4 - 1 - 3")

add_q('jumbles', 'Order the arguments into a coherent thesis:\nP: As carbon pricing mechanisms mature worldwide,\nQ: industrial emitters are compelled to transition to low-emission technologies,\nR: which in turn drives massive capital deployment into green hydrogen,\nS: fundamentally reshaping global commodity supply chains.',
      ['P - Q - R - S', 'Q - P - S - R', 'S - R - Q - P', 'P - R - Q - S'], 0, 'medium',
      "The sentences form a clear causal chain: P (carbon pricing) leads to Q (compelled transition), which triggers R (capital deployment), resulting in S (reshaping supply chains).",
      "P - Q - R - S")

add_q('jumbles', 'Arrange the fragments into a logical paragraph:\nA: Nonetheless, without interpretability, deployment in healthcare remains constrained.\nB: Deep neural networks have achieved diagnostic parity with expert radiologists.\nC: Trust in clinical AI demands auditable rationale for every diagnostic classification.\nD: This breakthrough promises to alleviate critical radiologist shortages in developing regions.',
      ['B - D - A - C', 'B - A - D - C', 'C - A - B - D', 'D - B - A - C'], 0, 'medium',
      "B introduces diagnostic parity. D explains the positive outcome (alleviating shortages). A introduces the constraint (lack of interpretability). C explains why trust requires auditable rationale. Sequence: B - D - A - C.",
      "B - D - A - C")

# ==================== VERBAL HARD (18 Questions) ====================
# Sentence Correction (4 Hard)
add_q('sc', 'Identify the sentence with correct grammatical construction and modifier placement:',
      ['Stretching across the canyon, the engineer inspected the suspension bridge with binoculars.', 'Using binoculars, the engineer inspected the suspension bridge stretching across the canyon.', 'The engineer inspected the suspension bridge stretching across the canyon using binoculars.', 'Stretching across the canyon with binoculars, the suspension bridge was inspected by the engineer.'], 1, 'hard',
      "Option 2 correctly places 'Using binoculars' next to the agent 'the engineer' and 'stretching across the canyon' directly after 'the suspension bridge'. The other options create misplaced modifiers.",
      "Using binoculars, the engineer inspected the suspension bridge stretching across the canyon.")

add_q('sc', 'Choose the sentence that correctly utilizes parallelism in complex coordination:',
      ['The fiscal reform aimed at reducing sovereign debt, to stabilize the currency, and fostering foreign investment.', 'The fiscal reform aimed at reducing sovereign debt, stabilizing the currency, and fostering foreign investment.', 'The fiscal reform aimed to reduce sovereign debt, stabilizing the currency, and fostering foreign investment.', 'The fiscal reform aimed at the reduction of sovereign debt, to stabilize the currency, and foster foreign investment.'], 1, 'hard',
      "Parallelism demands identical grammatical forms for coordinated gerunds: 'reducing', 'stabilizing', and 'fostering'.",
      "The fiscal reform aimed at reducing sovereign debt, stabilizing the currency, and fostering foreign investment.")

add_q('sc', 'Select the option that corrects the pronoun-antecedent and case error: "Whomever completes the quantitative assessment first will receive the fellowship."',
      ['Whoever completes the quantitative assessment first will receive the fellowship.', 'Whomever will complete the quantitative assessment first will receive the fellowship.', 'Whosoever completes the quantitative assessment first shall be received by the fellowship.', 'Whoever complete the quantitative assessment first will receive the fellowship.'], 0, 'hard',
      "The pronoun acts as the subject of the finite verb 'completes' in the noun clause, requiring the subjective case 'Whoever', not 'Whomever'.",
      "Whoever completes the quantitative assessment first will receive the fellowship.")

add_q('sc', 'Identify the grammatically flawless sentence:',
      ['Scarcely had the keynote speaker commenced his address when the power failed.', 'Scarcely had the keynote speaker commenced his address than the power failed.', 'No sooner had the keynote speaker commenced his address when the power failed.', 'Scarcely did the keynote speaker commenced his address when the power failed.'], 0, 'hard',
      "'Scarcely had... when' is the correct correlative pair for past perfect inversion. 'No sooner' pairs with 'than', not 'when'.",
      "Scarcely had the keynote speaker commenced his address when the power failed.")

# Synonyms & Antonyms (4 Hard)
add_q('vocab', 'Select the word that is most nearly OPPOSITE in meaning to "OBSEQUIOUS":',
      ['Servile', 'Assertive', 'Sycophantic', 'Fawning'], 1, 'hard',
      "'Obsequious' means obedient or attentive to an excessive or submissive degree. Its antonym is 'assertive' (confident and forceful).",
      "Assertive")

add_q('vocab', 'Choose the closest SYNONYM for "EQUANIMITY":',
      ['Agitation', 'Composure', 'Hostility', 'Anxiety'], 1, 'hard',
      "'Equanimity' denotes mental calmness, composure, and evenness of temper, especially in a difficult situation.",
      "Composure")

add_q('vocab', 'Select the word most nearly opposite in meaning to "INCHOATE":',
      ['Rudimentary', 'Formless', 'Fully formed', 'Incipient'], 2, 'hard',
      "'Inchoate' means just begun and so not fully formed or developed. Its antonym is 'fully formed' or 'mature'.",
      "Fully formed")

add_q('vocab', 'Find the closest SYNONYM for "PERSPICACIOUS":',
      ['Insightful', 'Obtuse', 'Ambiguous', 'Deceitful'], 0, 'hard',
      "'Perspicacious' means having a ready insight into and understanding of things; discerning and shrewd.",
      "Insightful")

# Idioms & Phrases (3 Hard)
add_q('idioms', 'What does the Latinate idiom "Sui generis" denote in contemporary analytical discourse?',
      ['Of common ancestry', 'Unique and constituting a class of its own', 'Inherently contradictory', 'Subject to strict legal precedent'], 1, 'hard',
      "'Sui generis' means unique, of its own kind, in a class by itself.",
      "Unique and constituting a class of its own")

add_q('idioms', 'What is the precise meaning of the idiom "To cross the Rubicon"?',
      ['To undertake an exploratory voyage', 'To pass an irrevocable point of no return', 'To seek divine forgiveness', 'To resolve a diplomatic standoff'], 1, 'hard',
      "'Crossing the Rubicon' refers to Julius Caesar's historic crossing, denoting taking an irreversible step that commits one to a specific course of action.",
      "To pass an irrevocable point of no return")

add_q('idioms', 'Choose the accurate meaning of the phrase "Pyrrhic victory":',
      ['A triumphant victory achieved without any losses', 'A victory won at such devastating cost that it equals defeat', 'A victory achieved through psychological warfare', 'A sporting contest decided by penalty shoots'], 1, 'hard',
      "A 'Pyrrhic victory' is a success achieved at such catastrophic toll to the victor that it is tantamount to defeat.",
      "A victory won at such devastating cost that it equals defeat")

# Reading Comprehension (4 Hard)
add_q('rc', 'Passage: "Epistemic humility demands that investigators decouple their institutional prestige from the validity of their empirical assertions. In post-normal science, where facts are uncertain, values in dispute, and stakes high, reflexive peer review transcending disciplinary silos is the sole antidote to cognitive capture."\nWhich of the following best encapsulates the author\'s primary thesis?',
      ['Institutional prestige is the most reliable proxy for scientific truth.', 'Empirical validation must be insulated from cross-disciplinary review.', 'Reflexive cross-disciplinary peer review is critical to counteract cognitive capture when stakes are high.', 'Scientific consensus cannot be achieved under uncertain conditions.'], 2, 'hard',
      "The author explicitly advocates that 'reflexive peer review transcending disciplinary silos is the sole antidote to cognitive capture' under high-stakes, uncertain conditions.",
      "Reflexive cross-disciplinary peer review is critical to counteract cognitive capture when stakes are high.")

add_q('rc', 'Passage: "The financialization of commodity derivatives has weakened the price discovery mechanism historically anchored in physical supply-demand equilibrium, instead subjecting agricultural goods to exogenous macroeconomic portfolio rebalancing shocks."\nWhat has been the principal effect of commodity financialization according to the passage?',
      ['Strengthened correlation with seasonal harvest patterns', 'Stabilization of spot market pricing for farmers', 'Disruption of price discovery by speculative capital and portfolio shocks', 'Complete elimination of derivative contracts'], 2, 'hard',
      "The passage argues that financialization has subjected commodities to exogenous portfolio rebalancing shocks rather than physical market fundamentals.",
      "Disruption of price discovery by speculative capital and portfolio shocks")

add_q('rc', 'Passage: "The doctrine of stare decisis imparts stability and predictability to jurisprudence; yet, an inflexible adherence to precedent risks calcifying judicial doctrine in the face of tectonic social shifts."\nWhat tension is highlighted by the author?',
      ['The conflict between statutory legislation and executive orders', 'The balance between legal predictability and social responsiveness', 'The supremacy of international law over domestic courts', 'The elimination of judicial review in appellate cases'], 1, 'hard',
      "The author juxtaposes the 'stability and predictability' of precedent with the danger of 'calcifying judicial doctrine in the face of tectonic social shifts'.",
      "The balance between legal predictability and social responsiveness")

add_q('rc', 'Passage: "In asymmetric cryptography, the security of the cryptosystem hinges on the computational intractability of mathematical problems like discrete logarithms or prime factorization, rather than on the secrecy of the algorithm itself."\nWhat foundational principle of modern cryptosystems does the author describe?',
      ['Security through obscurity', 'Kerckhoffs\'s principle based on mathematical intractability', 'Symmetric key rotation frequency', 'Quantum supremacy'], 1, 'hard',
      "The principle that the system remains secure even if the algorithm is public, relying purely on mathematical hardness, is Kerckhoffs's principle.",
      "Kerckhoffs's principle based on mathematical intractability")

# Para Jumbles (3 Hard)
add_q('jumbles', 'Synthesize into a coherent philosophical argument:\n1. This solipsistic trap dissolves only when consciousness recognizes its constitutive interdependence with the external world.\n2. Cartesian doubt begins by radicalizing skepticism to the point where only the thinking self survives.\n3. Yet, this radical reduction creates the enduring epistemological chasm between mind and matter.\n4. Consequently, phenomenology redefines being not as isolated cogito, but as Being-in-the-world.',
      ['2 - 3 - 1 - 4', '2 - 1 - 3 - 4', '4 - 2 - 3 - 1', '3 - 2 - 4 - 1'], 0, 'hard',
      "Sentence 2 introduces Cartesian doubt. Sentence 3 notes the resulting chasm. Sentence 1 points out how the solipsistic trap dissolves. Sentence 4 provides the resulting phenomenological conclusion. Sequence: 2 - 3 - 1 - 4.",
      "2 - 3 - 1 - 4")

add_q('jumbles', 'Order the macroeconomic propositions into a logical sequence:\nA: When central banks lower policy rates to the zero lower bound, conventional monetary transmission stalls.\nB: Under such conditions, fiscal policy must assume the primary burden of aggregate demand stabilization.\nC: Liquidity preference becomes absolute as economic agents hoard cash balances regardless of interest rate shifts.\nD: This phenomenon, classically termed the liquidity trap, renders bond purchases ineffective.',
      ['A - C - D - B', 'A - B - C - D', 'C - A - D - B', 'B - A - C - D'], 0, 'hard',
      "A introduces the zero lower bound problem. C explains why (liquidity preference becomes absolute). D categorizes this as the liquidity trap. B concludes with the policy prescription (fiscal stimulus). Sequence: A - C - D - B.",
      "A - C - D - B")

add_q('jumbles', 'Arrange into a coherent sociopolitical narrative:\nI. The sudden collapse of the Bretton Woods fixed exchange regime unanchored international currencies.\nII. Decoupled from gold, sovereign fiat currencies fluctuated according to market-determined capital flows.\nIII. This volatility necessitated the rapid expansion of foreign exchange futures and derivative hedging markets.\nIV. In turn, global financial centers experienced an unprecedented surge in speculative currency transactions.',
      ['I - II - III - IV', 'II - I - IV - III', 'I - III - II - IV', 'IV - III - I - II'], 0, 'hard',
      "Chronological and causal progression: I (collapse of Bretton Woods) -> II (fiat currency fluctuation) -> III (necessity of hedging markets) -> IV (surge in speculative transactions). Sequence: I - II - III - IV.",
      "I - II - III - IV")

print(f"Verbal questions loaded: {len(questions)}")
diff_counts = {'easy': 0, 'medium': 0, 'hard': 0}
for q in questions:
    diff_counts[q['difficulty']] += 1
print(f"Verbal difficulty counts: {diff_counts}")
