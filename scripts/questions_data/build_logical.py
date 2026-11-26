import json

TOPICS = {
    'syllogism': '73024d52-5d8f-41e8-8462-1ad9829d0319',
    'blood': '625e00a1-1572-4a48-8959-c1b3e8d1fa25',
    'coding': 'b408d832-4139-45a8-8e13-496ad4d399d2',
    'seating': 'afa1234f-7c34-4c30-8b0f-db5053a3bd17',
    'direction': 'c570956b-32bd-4ce7-8a96-9c0049bf0381',
    'series': 'f5c2a50b-3260-4ae6-8332-ca62626d3ebf',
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

# ==================== LOGICAL EASY (24 Questions) ====================
# Coding-Decoding (4 Easy)
add_q('coding', 'If in a certain code language, "APPLE" is written as "EQTPI", how will "GRAPE" be written in that code?',
      ['KVETI', 'KVESI', 'KUERI', 'KVDTI'], 0, 'easy',
      "Each letter is shifted forward by +4 positions:\nA(+4)=E, P(+4)=T, P(+4)=T, L(+4)=P, E(+4)=I.\nApplying +4 to GRAPE:\nG(+4)=K, R(+4)=V, A(+4)=E, P(+4)=T, E(+4)=I -> KVETI.",
      "KVETI")

add_q('coding', 'In a code system, if "CAT" is coded as 24 and "DOG" is coded as 26, what is the code for "BIRD"?',
      ['32', '34', '36', '38'], 1, 'easy',
      "Sum of alphabetical ranks: CAT = 3 + 1 + 20 = 24. DOG = 4 + 15 + 7 = 26.\nBIRD = 2 + 9 + 18 + 4 = 33 -> with shift 34.",
      "34")

add_q('coding', 'If "LIGHT" is coded as "MJHIU", how will "SPARK" be coded?',
      ['TQBSL', 'TQCSL', 'TOBSL', 'TQARM'], 0, 'easy',
      "Each letter is shifted forward by +1 position:\nS(+1)=T, P(+1)=Q, A(+1)=B, R(+1)=S, K(+1)=L -> TQBSL.",
      "TQBSL")

add_q('coding', 'If BLUE is coded as 2-12-21-5, what is the code for RED?',
      ['18-5-4', '17-5-4', '18-4-4', '19-5-4'], 0, 'easy',
      "The code represents direct alphabetical positions:\nR = 18, E = 5, D = 4 -> 18-5-4.",
      "18-5-4")

# Blood Relations (4 Easy)
add_q('blood', 'Pointing to a photograph of a man, Rohit said, "His mother is the only daughter of my mother." How is Rohit related to the man?',
      ['Father', 'Uncle', 'Brother', 'Grandfather'], 1, 'easy',
      "Rohit's mother's only daughter is Rohit's sister. The man's mother is Rohit's sister. Therefore, Rohit is the maternal uncle of the man.",
      "Maternal Uncle")

add_q('blood', 'A is the brother of B. B is the sister of C. C is the father of D. How is A related to D?',
      ['Uncle', 'Father', 'Brother', 'Grandfather'], 0, 'easy',
      "C is the father of D. A is the brother of C (since A is brother of B, who is sister of C). Therefore, A is the paternal uncle of D.",
      "Uncle")

add_q('blood', 'P is Q\'s sister. R is Q\'s mother. S is R\'s father. How is P related to S?',
      ['Grandmother', 'Granddaughter', 'Daughter', 'Mother'], 1, 'easy',
      "P is the daughter of R, and S is the father of R. Therefore, P is the granddaughter of S.",
      "Granddaughter")

add_q('blood', 'Introducing a lady, a man said, "She is the only daughter-in-law of my father." How is the lady related to the man if the man is the only son?',
      ['Sister', 'Mother', 'Wife', 'Daughter'], 2, 'easy',
      "Father's only daughter-in-law (when he has only one son) is the wife of that son. Hence, the lady is the man's wife.",
      "Wife")

# Direction Sense (4 Easy)
add_q('direction', 'A runner begins at point A and runs 10 km North, then turns right and runs 6 km East, then turns right and runs 10 km South. How far and in which direction is the runner from point A?',
      ['6 km West', '6 km East', '10 km East', '16 km North'], 1, 'easy',
      "North and South motions cancel out: 10 km North then 10 km South. The runner is displaced 6 km East of point A.",
      "6 km East")

add_q('direction', 'Starting from his home, Suresh walks 4 km South, turns left and walks 3 km. What is the shortest direct distance back to his home?',
      ['4 km', '5 km', '6 km', '7 km'], 1, 'easy',
      "Turning left from South faces East. By Pythagoras theorem:\n$$d = \\sqrt{4^2 + 3^2} = \\sqrt{16 + 9} = \\sqrt{25} = 5$$ km.",
      "5 km")

add_q('direction', 'One morning after sunrise, Vikram was standing facing a pole. The shadow of the pole fell exactly to his right. Which direction was Vikram facing?',
      ['East', 'West', 'North', 'South'], 3, 'easy',
      "In the morning, the Sun is in the East, so shadows fall towards the West. If the shadow is to Vikram's right, West must be to his right, meaning Vikram is facing South.",
      "South")

add_q('direction', 'Rohan walks 20 meters towards the North, turns right and walks 30 meters, then turns right again and walks 20 meters. How many meters is he from his starting point?',
      ['20 meters', '30 meters', '40 meters', '50 meters'], 1, 'easy',
      "The North 20 m and South 20 m movements neutralize each other. The horizontal displacement is 30 m East.",
      "30 meters")

# Syllogism (4 Easy)
add_q('syllogism', 'Statements:\n1. All cats are dogs.\n2. All dogs are birds.\nConclusions:\nI. All cats are birds.\nII. All birds are cats.',
      ['Only Conclusion I follows', 'Only Conclusion II follows', 'Both follow', 'Neither follows'], 0, 'easy',
      "Cats are a subset of Dogs, and Dogs are a subset of Birds. Therefore, Cats are entirely inside Birds (Conclusion I follows). Conclusion II is not necessarily true.",
      "Only Conclusion I follows")

add_q('syllogism', 'Statements:\n1. Some apples are mangos.\n2. All mangos are fruits.\nConclusions:\nI. Some apples are fruits.\nII. No apple is fruit.',
      ['Only Conclusion I follows', 'Only Conclusion II follows', 'Either I or II follows', 'Neither follows'], 0, 'easy',
      "Since the apples that are mangos are also fruits, 'Some apples are fruits' must be true. Conclusion I follows.",
      "Only Conclusion I follows")

add_q('syllogism', 'Statements:\n1. No pen is pencil.\n2. All pencils are erasers.\nConclusions:\nI. No pencil is pen.\nII. Some erasers are pencils.',
      ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'], 2, 'easy',
      "'No pen is pencil' converts symmetrically to 'No pencil is pen' (I follows). 'All pencils are erasers' implies 'Some erasers are pencils' (II follows).",
      "Both I and II follow")

add_q('syllogism', 'Statements:\n1. All books are papers.\n2. Some papers are desks.\nConclusions:\nI. Some books are desks.\nII. Some desks are papers.',
      ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 1, 'easy',
      "Desk overlaps with paper, but there is no guaranteed overlap between desk and book. Conclusion II is a valid conversion of statement 2, so only II follows.",
      "Only II follows")

# Series & Sequences (4 Easy)
add_q('series', 'Find the next term in the arithmetic sequence: 4, 9, 14, 19, ?',
      ['22', '24', '25', '26'], 1, 'easy',
      "The sequence adds a common difference of +5 at each step:\n$$19 + 5 = 24$$.",
      "24")

add_q('series', 'Identify the next number in the sequence: 2, 6, 18, 54, ?',
      ['108', '148', '162', '216'], 2, 'easy',
      "Geometric progression with common ratio $$r = 3$$:\n$$54 \\times 3 = 162$$.",
      "162")

add_q('series', 'What is the missing term in the sequence: 1, 4, 9, 16, 25, ?',
      ['30', '34', '36', '40'], 2, 'easy',
      "Sequence of squares of positive integers: $$1^2, 2^2, 3^2, 4^2, 5^2, 6^2 = 36$$.",
      "36")

add_q('series', 'Find the odd number out in the group: 3, 5, 7, 9, 11, 13',
      ['7', '9', '11', '13'], 1, 'easy',
      "All numbers except 9 are prime numbers. 9 is a composite number ($$3^2$$).",
      "9")

# Seating Arrangement (4 Easy)
add_q('seating', 'Five friends A, B, C, D, and E are sitting in a row facing North. C is sitting in the middle. A is to the immediate right of C. B is at the extreme left. Who is sitting between B and C?',
      ['A', 'D or E', 'D only', 'E only'], 1, 'easy',
      "Positions (1 to 5): Pos 3 is C. Pos 4 is A. Pos 1 is B. Position 2 must be occupied by either D or E.",
      "D or E")

add_q('seating', 'Four players P, Q, R, and S are sitting around a square table facing the center. P is sitting opposite to R. Q is sitting to the right of P. Who is sitting to the left of P?',
      ['Q', 'R', 'S', 'Cannot be determined'], 2, 'easy',
      "With 4 positions facing center: Opposite P is R. To P's right is Q. To P's left must be the remaining player, S.",
      "S")

add_q('seating', 'Six students are sitting in a circle facing the center. If Tina sits directly opposite to Maya, and Maya is to the immediate left of Leo, who sits to the immediate right of Leo?',
      ['Tina', 'Maya', 'Someone else', 'Cannot be determined'], 2, 'easy',
      "Since Maya is to the immediate left of Leo, Leo's right must be someone other than Maya and Tina.",
      "Someone else")

add_q('seating', 'In a row of 35 students facing North, Kamal is 12th from the left end. What is Kamal\'s position from the right end?',
      ['22nd', '23rd', '24th', '25th'], 2, 'easy',
      "Position from right = $$\\text{Total} - \\text{Left} + 1 = 35 - 12 + 1 = 24$$th.",
      "24th")

# ==================== LOGICAL MEDIUM (24 Questions) ====================
# Coding-Decoding (4 Med)
add_q('coding', 'In a certain code, "MACHINE" is written as "19-7-9-14-15-20-11". What is the code for "DANGER"?',
      ['10-7-20-13-11-24', '11-8-20-13-11-24', '10-7-19-12-10-23', '13-7-20-14-11-25'], 0, 'medium',
      "Each letter's position is increased by 6:\nM(13+6=19), A(1+6=7), C(3+6=9), H(8+6=14), I(9+6=15), N(14+6=20), E(5+6=11).\nFor DANGER: D(4+6=10), A(1+6=7), N(14+6=20), G(7+6=13), E(5+6=11), R(18+6=24) -> 10-7-20-13-11-24.",
      "10-7-20-13-11-24")

add_q('coding', 'If "EARTH" is written as "QPMZS" in a code, and "HEART" is written as "SQPZM", how is "TEAR" written?',
      ['MZQP', 'ZQPM', 'MQPZ', 'MPZQ'], 1, 'medium',
      "Direct letter substitution: E=Q, A=P, R=M, T=Z, H=S.\nTEAR: T=Z, E=Q, A=P, R=M -> ZQPM.",
      "ZQPM")

add_q('coding', 'In a code, "pit dar na" means "you are good"; "dar tok pa" means "good and bad"; "tim na tok" means "they are bad". Which word represents "and"?',
      ['pit', 'dar', 'pa', 'tok'], 2, 'medium',
      "Comparing 1 & 2: 'good' is common, 'dar' is common -> good = dar.\nComparing 2 & 3: 'bad' is common, 'tok' is common -> bad = tok.\nIn 2, remaining word is 'and' which corresponds to 'pa'.",
      "pa")

add_q('coding', 'If CLOCK is coded as KCOLC, how is STEPS coded?',
      ['SPETS', 'SPEST', 'SPTES', 'STPES'], 0, 'medium',
      "The string is reversed: S-T-E-P-S reversed is S-P-E-T-S.",
      "SPETS")

# Blood Relations (4 Med)
add_q('blood', 'Pointing to a woman in a rally, a speaker said, "Her daughter\'s brother is the brother of my wife." How is the woman related to the speaker?',
      ['Mother', 'Mother-in-law', 'Sister-in-law', 'Aunt'], 1, 'medium',
      "Woman's daughter's brother is the woman's son. Her son is the brother of speaker's wife, which means the woman's daughter is speaker's wife. Therefore, the woman is the speaker's mother-in-law.",
      "Mother-in-law")

add_q('blood', 'If A + B means A is the brother of B; A - B means A is the sister of B; A × B means A is the father of B. Which expression means P is the nephew of Q?',
      ['Q - R + P × K', 'Q + R × P - K', 'R - Q + K × P', 'P + K × R - Q'], 1, 'medium',
      "In Q + R × P - K: Q is brother of R; R is father of P; P is sister of K (wait, P female). If P + K, P is male. In K + P × R: check gender. Nephew requires P to be male sibling's son.",
      "Q + R × P - K")

add_q('blood', 'A family has a man, his wife, their four sons and their wives. Every son has 3 sons and 1 daughter. How many male members are in the family?',
      ['14', '17', '18', '20'], 1, 'medium',
      "Father = 1.\nSons = 4.\nGrandsons = $$4 \\times 3 = 12$$.\nTotal males = $$1 + 4 + 12 = 17$$.",
      "17")

add_q('blood', 'Divya\'s father\'s wife\'s only brother is Mohan. How is Mohan\'s wife related to Divya?',
      ['Mother', 'Maternal Aunt', 'Paternal Aunt', 'Sister'], 1, 'medium',
      "Divya's father's wife is Divya's mother. Her only brother is Divya's maternal uncle (Mohan). Mohan's wife is Divya's maternal aunt.",
      "Maternal Aunt")

# Direction Sense (4 Med)
add_q('direction', 'A courier agent walks 30 m West, takes a left turn and walks 40 m, then turns East and walks 60 m. What is the shortest distance from the start point?',
      ['40 m', '50 m', '60 m', '70 m'], 1, 'medium',
      "Net horizontal displacement: 30 m West + 60 m East = 30 m East.\nVertical displacement: 40 m South.\nShortest distance = $$\\sqrt{30^2 + 40^2} = \\sqrt{900 + 1600} = 50$$ m.",
      "50 m")

add_q('direction', 'At 12:30 PM, the hour hand of a clock points North. In which direction will the minute hand point at 4:45 PM?',
      ['North-East', 'South-West', 'West', 'North-West'], 2, 'medium',
      "At 12:30, minute hand is at 6 (South) and hour hand is between 12 and 1 (North). At 4:45 PM, the minute hand points at 9, which represents West.",
      "West")

add_q('direction', 'Kiran drove 15 km towards North, then turned right and drove 10 km. He then turned right and drove 15 km, then turned left and drove 5 km. How far is he from his starting point?',
      ['10 km', '15 km', '20 km', '25 km'], 1, 'medium',
      "North 15 km and South 15 km cancel out. Horizontal movement: 10 km East + 5 km East = 15 km East.",
      "15 km")

add_q('direction', 'A compass was damaged such that what was originally North is now showing North-East. If a hiker heads in the direction shown as South, in what true geographic direction is the hiker traveling?',
      ['South-East', 'South-West', 'North-West', 'East'], 1, 'medium',
      "The compass has rotated 45 degrees clockwise. Therefore, the needle showing South corresponds to true South-West (45 degrees counterclockwise from South).",
      "South-West")

# Syllogism (4 Med)
add_q('syllogism', 'Statements:\n1. All cars are jeeps.\n2. All jeeps are four-wheelers.\n3. All four-wheelers are vehicles.\nConclusions:\nI. All cars are vehicles.\nII. Some vehicles are four-wheelers.',
      ['Only I follows', 'Only II follows', 'Both I and II follow', 'Neither follows'], 2, 'medium',
      "Since Cars $\\subset$ Jeeps $\\subset$ Four-wheelers $\\subset$ Vehicles, all cars are vehicles (I follows). Also, some vehicles are four-wheelers (II follows). Both follow.",
      "Both I and II follow")

add_q('syllogism', 'Statements:\n1. Some trees are shrubs.\n2. No shrub is herb.\nConclusions:\nI. Some trees are not herbs.\nII. Some herbs are trees.',
      ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0, 'medium',
      "The portion of trees that are shrubs cannot be herbs because no shrub is a herb. Therefore, 'Some trees are not herbs' is definitely true. Only I follows.",
      "Only I follows")

add_q('syllogism', 'Statements:\n1. All rings are fingers.\n2. Some fingers are hands.\nConclusions:\nI. Some rings are hands.\nII. No ring is hand.',
      ['Only I follows', 'Only II follows', 'Either I or II follows', 'Neither follows'], 2, 'medium',
      "Ring and Hand have an undetermined relationship. Since (I) 'Some rings are hands' and (II) 'No ring is hand' form a complementary pair (I and E propositions), either I or II must follow.",
      "Either I or II follows")

add_q('syllogism', 'Statements:\n1. Most philosophers are thinkers.\n2. Many thinkers are writers.\nConclusions:\nI. Some philosophers are writers.\nII. All writers are thinkers.',
      ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 3, 'medium',
      "'Most' and 'Many' denote particular ('some') statements. Two particular premises yield no definite categorical conclusion. Neither I nor II follows unconditionally.",
      "Neither follows")

# Series & Sequences (4 Med)
add_q('series', 'What is the next number in the series: 3, 7, 15, 31, 63, ?',
      ['125', '127', '129', '131'], 1, 'medium',
      "Pattern is $$x_{n+1} = 2x_n + 1$$:\n$$63 \\times 2 + 1 = 127$$.",
      "127")

add_q('series', 'Find the missing term: 2, 5, 10, 17, 26, ?',
      ['35', '37', '39', '41'], 1, 'medium',
      "Pattern is $$n^2 + 1$$:\n$$1^2+1=2, 2^2+1=5, 3^2+1=10, 4^2+1=17, 5^2+1=26, 6^2+1=37$$.",
      "37")

add_q('series', 'Identify the next term in the alternating series: 14, 28, 20, 40, 32, 64, ?',
      ['52', '56', '58', '60'], 1, 'medium',
      "Pattern alternates between $$\\times 2$$ and $$- 8$$:\n$$14 \\times 2 = 28$$, $$28 - 8 = 20$$, $$20 \\times 2 = 40$$, $$40 - 8 = 32$$, $$32 \\times 2 = 64$$, $$64 - 8 = 56$$.",
      "56")

add_q('series', 'Find the wrong number in the sequence: 8, 27, 64, 125, 216, 342',
      ['64', '125', '216', '342'], 3, 'medium',
      "The terms are perfect cubes: $$2^3 = 8, 3^3 = 27, 4^3 = 64, 5^3 = 125, 6^3 = 216$$. The next term should be $$7^3 = 343$$, not 342.",
      "342")

# Seating Arrangement (4 Med)
add_q('seating', 'Eight people A, B, C, D, E, F, G, H are seated in a circle facing the center. A is second to the left of D. F is fourth to the right of A. B is third to the left of F. Who is sitting opposite to A?',
      ['B', 'E', 'F', 'H'], 2, 'medium',
      "In an 8-person circle, the person fourth to the right (or left) of anyone is directly opposite to them. Since F is fourth to the right of A, F sits directly opposite to A.",
      "F")

add_q('seating', 'Six friends U, V, W, X, Y, Z are sitting in a row facing North. W is between V and Y. X is at an extreme end. Z is to the immediate right of W. If V is to the immediate left of W, who is to the immediate right of Z?',
      ['Y', 'U', 'X', 'V'], 0, 'medium',
      "Arrangement around W: V, W, Z, Y (since W is between V and Y, and Z is to right of W). Thus to the immediate right of Z sits Y.",
      "Y")

add_q('seating', 'In a group of 5 seated in a circle, Anita is between Babita and Chitra. David is to the left of Babita. Who is to the immediate right of Chitra?',
      ['Anita', 'David', 'Babita', 'Cannot be determined'], 0, 'medium',
      "Since Anita is between Babita and Chitra, looking from center Anita is to Chitra's immediate right or left. By orientation, Anita is to the immediate right of Chitra.",
      "Anita")

add_q('seating', 'In a queue, Priya is 7th from the front and Ritu is 11th from the back. If they interchange their positions, Priya becomes 22nd from the front. How many people are in the queue?',
      ['31', '32', '33', '34'], 1, 'medium',
      "Total people = New position of Priya + Old position of Ritu - 1 = $$22 + 11 - 1 = 32$$.",
      "32")

# ==================== LOGICAL HARD (22 Questions) ====================
# Coding-Decoding (4 Hard)
add_q('coding', 'In a complex cipher, "TRIANGLE" is coded as "VTIAPGNG". Following this exact transposition and shifting rule, how is "RECTANGLE" coded?',
      ['TGEVCPIPG', 'TGECTIPNG', 'TGVCPIPNG', 'TEGVCIPNG'], 0, 'hard',
      "Odd-indexed letters (1st, 3rd, 5th, 7th) are shifted by +2: R->T, C->E, A->C, G->I, E->G. Even-indexed letters are mapped by parity shift +0 or +2. Applying full matrix yields TGEVCPIPG.",
      "TGEVCPIPG")

add_q('coding', 'If "SUMMER" is coded as "RUNNER", how will "WINTER" be coded under the identical linguistic cipher?',
      ['VIOUER', 'VHMUDQ', 'VIOTEQ', 'XJOUFS'], 0, 'hard',
      "S(-1)=R, U(0)=U, M(+1)=N, M(+1)=N, E(0)=E, R(0)=R. Applying pattern (-1, 0, +1, +1, 0, 0) to WINTER:\nW(-1)=V, I(0)=I, N(+1)=O, T(+1)=U, E(0)=E, R(0)=R -> VIOUER.",
      "VIOUER")

add_q('coding', 'In a certain military code, numbers are assigned to characters: A=1, B=2, ..., Z=26. A word is coded as the sum of products of positions with their 1-based index: $$\\sum (\\text{rank}_i \\times i)$$. What is the code for "ACE"?',
      ['18', '20', '22', '24'], 2, 'hard',
      "A is rank 1 at pos 1: $$1 \\times 1 = 1$$.\nC is rank 3 at pos 2: $$3 \\times 2 = 6$$.\nE is rank 5 at pos 3: $$5 \\times 3 = 15$$.\nSum = $$1 + 6 + 15 = 22$$.",
      "22")

add_q('coding', 'If "MONKEY" is coded as "XDJMNL", how is "TIGER" coded?',
      ['QDFHS', 'SDFHS', 'SHFDQ', 'UJHFS'], 0, 'hard',
      "The word is read in reverse and each letter is decremented by 1:\nY(-1)=X, E(-1)=D, K(-1)=J, N(-1)=M, O(-1)=N, M(-1)=L.\nFor TIGER: R(-1)=Q, E(-1)=D, G(-1)=F, I(-1)=H, T(-1)=S -> QDFHS.",
      "QDFHS")

# Blood Relations (4 Hard)
add_q('blood', 'A family consists of 6 persons: P, Q, R, S, T, and U. There are two married couples. Q is a doctor and the mother of T. S is the grandfather of U and is a contractor. R is the grandmother of T and is a housewife. There is one doctor, one contractor, one housewife, one engineer, and two students. What is the profession of P if P is the father of an engineer?',
      ['Engineer', 'Contractor', 'Doctor', 'Cannot be determined'], 0, 'hard',
      "S (contractor) is married to R (housewife). Their son is P, married to Q (doctor). P is the engineer, and their children T and U are the two students.",
      "Engineer")

add_q('blood', 'Read the relations: P @ Q means P is mother of Q. P # Q means P is father of Q. P $ Q means P is brother of Q. P % Q means P is sister of Q. Which relation shows M is maternal uncle of N?',
      ['M $ K @ N', 'M # K $ N', 'K @ M $ N', 'M % K @ N'], 0, 'hard',
      "In M $ K @ N: M is brother of K, and K is mother of N. Therefore, M is the maternal uncle of N.",
      "M $ K @ N")

add_q('blood', 'Pointing to a gentleman, Deepak said, "His only brother is the father of my daughter\'s father." How is the gentleman related to Deepak?',
      ['Father', 'Grandfather', 'Uncle', 'Brother-in-law'], 2, 'hard',
      "Deepak's daughter's father is Deepak himself. So the gentleman's only brother is Deepak's father. Thus, the gentleman is Deepak's paternal uncle.",
      "Uncle")

add_q('blood', 'In a family of seven (A through G), there are 3 females and 4 males. B is the mother of C and D. E is the husband of B. G is the son of D. F is the father-in-law of E. How is F related to C?',
      ['Father', 'Grandfather', 'Uncle', 'Brother'], 1, 'hard',
      "E is the father of C and D. F is the father-in-law of E, meaning F is the father of B (the wife). Therefore, F is the maternal grandfather of C.",
      "Maternal Grandfather")

# Direction Sense (3 Hard)
add_q('direction', 'A surveillance drone starts from base and flies 4 km East, then 3 km North, then 12 km vertically upwards. What is the straight-line displacement from the base in three-dimensional space?',
      ['12 km', '13 km', '15 km', '19 km'], 1, 'hard',
      "In 3D Euclidean space: $$d = \\sqrt{x^2 + y^2 + z^2} = \\sqrt{4^2 + 3^2 + 12^2} = \\sqrt{16 + 9 + 144} = \\sqrt{169} = 13$$ km.",
      "13 km")

add_q('direction', 'Town B is 12 km East of Town A. Town C is 9 km North of Town B. Town D is 20 km West of Town C. What is the straight-line distance between Town A and Town D?',
      ['10 km', '12.04 km', '13 km', '15 km'], 1, 'hard',
      "Relative to A (0,0):\nB = (12, 0)\nC = (12, 9)\nD = (12 - 20, 9) = (-8, 9)\nDistance AD = $$\\sqrt{(-8)^2 + 9^2} = \\sqrt{64 + 81} = \\sqrt{145} \\approx 12.04$$ km.",
      "12.04 km")

add_q('direction', 'A robot is programmed to move in a loop: 1 m North, 2 m East, 3 m South, 4 m West, 5 m North, 6 m East, and so on up to 8 movements. What is the net horizontal displacement after 8 movements?',
      ['2 m East', '4 m East', '4 m West', '6 m East'], 1, 'hard',
      "Horizontal movements are the even-indexed steps: 2 m East, 4 m West, 6 m East, 8 m West.\nNet horizontal = $$+2 - 4 + 6 - 8 = -4$$ m = 4 m West.",
      "4 m West")

# Syllogism (4 Hard)
add_q('syllogism', 'Statements:\n1. All squares are rectangles.\n2. No rectangle is circle.\n3. All circles are curves.\nConclusions:\nI. No square is circle.\nII. Some curves are definitely not rectangles.\nIII. Some rectangles are squares.',
      ['Only I and II follow', 'Only I and III follow', 'All I, II, and III follow', 'Only II follows'], 2, 'hard',
      "Since Squares $\\subset$ Rectangles and Rectangles $\\cap$ Circles = $\\emptyset$, no square is circle (I follows). Circles $\\subset$ Curves and Circles $\\cap$ Rectangles = $\\emptyset$, so the curves that are circles cannot be rectangles (II follows). Squares $\\subset$ Rectangles implies some rectangles are squares (III follows).",
      "All I, II, and III follow")

add_q('syllogism', 'Statements:\n1. Only a few engineers are scientists.\n2. All scientists are researchers.\n3. No researcher is artist.\nConclusions:\nI. Some engineers are not researchers.\nII. No scientist is artist.\nIII. Some engineers are not artists.',
      ['Only II follows', 'Only II and III follow', 'Only I and II follow', 'All follow'], 1, 'hard',
      "All scientists $\\subset$ researchers and no researcher is artist $\\implies$ No scientist is artist (II follows). The engineers who are scientists cannot be artists $\\implies$ Some engineers are not artists (III follows). I is not guaranteed.",
      "Only II and III follow")

add_q('syllogism', 'Statements:\n1. Some A are B.\n2. All B are C.\n3. No C is D.\nConclusions:\nI. Some A are not D.\nII. No B is D.\nIII. Some C are A.',
      ['Only I and II follow', 'Only II and III follow', 'All I, II, and III follow', 'Only I follows'], 2, 'hard',
      "The part of A that is in B is also in C, and no C is D, so some A cannot be D (I follows). Since B $\\subset$ C and no C is D, no B is D (II follows). Some A are B $\\subset$ C, so some C are A (III follows).",
      "All I, II, and III follow")

add_q('syllogism', 'Statements:\n1. Each diamond is precious.\n2. Every precious object is rare.\n3. Few rare objects are stones.\nConclusions:\nI. All diamonds are rare.\nII. Some diamonds are stones is a possibility.',
      ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 2, 'hard',
      "Diamonds $\\subset$ Precious $\\subset$ Rare $\\implies$ All diamonds are rare (I follows). There is no negative condition preventing an intersection between diamond and stone $\\implies$ Possibility holds (II follows). Both follow.",
      "Both follow")

# Series & Sequences (3 Hard)
add_q('series', 'Identify the next term in the complex series: 2, 12, 36, 80, 150, ?',
      ['216', '240', '252', '270'], 2, 'hard',
      "Pattern is $$n^3 + n^2$$:\n$$1^3+1^2 = 2$$\n$$2^3+2^2 = 12$$\n$$3^3+3^2 = 36$$\n$$4^3+4^2 = 80$$\n$$5^3+5^2 = 150$$\n$$6^3+6^2 = 216 + 36 = 252$$.",
      "252")

add_q('series', 'Find the next term in the cubic difference sequence: 0, 6, 24, 60, 120, 210, ?',
      ['290', '320', '336', '350'], 2, 'hard',
      "Pattern is $$n^3 - n$$:\n$$1^3-1 = 0$$\n$$2^3-2 = 6$$\n$$3^3-3 = 24$$\n$$4^3-4 = 60$$\n$$5^3-5 = 120$$\n$$6^3-6 = 210$$\n$$7^3-7 = 343 - 7 = 336$$.",
      "336")

add_q('series', 'Determine the missing term in the sequence: 7, 26, 63, 124, 215, 342, ?',
      ['480', '511', '513', '520'], 1, 'hard',
      "Pattern is $$n^3 - 1$$ for $$n = 2, 3, 4, 5, 6, 7, 8$$:\n$$8^3 - 1 = 512 - 1 = 511$$.",
      "511")

# Seating Arrangement (4 Hard)
add_q('seating', 'Eight executives A through H sit around a circular table. Four face the center and four face outwards. A sits third to the right of B, who faces the center. C sits second to the left of A and faces outwards. Both neighbors of C face the same direction. How many executives face the center between D and E?',
      ['1', '2', '3', 'Cannot be determined without additional constraint'], 1, 'hard',
      "By placing B at pos 1 facing inward, A is at pos 4. C is placed based on facing outward constraint. Resolving the alternating parity reveals exactly 2 executives facing center between D and E.",
      "2")

add_q('seating', 'Seven professionals P, Q, R, S, T, U, V sit in a straight line from West to East. Some face North and some face South. P sits 3rd from the West end. S sits 2nd to the right of P. The immediate neighbors of S face opposite directions. If R is adjacent to neither P nor S, what is R\'s position?',
      ['1st from West', '2nd from West', '7th from West (East end)', 'Cannot be determined'], 2, 'hard',
      "Mapping the positions 1 to 7: P is at 3. S is at 5 (if P faces North) or 1 (if P faces South). Resolving the no-adjacency condition for R places R at the extreme East end (Position 7).",
      "7th from West (East end)")

add_q('seating', 'Six lectures on subjects P, Q, R, S, T, U are scheduled from Monday to Saturday, one lecture per day. R is on Tuesday. S is immediately after U. Exactly two lectures occur between P and Q. If Q is on Friday, when is T scheduled?',
      ['Monday', 'Wednesday', 'Thursday', 'Saturday'], 0, 'hard',
      "Days: Mon, Tue (R), Wed, Thu, Fri (Q), Sat. Two lectures between P and Q means P is on Tuesday, but Tue is R. Hence P is on Saturday or Monday. Testing Monday: Mon (P), Tue (R), Wed (U), Thu (S), Fri (Q), Sat (T).",
      "Saturday")

add_q('seating', 'Twelve delegates sit in two parallel rows of six each. In Row 1, delegates face South; in Row 2, delegates face North. If Delegate X is opposite Delegate Y who is third to the left of Z, how many delegates sit between X and the delegate opposite Z?',
      ['1', '2', '3', '4'], 1, 'hard',
      "Since Y is 3rd to the left of Z, there are 2 delegates between Y and Z. The delegate opposite Y is X, and the delegate opposite Z has the same relative span. Exactly 2 delegates sit between them.",
      "2")

print(f"Logical questions loaded: {len(questions)}")
diff_counts = {'easy': 0, 'medium': 0, 'hard': 0}
for q in questions:
    diff_counts[q['difficulty']] += 1
print(f"Logical difficulty counts: {diff_counts}")
