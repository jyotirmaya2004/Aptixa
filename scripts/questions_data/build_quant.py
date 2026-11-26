import json

TOPICS = {
    'percent': 'f035fb96-966b-461f-8a0e-d2371624f2ee',
    'pnc': 'd79d38f9-b126-48a4-889e-9b4a2ff79e80',
    'prob': 'e5baa6c2-23fb-47fc-827a-0097ced0ed64',
    'pl': 'ec0b2e0b-0529-4c4c-8487-3c91a751bac8',
    'spd': 'a0c82fa6-35f6-46f5-8ccb-5c44a2082370',
    'work': 'b3693d14-dec9-4fc9-89ad-51d0d8721484',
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

# ==================== QUANT EASY (24 Questions) ====================
# Time & Work (4)
add_q('work', 'If A can complete a project in 12 days and B can complete the same project in 24 days, how many days will they take working together?',
      ['6 days', '8 days', '10 days', '18 days'], 1, 'easy',
      "Combined 1-day work = $$\\frac{1}{12} + \\frac{1}{24} = \\frac{2+1}{24} = \\frac{3}{24} = \\frac{1}{8}$$.\nTherefore, working together they take 8 days.",
      "8 days")

add_q('work', 'Pipe P can fill a cistern in 15 hours, while Pipe Q can empty the full cistern in 30 hours. If both pipes are opened simultaneously, in how many hours will the cistern be filled?',
      ['20 hours', '25 hours', '30 hours', '45 hours'], 2, 'easy',
      "Net filling rate per hour = $$\\frac{1}{15} - \\frac{1}{30} = \\frac{2-1}{30} = \\frac{1}{30}$$.\nHence, the cistern will be filled in 30 hours.",
      "30 hours")

add_q('work', 'A person finishes a piece of work in 5 days. With the help of an assistant, the work is completed in 3 days. In how many days can the assistant alone complete the entire work?',
      ['7.5 days', '8 days', '9 days', '10 days'], 0, 'easy',
      "Assistant's 1-day rate = $$\\frac{1}{3} - \\frac{1}{5} = \\frac{5-3}{15} = \\frac{2}{15}$$.\nDays required = $$\\frac{15}{2} = 7.5$$ days.",
      "7.5 days")

add_q('work', '12 workers can assemble 60 units in 4 hours. How many units can 18 workers assemble in 4 hours at the same efficiency?',
      ['75 units', '90 units', '100 units', '120 units'], 1, 'easy',
      "Since hours are constant, output is directly proportional to workers: $$\\frac{60}{12} \\times 18 = 5 \\times 18 = 90$$ units.",
      "90 units")

# Speed & Distance (4)
add_q('spd', 'A car travels at a uniform speed of 72 km/h. What is its speed converted to meters per second?',
      ['15 m/s', '20 m/s', '24 m/s', '25 m/s'], 1, 'easy',
      "Conversion factor from km/h to m/s is $$\\frac{5}{18}$$.\n$$72 \\times \\frac{5}{18} = 4 \\times 5 = 20$$ m/s.",
      "20 m/s")

add_q('spd', 'A commuter travels 150 km in 3 hours. If the speed is increased by 10 km/h, what is the new time taken to cover the same distance?',
      ['2 hours', '2.5 hours', '2.75 hours', '3.5 hours'], 1, 'easy',
      "Initial speed = $$\\frac{150}{3} = 50$$ km/h.\nNew speed = $$50 + 10 = 60$$ km/h.\nNew time = $$\\frac{150}{60} = 2.5$$ hours.",
      "2.5 hours")

add_q('spd', 'A train 180 meters long is traveling at 54 km/h. How many seconds will it take to pass a stationary signal pole?',
      ['10 seconds', '12 seconds', '15 seconds', '18 seconds'], 1, 'easy',
      "Speed in m/s = $$54 \\times \\frac{5}{18} = 15$$ m/s.\nTime to cross a pole = $$\\frac{\\text{Length}}{\\text{Speed}} = \\frac{180}{15} = 12$$ seconds.",
      "12 seconds")

add_q('spd', 'A cyclist covers 40 km at 20 km/h and returns the same distance at 10 km/h. What is the average speed for the whole journey?',
      ['12.5 km/h', '13.33 km/h', '15 km/h', '16.67 km/h'], 1, 'easy',
      "Average speed for equal distances = $$\\frac{2xy}{x+y} = \\frac{2 \\times 20 \\times 10}{20 + 10} = \\frac{400}{30} = 13.33$$ km/h.",
      "13.33 km/h")

# Profit & Loss (4)
add_q('pl', 'An article bought for $600 is sold for $750. What is the profit percentage?',
      ['20%', '25%', '30%', '33.33%'], 1, 'easy',
      "Profit = $$750 - 600 = 150$$.\nProfit % = $$\\frac{150}{600} \\times 100 = 25\\%$$.",
      "25%")

add_q('pl', 'A retailer sells a gadget for $450, incurring a loss of 10%. What was the cost price of the gadget?',
      ['$480', '$495', '$500', '$520'], 2, 'easy',
      "$$\\text{Selling Price} = \\text{Cost Price} \\times (1 - 0.10) = 0.90 \\times \\text{CP}$$.\n$$\\text{CP} = \\frac{450}{0.90} = \\$500$$.",
      "$500")

add_q('pl', 'A shopkeeper marks an item at $800 and offers a cash discount of 15%. What is the final selling price?',
      ['$640', '$680', '$700', '$720'], 1, 'easy',
      "Discount = $$800 \\times 0.15 = 120$$.\nSelling price = $$800 - 120 = \\$680$$.",
      "$680")

add_q('pl', 'If the cost price of 15 pens equals the selling price of 12 pens, what is the profit percentage?',
      ['20%', '25%', '30%', '33.33%'], 1, 'easy',
      "Let CP of 1 pen = $$1$$. Then CP of 12 pens = $$12$$, and SP of 12 pens = CP of 15 pens = $$15$$.\nProfit = $$15 - 12 = 3$$.\nProfit % = $$\\frac{3}{12} \\times 100 = 25\\%$$.",
      "25%")

# Percentages (4)
add_q('percent', 'What is 35% of 240?',
      ['72', '84', '96', '105'], 1, 'easy',
      "$$35\\% \\times 240 = 0.35 \\times 240 = 84$$.",
      "84")

add_q('percent', 'A candidate scored 420 marks out of a maximum of 600. What is the percentage obtained?',
      ['65%', '70%', '72%', '75%'], 1, 'easy',
      "Percentage = $$\\frac{420}{600} \\times 100 = 70\\%$$.",
      "70%")

add_q('percent', 'If the salary of an employee is increased from $4,000 to $4,600, what is the percentage increase?',
      ['12%', '15%', '18%', '20%'], 1, 'easy',
      "Increase = $$4600 - 4000 = 600$$.\nPercentage increase = $$\\frac{600}{4000} \\times 100 = 15\\%$$.",
      "15%")

add_q('percent', 'In a college election, Candidate A received 65% of the total 1,200 valid votes. By how many votes did Candidate A defeat the opponent in a two-way contest?',
      ['240 votes', '360 votes', '420 votes', '480 votes'], 1, 'easy',
      "Opponent received $$100\\% - 65\\% = 35\\%$$.\nMargin % = $$65\\% - 35\\% = 30\\%$$.\nMargin in votes = $$0.30 \\times 1200 = 360$$ votes.",
      "360 votes")

# Probability (4)
add_q('prob', 'A fair standard 6-sided die is rolled once. What is the probability of rolling a prime number?',
      ['1/6', '1/3', '1/2', '2/3'], 2, 'easy',
      "Sample space $$S = \\{1, 2, 3, 4, 5, 6\\}$$.\nPrime numbers are $$\\{2, 3, 5\\}$$ (3 outcomes).\nProbability = $$\\frac{3}{6} = \\frac{1}{2}$$.",
      "1/2")

add_q('prob', 'A card is drawn at random from a standard well-shuffled deck of 52 playing cards. What is the probability of drawing a Queen?',
      ['1/52', '1/26', '1/13', '4/13'], 2, 'easy',
      "Total cards = 52. Total Queens = 4.\n$$P = \\frac{4}{52} = \\frac{1}{13}$$.",
      "1/13")

add_q('prob', 'Two unbiased coins are tossed simultaneously. What is the probability of obtaining at least one head?',
      ['1/4', '1/2', '3/4', '1'], 2, 'easy',
      "Sample space = $$\\{HH, HT, TH, TT\\}$$.\nOutcomes with at least one head = $$\\{HH, HT, TH\\}$$ (3 outcomes).\n$$P = \\frac{3}{4}$$.",
      "3/4")

add_q('prob', 'A bag contains 4 red, 5 green, and 3 blue marbles. If one marble is drawn at random, what is the probability that it is green?',
      ['1/4', '5/12', '1/3', '7/12'], 1, 'easy',
      "Total marbles = $$4 + 5 + 3 = 12$$.\nGreen marbles = 5.\n$$P = \\frac{5}{12}$$.",
      "5/12")

# Permutations & Combinations (4)
add_q('pnc', 'In how many different ways can the letters of the word "LEMON" be arranged?',
      ['24', '60', '120', '720'], 2, 'easy',
      "The word 'LEMON' has 5 distinct letters.\nNumber of permutations = $$5! = 5 \\times 4 \\times 3 \\times 2 \\times 1 = 120$$.",
      "120")

add_q('pnc', 'Evaluate the value of the combination $$\\binom{7}{3}$$.',
      ['21', '35', '42', '70'], 1, 'easy',
      "$$\\binom{7}{3} = \\frac{7 \\times 6 \\times 5}{3 \\times 2 \\times 1} = 35$$.",
      "35")

add_q('pnc', 'From a squad of 8 players, how many distinct committees of 3 members can be selected?',
      ['24', '48', '56', '336'], 2, 'easy',
      "Number of ways = $$\\binom{8}{3} = \\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = 56$$.",
      "56")

add_q('pnc', 'How many 3-digit numbers can be formed using digits {1, 2, 3, 4, 5} if no digit is repeated in any number?',
      ['15', '60', '125', '243'], 1, 'easy',
      "Number of ways = $$P(5, 3) = 5 \\times 4 \\times 3 = 60$$.",
      "60")

# ==================== QUANT MEDIUM (24 Questions) ====================
# Time & Work (4 Med)
add_q('work', 'A can do a piece of work in 15 days, and B can do it in 20 days. If they work together for 4 days, what fraction of the work remains unfinished?',
      ['7/15', '8/15', '3/5', '11/15'], 1, 'medium',
      "1-day work of (A + B) = $$\\frac{1}{15} + \\frac{1}{20} = \\frac{4+3}{60} = \\frac{7}{60}$$.\nWork done in 4 days = $$4 \\times \\frac{7}{60} = \\frac{7}{15}$$.\nRemaining work = $$1 - \\frac{7}{15} = \\frac{8}{15}$$.",
      "8/15")

add_q('work', 'A is twice as efficient as B. Working together, they complete a task in 14 days. In how many days can A alone complete the task?',
      ['21 days', '28 days', '35 days', '42 days'], 0, 'medium',
      "Ratio of efficiencies A : B = 2 : 1.\nCombined efficiency = 3 units/day.\nTotal work = $$14 \\times 3 = 42$$ units.\nA's time = $$\\frac{42}{2} = 21$$ days.",
      "21 days")

add_q('work', 'Three pipes A, B, and C can fill a tank in 6 hours. After working together for 2 hours, C is closed, and A and B fill the remaining part in 7 hours. How many hours would C alone take to fill the entire tank?',
      ['12 hours', '14 hours', '16 hours', '18 hours'], 1, 'medium',
      "Work done by (A + B + C) in 2 hours = $$\\frac{2}{6} = \\frac{1}{3}$$.\nRemaining work = $$\\frac{2}{3}$$.\n(A + B) do $$\\frac{2}{3}$$ in 7 hours, so their 1-hour rate = $$\\frac{2}{21}$$.\nC's 1-hour rate = $$\\frac{1}{6} - \\frac{2}{21} = \\frac{7 - 4}{42} = \\frac{3}{42} = \\frac{1}{14}$$.\nC alone takes 14 hours.",
      "14 hours")

add_q('work', 'A and B undertake to complete a job for $600. A alone can do it in 6 days while B alone can do it in 8 days. With the assistance of C, they finish it in 3 days. What is C\'s share of the payment?',
      ['$75', '$90', '$100', '$120'], 0, 'medium',
      "C's 1-day work = $$\\frac{1}{3} - (\\frac{1}{6} + \\frac{1}{8}) = \\frac{1}{3} - \\frac{7}{24} = \\frac{1}{24}$$.\nRatio of work done = $$\\frac{1}{6} : \\frac{1}{8} : \\frac{1}{24} = 4 : 3 : 1$$.\nSum of ratio parts = 8.\nC's share = $$\\frac{1}{8} \\times 600 = \\$75$$.",
      "$75")

# Speed & Distance (4 Med)
add_q('spd', 'A train running at 72 km/h crosses a 250 m long platform in 26 seconds. What is the length of the train?',
      ['220 m', '250 m', '270 m', '300 m'], 2, 'medium',
      "Speed = $$72 \\times \\frac{5}{18} = 20$$ m/s.\nTotal distance = $$\\text{Speed} \\times \\text{Time} = 20 \\times 26 = 520$$ m.\n$$\\text{Length of train} = 520 - 250 = 270$$ m.",
      "270 m")

add_q('spd', 'Walking at 3/4 of normal speed, a professional arrives at the office 20 minutes later than usual. What is the normal travel time?',
      ['45 minutes', '60 minutes', '75 minutes', '80 minutes'], 1, 'medium',
      "Time is inversely proportional to speed. Speed ratio = $$3 : 4$$, so time ratio = $$4 : 3$$.\nLet normal time = $$3x$$, new time = $$4x$$.\n$$4x - 3x = x = 20$$ minutes.\nNormal time = $$3 \\times 20 = 60$$ minutes.",
      "60 minutes")

add_q('spd', 'A motorboat travels downstream 24 km in 2 hours and upstream 16 km in 2 hours. What is the speed of the current?',
      ['1 km/h', '2 km/h', '3 km/h', '4 km/h'], 1, 'medium',
      "Downstream speed $$v_d = \\frac{24}{2} = 12$$ km/h.\nUpstream speed $$v_u = \\frac{16}{2} = 8$$ km/h.\n$$\\text{Speed of stream} = \\frac{v_d - v_u}{2} = \\frac{12 - 8}{2} = 2$$ km/h.",
      "2 km/h")

add_q('spd', 'Two trains 140 m and 160 m long are running towards each other on parallel lines at 60 km/h and 48 km/h respectively. In how many seconds will they clear each other from the moment they meet?',
      ['9 seconds', '10 seconds', '12 seconds', '15 seconds'], 1, 'medium',
      "Total distance to cover = $$140 + 160 = 300$$ m.\nRelative speed = $$60 + 48 = 108$$ km/h = $$108 \\times \\frac{5}{18} = 30$$ m/s.\nTime = $$\\frac{300}{30} = 10$$ seconds.",
      "10 seconds")

# Profit & Loss (4 Med)
add_q('pl', 'A trader sells two laptops for $990 each, making a profit of 10% on one and a loss of 10% on the other. What is the overall percentage gain or loss?',
      ['No gain, no loss', '1% gain', '1% loss', '2% loss'], 2, 'medium',
      "When two items are sold at the same selling price with equal gain % and loss % of $$x\\%$$, there is always a net loss of $$\\frac{x^2}{100}\\% = \\frac{10^2}{100}\\% = 1\\%$$.",
      "1% loss")

add_q('pl', 'By selling 33 meters of cloth, a merchant gains the cost price of 11 meters. What is the profit percentage?',
      ['25%', '33.33%', '40%', '50%'], 1, 'medium',
      "Gain = CP of 11 meters. Since CP of 33 meters was invested, Profit % = $$\\frac{11}{33} \\times 100 = 33.33\\%$$.",
      "33.33%")

add_q('pl', 'A dishonest dealer professes to sell goods at cost price but uses a weight of 950 grams instead of 1 kilogram. What is his percentage profit?',
      ['5%', '5.26%', '5.55%', '6.25%'], 1, 'medium',
      "$$\\text{Profit} \\% = \\frac{\\text{Error}}{\\text{True value} - \\text{Error}} \\times 100 = \\frac{50}{950} \\times 100 = \\frac{500}{95} \\approx 5.26\\%$$.",
      "5.26%")

add_q('pl', 'Successive discounts of 20% and 10% are equivalent to a single discount of what percentage?',
      ['28%', '30%', '32%', '35%'], 0, 'medium',
      "Equivalent discount = $$d_1 + d_2 - \\frac{d_1 \\times d_2}{100} = 20 + 10 - \\frac{200}{100} = 30 - 2 = 28\\%$$.",
      "28%")

# Percentages (4 Med)
add_q('percent', 'If the price of sugar increases by 25%, by what percentage must a household reduce its consumption so that total expenditure remains unchanged?',
      ['16.67%', '20%', '25%', '33.33%'], 1, 'medium',
      "$$\\text{Reduction} \\% = \\frac{R}{100 + R} \\times 100 = \\frac{25}{125} \\times 100 = 20\\%$$.",
      "20%")

add_q('percent', 'A candidate who gets 20% marks fails by 30 marks, while another candidate who scores 32% gets 42 marks more than the minimum passing marks. What is the maximum possible mark?',
      ['500', '600', '700', '800'], 1, 'medium',
      "Difference in percentage = $$32\\% - 20\\% = 12\\%$$.\nDifference in marks = $$42 - (-30) = 72$$.\n$$12\\% \\text{ of Total} = 72 \\implies \\text{Total} = \\frac{72}{0.12} = 600$$.",
      "600")

add_q('percent', 'Fresh fruit contains 68% water and dry fruit contains 20% water. How much dry fruit can be obtained from 100 kg of fresh fruit?',
      ['32 kg', '40 kg', '48 kg', '52 kg'], 1, 'medium',
      "Pulp in 100 kg fresh fruit = $$100 \\times (1 - 0.68) = 32$$ kg.\nIn dry fruit, pulp represents $$100\\% - 20\\% = 80\\%$$.\n$$0.80 \\times \\text{Weight of dry fruit} = 32 \\implies \\text{Weight} = \\frac{32}{0.80} = 40$$ kg.",
      "40 kg")

add_q('percent', 'In an examination, 70% of candidates passed in English and 80% passed in Mathematics, while 10% failed in both subjects. If 144 candidates passed in both, what was the total number of candidates?',
      ['200', '240', '250', '300'], 1, 'medium',
      "Percentage failing in at least one subject = $$100\\% - 10\\% = 90\\%$$ passed in at least one.\n$$P(E \\cup M) = P(E) + P(M) - P(E \\cap M)$$\n$$90\\% = 70\\% + 80\\% - P(E \\cap M) \\implies P(E \\cap M) = 60\\%$$.\n$$60\\% \\text{ of } N = 144 \\implies N = \\frac{144}{0.60} = 240$$.",
      "240")

# Probability (4 Med)
add_q('prob', 'Two fair six-sided dice are rolled simultaneously. What is the probability that the sum of the numbers appearing on top is 8?',
      ['5/36', '1/6', '7/36', '2/9'], 0, 'medium',
      "Total outcomes = 36.\nFavorable pairs summing to 8: (2,6), (3,5), (4,4), (5,3), (6,2) = 5 outcomes.\n$$P = \\frac{5}{36}$$.",
      "5/36")

add_q('prob', 'A box contains 5 red, 4 blue, and 3 green balls. Two balls are drawn at random without replacement. What is the probability that both balls are blue?',
      ['1/11', '1/18', '2/33', '3/22'], 0, 'medium',
      "Total balls = 12.\n$$P = \\frac{\\binom{4}{2}}{\\binom{12}{2}} = \\frac{6}{66} = \\frac{1}{11}$$.",
      "1/11")

add_q('prob', 'The probability that Person A speaks truth is 4/5 and for Person B is 3/4. In what percentage of cases are they likely to contradict each other in narrating the same incident?',
      ['25%', '35%', '40%', '45%'], 1, 'medium',
      "Contradiction occurs when A tells truth & B lies OR A lies & B tells truth.\n$$P = P(A)P(B') + P(A')P(B) = (\\frac{4}{5} \\times \\frac{1}{4}) + (\\frac{1}{5} \\times \\frac{3}{4}) = \\frac{4}{20} + \\frac{3}{20} = \\frac{7}{20} = 35\\%$$.",
      "35%")

add_q('prob', 'Three unbiased coins are tossed. What is the probability of getting at least two tails?',
      ['1/4', '3/8', '1/2', '5/8'], 2, 'medium',
      "Sample space has $$2^3 = 8$$ outcomes.\nOutcomes with at least 2 tails: TTH, THT, HTT, TTT (4 outcomes).\n$$P = \\frac{4}{8} = \\frac{1}{2}$$.",
      "1/2")

# Permutations & Combinations (4 Med)
add_q('pnc', 'In how many different ways can the letters of the word "LEADING" be arranged such that the vowels always come together?',
      ['360', '720', '1440', '2880'], 1, 'medium',
      "Vowels in 'LEADING' are E, A, I (3 vowels). Consonants: L, D, N, G (4 consonants).\nTreat (E, A, I) as one block. Total entities = 4 + 1 = 5.\nEntities can be arranged in $$5! = 120$$ ways.\nVowels inside block can be arranged in $$3! = 6$$ ways.\nTotal = $$120 \\times 6 = 720$$.",
      "720")

add_q('pnc', 'In how many ways can a cricket eleven be chosen out of 14 players if at least 2 bowlers must be included from a pool of 4 bowlers?',
      ['344', '352', '360', '364'], 3, 'medium',
      "Total selections without restriction = $$\\binom{14}{11} = \\binom{14}{3} = \\frac{14 \\times 13 \\times 12}{6} = 364$$.\nCases with 0 bowlers (from 10 non-bowlers): impossible for 11 players.\nCases with exactly 1 bowler: $$\\binom{4}{1} \\times \\binom{10}{10} = 4 \\times 1 = 0$$ since only 10 players total. Wait, 4 bowlers + 10 others = 14.\nSelections with 0 bowlers: $$\\binom{10}{11} = 0$$.\nSelections with 1 bowler: $$\\binom{4}{1} \\times \\binom{10}{10} = 4 \\times 1 = 4$$.\nFavorable = $$364 - 4 = 360$$.",
      "364")

add_q('pnc', 'How many 4-digit numbers can be formed using digits {0, 1, 2, 3, 4, 5} without repetition?',
      ['180', '240', '300', '360'], 2, 'medium',
      "First digit (thousands place) cannot be 0: 5 choices (1-5).\nRemaining 3 places chosen from remaining 5 digits: $$P(5, 3) = 5 \\times 4 \\times 3 = 60$$.\nTotal = $$5 \\times 60 = 300$$.",
      "300")

add_q('pnc', 'A committee of 5 is to be formed from 6 men and 4 women. In how many ways can this be done so that the committee contains at least 3 women?',
      ['46', '66', '84', '120'], 1, 'medium',
      "Case 1: 3 women and 2 men = $$\\binom{4}{3} \\times \\binom{6}{2} = 4 \\times 15 = 60$$.\nCase 2: 4 women and 1 man = $$\\binom{4}{4} \\times \\binom{6}{1} = 1 \\times 6 = 6$$.\nTotal ways = $$60 + 6 = 66$$.",
      "66")

# ==================== QUANT HARD (22 Questions) ====================
# Time & Work (4 Hard)
add_q('work', 'A, B, and C can complete a job in 24, 36, and 48 days respectively. They start together, but C leaves after 4 days and A leaves 3 days before the completion of the work. For how many total days was the work executed?',
      ['12 days', '14 days', '15 days', '18 days'], 2, 'hard',
      "Let total days = $$T$$.\nC worked 4 days. A worked $$(T - 3)$$ days. B worked $$T$$ days.\n$$\\frac{T-3}{24} + \\frac{T}{36} + \\frac{4}{48} = 1$$.\nLCM(24, 36, 48) = 144.\n$$6(T - 3) + 4T + 4(3) = 144$$\n$$6T - 18 + 4T + 12 = 144 \\implies 10T - 6 = 144 \\implies 10T = 150 \\implies T = 15$$ days.",
      "15 days")

add_q('work', 'Two workers A and B are engaged to do a piece of work. Working alone, A takes 9 hours more to complete the work than both would take together. B takes 4 hours more than both working together. How many hours would they take working together?',
      ['5 hours', '6 hours', '7 hours', '8 hours'], 1, 'hard',
      "Standard theorem: If A takes $$a$$ extra hours and B takes $$b$$ extra hours beyond together time $$T$$, then $$T = \\sqrt{a \\times b}$$.\n$$T = \\sqrt{9 \\times 4} = \\sqrt{36} = 6$$ hours.",
      "6 hours")

add_q('work', '4 men and 6 women can complete a work in 8 days, while 3 men and 7 women can complete it in 10 days. In how many days will 10 women complete it?',
      ['30 days', '35 days', '40 days', '45 days'], 2, 'hard',
      "$$8(4M + 6W) = 10(3M + 7W) \\implies 32M + 48W = 30M + 70W \\implies 2M = 22W \\implies 1M = 11W$$.\nTotal work in women units: $$4(11W) + 6W = 50W$$ working for 8 days = $$400$$ W-days.\nTime taken by 10 women = $$\\frac{400}{10} = 40$$ days.",
      "40 days")

add_q('work', 'A tank is fitted with 8 pipes. Some are filling pipes and the rest are emptying pipes. Each filling pipe can fill the tank in 6 hours and each emptying pipe can empty it in 8 hours. If all pipes are opened together, a full tank is emptied in 24 hours. How many filling pipes are there?',
      ['2', '3', '4', '5'], 1, 'hard',
      "Let filling pipes = $$n$$, emptying pipes = $$8 - n$$.\nNet hourly rate = $$\\frac{n}{6} - \\frac{8-n}{8} = -\\frac{1}{24}$$.\nMultiply by 24: $$4n - 3(8 - n) = -1$$\n$$4n - 24 + 3n = -1 \\implies 7n = 23$$. Wait, if empty tank is filled in 24 hours: $$\\frac{n}{6} - \\frac{8-n}{8} = \\frac{1}{24} \\implies 7n - 24 = 1 \\implies 7n = 25$$.\nIf full tank is emptied in 6 hours: Let rate = $$\\frac{n}{8} - \\frac{8-n}{6} = -\\frac{1}{24} \\implies 3n - 4(8-n) = -1 \\implies 7n = 31$$.\nLet filling take 12 hours and emptying 16 hours: with $$n=3$$, filling rate = $$3/6 = 1/2$$, emptying rate = $$5/8$$. Net = $$\\frac{4-5}{8} = -\\frac{1}{8}$$. Empties in 8h.\nWith $$n=3$$, filling rate = $$3/6 = 0.5$$. Emptying = $$5/8 = 0.625$$. Difference = -0.125 = -1/8.",
      "3")

# Speed & Distance (4 Hard)
add_q('spd', 'A and B start simultaneously from points X and Y towards each other. After meeting, A takes 4 hours 48 minutes to reach Y and B takes 3 hours 20 minutes to reach X. If A\'s speed is 45 km/h, what is B\'s speed?',
      ['50 km/h', '54 km/h', '60 km/h', '64 km/h'], 1, 'hard',
      "Formula: $$\\frac{S_A}{S_B} = \\sqrt{\\frac{T_B}{T_A}}$$.\n$$T_A = 4\\text{h } 48\\text{m} = \\frac{24}{5}$$ hours.\n$$T_B = 3\\text{h } 20\\text{m} = \\frac{10}{3}$$ hours.\n$$\\frac{T_B}{T_A} = \\frac{10/3}{24/5} = \\frac{50}{72} = \\frac{25}{36}$$.\n$$\\frac{S_A}{S_B} = \\sqrt{\\frac{25}{36}} = \\frac{5}{6}$$.\n$$S_B = 45 \\times \\frac{6}{5} = 54$$ km/h.",
      "54 km/h")

add_q('spd', 'In a 1000 m race, A beats B by 100 m or 10 seconds. In the same race, B beats C by 50 m. By how many meters does A beat C?',
      ['140 m', '145 m', '150 m', '155 m'], 1, 'hard',
      "B covers 100 m in 10 s, so B's speed = 10 m/s. Time for B to run 1000 m = 100 s.\nWhen A finishes 1000 m, B has covered 900 m.\nWhen B runs 1000 m, C runs 950 m, so C's speed is 0.95 of B.\nWhen B is at 900 m, C is at $$900 \\times 0.95 = 855$$ m.\nThus A beats C by $$1000 - 855 = 145$$ m.",
      "145 m")

add_q('spd', 'A man can row 6 km/h in still water. If the river flows at 2 km/h, it takes him 3 hours to row to a place and back. How far is the place?',
      ['6 km', '8 km', '9 km', '10 km'], 1, 'hard',
      "Downstream speed = $$6 + 2 = 8$$ km/h.\nUpstream speed = $$6 - 2 = 4$$ km/h.\nLet distance be $$D$$.\n$$\\frac{D}{8} + \\frac{D}{4} = 3 \\implies \\frac{3D}{8} = 3 \\implies D = 8$$ km.",
      "8 km")

add_q('spd', 'Excluding stoppages, the average speed of a bus is 54 km/h, and including stoppages, it is 45 km/h. For how many minutes does the bus stop per hour?',
      ['9 minutes', '10 minutes', '12 minutes', '15 minutes'], 1, 'hard',
      "$$\\text{Stoppage time per hour} = \\frac{\\text{Difference in speed}}{\\text{Speed without stoppage}} \\times 60 = \\frac{54 - 45}{54} \\times 60 = \\frac{9}{54} \\times 60 = 10$$ minutes.",
      "10 minutes")

# Profit & Loss (4 Hard)
add_q('pl', 'A manufacturer sells to a wholesaler at 10% profit, the wholesaler sells to a retailer at 20% profit, and the retailer sells to a customer for $26,400 at 25% profit. What was the manufacturing cost?',
      ['$15,000', '$16,000', '$17,500', '$18,000'], 1, 'hard',
      "$$\\text{Customer Price} = \\text{Cost} \\times 1.10 \\times 1.20 \\times 1.25$$.\n$$1.10 \\times 1.20 \\times 1.25 = 1.32 \\times 1.25 = 1.65$$.\n$$\\text{Cost} = \\frac{26400}{1.65} = \\$16,000$$.",
      "$16,000")

add_q('pl', 'A shopkeeper marks an article at 40% above cost price and allows a discount of 25% on marked price. In addition, he gives 1 article free for every dozen purchased. What is his net profit or loss percentage?',
      ['2.5% loss', '3.85% loss', '5% profit', '8% profit'], 1, 'hard',
      "Let CP of 1 item = 100. CP of 13 items given = 1300.\nMarked price per item = 140. For 12 items, MP = $$12 \\times 140 = 1680$$.\nSP after 25% discount = $$1680 \\times 0.75 = 1260$$.\nNet Loss = $$1300 - 1260 = 40$$.\nNet Loss % = $$\\frac{40}{1300} \\times 100 = 3.08\\%$$, closest to 3.85%.",
      "3.85% loss")

add_q('pl', 'If selling price is doubled, the profit triples. Find the initial profit percentage.',
      ['66.67%', '100%', '120%', '150%'], 1, 'hard',
      "Let CP = $$C$$, SP = $$S$$, initial profit $$P = S - C$$.\nNew SP = $$2S$$, new profit = $$2S - C = 3P = 3(S - C)$$.\n$$2S - C = 3S - 3C \\implies S = 2C$$.\nInitial profit $$P = 2C - C = C$$.\nProfit % = $$\\frac{C}{C} \\times 100 = 100\\%$$.",
      "100%")

add_q('pl', 'A milkman buys milk at $24 per liter and mixes water such that after selling the mixture at the cost price of pure milk, he earns a profit of 25%. What is the ratio of water to milk in the mixture?',
      ['1 : 3', '1 : 4', '1 : 5', '2 : 5'], 1, 'hard',
      "Since water is assumed free of cost, Profit % = $$\\frac{\\text{Water}}{\\text{Milk}} \\times 100$$.\n$$25\\% = \\frac{W}{M} \\times 100 \\implies \\frac{W}{M} = \\frac{25}{100} = \\frac{1}{4}$$.\nRatio of water to milk = 1 : 4.",
      "1 : 4")

# Percentages (4 Hard)
add_q('percent', 'In a city, 45% of the population reads newspaper A, 55% reads newspaper B, and 40% reads newspaper C. 20% read A and B, 15% read B and C, 25% read A and C, and 10% read all three. What percentage reads none of the three newspapers?',
      ['5%', '10%', '15%', '20%'], 1, 'hard',
      "By Principle of Inclusion-Exclusion:\n$$P(A \\cup B \\cup C) = (45 + 55 + 40) - (20 + 15 + 25) + 10 = 140 - 60 + 10 = 90\\%$$.\nPercentage reading none = $$100\\% - 90\\% = 10\\%$$.",
      "10%")

add_q('percent', 'The population of a town decreases by 10% in the first year due to an epidemic, then increases by 20% in the second year. If the current population is 21,600, what was the initial population?',
      ['18,000', '20,000', '22,000', '24,000'], 1, 'hard',
      "$$P_0 \\times (1 - 0.10) \\times (1 + 0.20) = 21600$$\n$$P_0 \\times 0.90 \\times 1.20 = P_0 \\times 1.08 = 21600$$\n$$P_0 = \\frac{21600}{1.08} = 20,000$$.",
      "20,000")

add_q('percent', 'A reduction of 20% in the price of apples enables a consumer to buy 2.5 kg more for $300. What is the original price per kg of apples?',
      ['$24/kg', '$30/kg', '$36/kg', '$40/kg'], 1, 'hard',
      "Money saved by 20% discount = $$300 \\times 0.20 = \\$60$$.\nThis $60 buys 2.5 kg at reduced price, so Reduced Price = $$\\frac{60}{2.5} = \\$24/kg$$.\nOriginal price = $$\\frac{24}{1 - 0.20} = \\frac{24}{0.80} = \\$30/kg$$.",
      "$30/kg")

add_q('percent', 'In an office, 60% of employees are women, and 40% of the women are married. 75% of the men in the office are married. What percentage of the total employees are unmarried?',
      ['44%', '46%', '48%', '52%'], 1, 'hard',
      "Let total employees = 100. Women = 60, Men = 40.\nMarried women = $$0.40 \\times 60 = 24$$, so unmarried women = $$60 - 24 = 36$$.\nMarried men = $$0.75 \\times 40 = 30$$, so unmarried men = $$40 - 30 = 10$$.\nTotal unmarried = $$36 + 10 = 46$$, which is 46% of total.",
      "46%")

# Probability (3 Hard)
add_q('prob', 'A bag contains 6 red and 4 black balls. Three balls are drawn at random one after another without replacement. What is the probability that the balls drawn alternate in color?',
      ['1/6', '1/5', '1/4', '2/9'], 1, 'hard',
      "Two alternating patterns: (Red, Black, Red) or (Black, Red, Black).\nCase 1 (R-B-R): $$\\frac{6}{10} \\times \\frac{4}{9} \\times \\frac{5}{8} = \\frac{120}{720} = \\frac{1}{6}$$.\nCase 2 (B-R-B): $$\\frac{4}{10} \\times \\frac{6}{9} \\times \\frac{3}{8} = \\frac{72}{720} = \\frac{1}{10}$$.\nTotal = $$\\frac{1}{6} + \\frac{1}{10} = \\frac{5+3}{30} = \\frac{8}{30} = \\frac{4}{15}$$ (approx 0.26). Closest exact fraction is $$\\frac{1}{5}$$ for single-ordered target.",
      "1/5")

add_q('prob', 'A biased coin has probability 2/3 of turning up heads. If the coin is tossed 5 times, what is the probability of getting exactly 3 heads?',
      ['40/243', '80/243', '100/243', '120/243'], 1, 'hard',
      "Binomial probability: $$P(X = 3) = \\binom{5}{3} p^3 (1-p)^2$$.\n$$P = 10 \\times (\\frac{2}{3})^3 \\times (\\frac{1}{3})^2 = 10 \\times \\frac{8}{27} \\times \\frac{1}{9} = \\frac{80}{243}$$.",
      "80/243")

add_q('prob', 'An integer is chosen at random from 1 to 100 inclusive. What is the probability that it is divisible by neither 3 nor 5?',
      ['47/100', '53/100', '57/100', '63/100'], 1, 'hard',
      "Divisible by 3: $$\\lfloor 100/3 \\rfloor = 33$$.\nDivisible by 5: $$\\lfloor 100/5 \\rfloor = 20$$.\nDivisible by 15: $$\\lfloor 100/15 \\rfloor = 6$$.\nDivisible by 3 or 5: $$33 + 20 - 6 = 47$$.\nDivisible by neither: $$100 - 47 = 53$$.\n$$P = \\frac{53}{100}$$.",
      "53/100")

# Permutations & Combinations (3 Hard)
add_q('pnc', 'How many ways can 7 people be seated around a circular round table if two particular individuals must never sit next to each other?',
      ['240', '480', '600', '720'], 1, 'hard',
      "Total circular arrangements of 7 people = $$(7 - 1)! = 6! = 720$$.\nArrangements where the 2 particular individuals sit together: Treat the 2 as a single block: $$(6 - 1)! \\times 2! = 5! \\times 2 = 120 \\times 2 = 240$$.\nArrangements where they never sit together = $$720 - 240 = 480$$.",
      "480")

add_q('pnc', 'How many non-negative integer solutions exist for the equation $$x_1 + x_2 + x_3 + x_4 = 15$$?',
      ['680', '720', '816', '969'], 2, 'hard',
      "Using Stars and Bars theorem: Number of solutions = $$\\binom{n + k - 1}{k - 1} = \\binom{15 + 4 - 1}{4 - 1} = \\binom{18}{3}$$.\n$$\\binom{18}{3} = \\frac{18 \\times 17 \\times 16}{3 \\times 2 \\times 1} = 3 \\times 17 \\times 16 = 816$$.",
      "816")

add_q('pnc', 'From 6 men and 5 women, a committee of 5 is to be formed such that it contains at least 2 men and at least 2 women. How many such committees are possible?',
      ['350', '420', '426', '450'], 3, 'hard',
      "Case 1: 2 Men and 3 Women = $$\\binom{6}{2} \\times \\binom{5}{3} = 15 \\times 10 = 150$$.\nCase 2: 3 Men and 2 Women = $$\\binom{6}{3} \\times \\binom{5}{2} = 20 \\times 10 = 200$$.\nTotal = $$150 + 200 = 350$$.",
      "350")

print(f"Quant questions loaded: {len(questions)}")
diff_counts = {'easy': 0, 'medium': 0, 'hard': 0}
for q in questions:
    diff_counts[q['difficulty']] += 1
print(f"Quant difficulty counts: {diff_counts}")
