#!/usr/bin/env python3
import json
from pathlib import Path

questions = [
    # === 15 EASY ===
    {
        "question_text": "Argument: 'All electric cars produce zero tailpipe emissions. Therefore, switching to electric cars will reduce urban air pollution.' Which is an implicit ASSUMPTION?",
        "options": [
            "Electric cars are cheaper than gasoline cars",
            "Tailpipe emissions contribute significantly to urban air pollution",
            "No city uses coal-fired power plants",
            "Public transit is ineffective"
        ],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "For zero tailpipe emissions to reduce urban air pollution, tailpipe emissions must be a contributor to urban air pollution.",
        "solution": "Step 1: Gap between 'zero tailpipe emissions' and 'reduced urban air pollution'.\nStep 2: Bridge = tailpipe emissions contribute to urban pollution.",
        "tags": ["Critical Reasoning", "Assumption Identification", "Core Logic"],
    },
    {
        "question_text": "Which of the following would MOST STRENGTHEN the claim: 'Remote work increases software developer productivity'?",
        "options": [
            "Developers prefer working in casual clothes",
            "A 12-month controlled study across 50 firms showed a 22% rise in merged PRs with zero rise in defect rates",
            "Office rent prices increased last year",
            "Many developers own high-speed internet"
        ],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Empirical, controlled output + quality metrics directly support higher productivity.",
        "solution": "Step 1: Look for direct empirical evidence of output without quality loss.\nStep 2: Option B provides a controlled 12-month metric.",
        "tags": ["Critical Reasoning", "Strengthen Argument", "Core Logic"],
    },
    {
        "question_text": "Argument: 'Our app's crash rate dropped by 40% after we switched to TypeScript. Thus TypeScript prevents all runtime errors.' Which best WEAKENS this conclusion?",
        "options": [
            "TypeScript compiles to JavaScript",
            "A 40% drop still leaves 60% of crashes occurring at runtime, and a major API bugfix shipped in the same release",
            "Developers enjoy TypeScript autocomplete",
            "TypeScript was created in 2012"
        ],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Pointing out remaining 60% crashes refutes 'all', and noting a simultaneous bugfix introduces an alternative cause.",
        "solution": "Step 1: Conclusion claims 'prevents ALL runtime errors'.\nStep 2: 60% remaining crashes + confounding bugfix directly refute it.",
        "tags": ["Critical Reasoning", "Weaken Argument", "Core Logic"],
    },
    {
        "question_text": "Identify the logical fallacy: 'Everyone in the office uses Brand X laptops, so Brand X must be the most reliable laptop.'",
        "options": ["Ad Hominem", "Bandwagon (Appeal to Popularity)", "Straw Man", "False Dilemma"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Inferring quality or truth solely because many people use/believe it is the Bandwagon fallacy.",
        "solution": "Step 1: Popularity != technical reliability.\nStep 2: Fallacy = Bandwagon.",
        "tags": ["Critical Reasoning", "Logical Fallacies", "Core Logic"],
    },
    {
        "question_text": "Identify the logical fallacy: 'You say we should invest more in public parks, so you want to defund hospitals!'",
        "options": ["Straw Man", "Slippery Slope", "Circular Reasoning", "Appeal to Authority"],
        "correct_option_index": 0,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Distorting an opponent's modest claim into an extreme position to attack it easily is the Straw Man fallacy.",
        "solution": "Step 1: 'Invest in parks' was distorted into 'defund hospitals'.\nStep 2: Straw Man.",
        "tags": ["Critical Reasoning", "Logical Fallacies", "Core Logic"],
    },
    {
        "question_text": "Passage: 'Over the past decade, City K built 50 km of bike lanes and saw bicycle commuting triple.' What can be safely INFERRED?",
        "options": [
            "Car traffic disappeared in City K",
            "Bicycle commuting in City K is now three times what it was a decade ago",
            "All cities that build bike lanes will triple cycling",
            "Cycling is faster than metro rail"
        ],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "'Saw bicycle commuting triple' directly entails it is now 3× its level a decade ago.",
        "solution": "Step 1: An inference must follow strictly from the text without overgeneralizing.\nStep 2: Option B restates a direct mathematical fact from the passage.",
        "tags": ["Critical Reasoning", "Inference", "Core Logic"],
    },
    {
        "question_text": "Identify the fallacy: 'Either we ban all smartphones in schools or education will completely collapse.'",
        "options": ["False Dilemma (False Dichotomy)", "Ad Hominem", "Hasty Generalization", "Red Herring"],
        "correct_option_index": 0,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Presenting only two extreme options while ignoring moderate policies (e.g., class-only rules) is a False Dilemma.",
        "solution": "Step 1: Ignores middle-ground options.\nStep 2: False Dilemma.",
        "tags": ["Critical Reasoning", "Logical Fallacies", "Core Logic"],
    },
    {
        "question_text": "Argument: 'Reading daily improves vocabulary. Maya reads for 45 minutes every evening. Therefore, Maya's vocabulary will improve.' Which describes this argument?",
        "options": ["Valid/Strong support", "Ad Hominem attack", "Circular reasoning", "Equivocation"],
        "correct_option_index": 0,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Premise 1 states the general causal rule and Premise 2 places Maya in that category, supporting the conclusion.",
        "solution": "Step 1: General rule + specific instance => well-supported conclusion.",
        "tags": ["Critical Reasoning", "Argument Evaluation", "Core Logic"],
    },
    {
        "question_text": "Which fallacy is committed in: 'Don't listen to Dr. Rao's climate data—he drives an SUV!'?",
        "options": ["Tu Quoque (Ad Hominem)", "Straw Man", "Post Hoc", "Slippery Slope"],
        "correct_option_index": 0,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Dismissing an argument's evidence by pointing out perceived personal hypocrisy rather than addressing the data is Tu Quoque / Ad Hominem.",
        "solution": "Step 1: Attacks the speaker's lifestyle instead of the climate data.\nStep 2: Tu Quoque (Ad Hominem).",
        "tags": ["Critical Reasoning", "Logical Fallacies", "Core Logic"],
    },
    {
        "question_text": "Paradox: 'Town M lowered its speed limit from 60 to 40 km/h, yet speeding tickets issued per month doubled.' Which best explains this?",
        "options": [
            "Cars became slower",
            "Many drivers kept driving at 50 km/h, which was legal before but is now above the new 40 km/h limit, and enforcement cameras were added",
            "Fuel prices dropped",
            "Road width increased"
        ],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Lowering the threshold + increased enforcement directly explains why more drivers were ticketed.",
        "solution": "Step 1: Need a mechanism turning a lower limit into more tickets.\nStep 2: Drivers maintaining 50 km/h now violate the 40 km/h threshold.",
        "tags": ["Critical Reasoning", "Paradox Resolution", "Core Logic"],
    },
    {
        "question_text": "Argument: 'The restaurant has 500 five-star reviews, so the food must be delicious.' What assumption is required?",
        "options": [
            "The restaurant is expensive",
            "The reviews are genuine and reflect food quality rather than paid bots or unrelated perks",
            "Every city has good restaurants",
            "The chef trained in Paris"
        ],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "If the reviews were fake or based on freebies, 500 five-star reviews would not prove food quality.",
        "solution": "Step 1: Link '500 5-star reviews' to 'delicious food'.\nStep 2: Reviews must be authentic reflections of food quality.",
        "tags": ["Critical Reasoning", "Assumption Identification", "Core Logic"],
    },
    {
        "question_text": "Identify the fallacy: 'I wore my lucky blue shirt and our team won, so my shirt caused the victory.'",
        "options": ["Post Hoc Ergo Propter Hoc", "Straw Man", "Circular Reasoning", "Appeal to Ignorance"],
        "correct_option_index": 0,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Assuming X caused Y merely because X preceded Y is the Post Hoc fallacy.",
        "solution": "Step 1: Temporal sequence != causation.\nStep 2: Post Hoc Ergo Propter Hoc.",
        "tags": ["Critical Reasoning", "Logical Fallacies", "Core Logic"],
    },
    {
        "question_text": "Which best WEAKENS: 'Our sales fell in August because customers disliked the new packaging introduced on August 1.'?",
        "options": [
            "The new packaging is blue",
            "Competitor Z ran a 50%-off clearance sale throughout August, while regions without Competitor Z saw our sales rise",
            "August has 31 days",
            "Some employees took vacation in July"
        ],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "A competitor's 50% sale explains the drop, and rising sales where the competitor wasn't active refutes packaging as the cause.",
        "solution": "Step 1: Provide an alternative cause + control group.\nStep 2: Competitor discount explains the August drop.",
        "tags": ["Critical Reasoning", "Weaken Argument", "Core Logic"],
    },
    {
        "question_text": "Identify the fallacy: 'Nobody has proven that ghosts do not exist, so ghosts must exist.'",
        "options": ["Appeal to Ignorance", "Ad Hominem", "False Cause", "Equivocation"],
        "correct_option_index": 0,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Treating lack of disproof as proof of truth is Appeal to Ignorance (Ad Ignorantiam).",
        "solution": "Step 1: Absence of disproof != proof.\nStep 2: Appeal to Ignorance.",
        "tags": ["Critical Reasoning", "Logical Fallacies", "Core Logic"],
    },
    {
        "question_text": "Passage: 'Only candidates with > 75% attendance may sit the final exam. Rohan sat the final exam.' What MUST be true?",
        "options": [
            "Rohan passed the final exam",
            "Rohan had > 75% attendance",
            "All students with > 75% attendance sat the exam",
            "Rohan had 100% attendance"
        ],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Sat Exam -> Attendance > 75%. Since Rohan sat the exam, his attendance exceeded 75%.",
        "solution": "Step 1: 'Only A may B' means B -> A.\nStep 2: Rohan sat exam => Rohan had > 75% attendance.",
        "tags": ["Critical Reasoning", "Inference", "Core Logic"],
    },

    # === 20 MEDIUM ===
    {
        "question_text": "Argument: 'Airline A had only 2 baggage-loss complaints last month, whereas Airline B had 20. Therefore, Airline A handles baggage 10 times more reliably.' Which flaw weakens this?",
        "options": [
            "Airline A flies mostly short routes",
            "The argument compares raw complaint counts without accounting for total passengers/bags carried by each airline",
            "Some passengers carry hand luggage only",
            "Airline B has newer planes"
        ],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Comparing absolute counts instead of per-passenger rates ignores base volume (if Airline B carries 20× more passengers, its rate is actually lower).",
        "solution": "Step 1: Spot the numerator-only / missing-denominator flaw.\nStep 2: Must normalize by total bags carried.",
        "tags": ["Critical Reasoning", "Argument Evaluation", "Statistical Flaws"],
    },
    {
        "question_text": "Paradox: 'Store X cut prices on all laptops by 15%, yet its total laptop revenue rose by 20%.' Which resolves the paradox?",
        "options": [
            "Store X raised prices on mice",
            "Unit sales volume increased by more than 41%, more than offsetting the 15% per-unit price cut",
            "Laptop manufacturing costs fell",
            "Store X closed two branches"
        ],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Revenue = Price × Volume. If Price × 0.85 and Volume × 1.42, Revenue ≈ 1.207 (+20%).",
        "solution": "Step 1: Revenue = Price × Quantity.\nStep 2: A >41% surge in quantity turns a 15% price cut into +20% revenue.",
        "tags": ["Critical Reasoning", "Paradox Resolution", "Core Logic"],
    },
    {
        "question_text": "Argument: 'Cities with more libraries have lower crime rates. Therefore, building libraries directly prevents crime.' Which best evaluates this reasoning?",
        "options": [
            "Valid causal proof",
            "Confuses correlation with causation; higher municipal wealth/education funding may drive both more libraries and lower crime",
            "Libraries should stay open later",
            "Crime rates are always rising"
        ],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "A third confounding variable (municipal wealth/investment) can independently cause both more libraries and lower crime.",
        "solution": "Step 1: Identify confounding third-variable flaw.\nStep 2: Correlation != causation.",
        "tags": ["Critical Reasoning", "Causal Flaws", "Core Logic"],
    },
    {
        "question_text": "Argument: 'To cut traffic congestion, the city should widen Main Street from 2 to 4 lanes.' Which statement, if true, MOST WEAKENS this plan?",
        "options": [
            "Widening takes 6 months",
            "Induced demand studies show that adding lanes attracts more drivers until congestion returns to its original level within 2 years",
            "Main Street has 10 traffic lights",
            "Some people prefer buses"
        ],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Induced demand directly undermines the plan's goal of reducing long-term congestion.",
        "solution": "Step 1: Plan goal = cut traffic congestion.\nStep 2: Induced demand shows widening fails to achieve the goal.",
        "tags": ["Critical Reasoning", "Weaken Argument", "Core Logic"],
    },
    {
        "question_text": "Which is a NECESSARY assumption for: 'Since Solar Panel Z costs 20% less than Panel Y and lasts equally long, homeowners will save money by choosing Z.'?",
        "options": [
            "Panel Z is aesthetically pleasing",
            "Panel Z does not generate substantially less electricity or require much higher maintenance costs than Panel Y",
            "Electricity prices will double next year",
            "All homeowners have south-facing roofs"
        ],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Apply Negation Test: if Z generated far less power or needed costly maintenance, homeowners would NOT save money.",
        "solution": "Step 1: Negate option B: if Z produces far less power, total savings vanish.\nStep 2: Hence B is necessary.",
        "tags": ["Critical Reasoning", "Assumption Identification", "Negation Test"],
    },
    {
        "question_text": "Identify the fallacy: 'If we allow students to submit homework 1 hour late, soon they will skip exams entirely and the university will shut down.'",
        "options": ["Slippery Slope", "Equivocation", "Red Herring", "Ad Hominem"],
        "correct_option_index": 0,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Claiming a minor initial step will inevitably trigger an extreme chain reaction without evidence is Slippery Slope.",
        "solution": "Step 1: Unwarranted chain from 1-hour extension to university collapse.\nStep 2: Slippery Slope.",
        "tags": ["Critical Reasoning", "Logical Fallacies", "Core Logic"],
    },
    {
        "question_text": "A survey of 500 marathon finishers found that 95% stretch for 15 minutes daily, so the author concludes stretching guarantees marathon completion. What is the key flaw?",
        "options": [
            "Sample size is too small",
            "Survivorship bias: it ignores runners who stretched 15 minutes daily but dropped out or failed to finish",
            "Stretching takes time",
            "Marathons are 42 km long"
        ],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Sampling only finishers (survivors) ignores non-finishers who also stretched.",
        "solution": "Step 1: Only finishers were surveyed.\nStep 2: Classic survivorship / selection bias.",
        "tags": ["Critical Reasoning", "Argument Evaluation", "Selection Bias"],
    },
    {
        "question_text": "Which MOST STRENGTHENS: 'Adding 10-minute breaks between 50-minute lectures improves student retention'?",
        "options": [
            "Students like checking their phones during breaks",
            "In a randomized trial, students with 10-minute breaks scored 18% higher on next-week recall tests than those in continuous 3-hour blocks",
            "Professors also enjoy coffee breaks",
            "Lecture halls have comfortable chairs"
        ],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "A randomized trial measuring actual next-week recall directly validates improved retention.",
        "solution": "Step 1: Randomized controlled evidence + recall metric.\nStep 2: Directly supports the causal claim.",
        "tags": ["Critical Reasoning", "Strengthen Argument", "Core Logic"],
    },
    {
        "question_text": "Paradox: 'Hospital A has a higher overall patient mortality rate than Hospital B, yet for every individual age group and illness severity, Hospital A's mortality rate is LOWER.' What explains this?",
        "options": [
            "Hospital A's records are wrong",
            "Simpson's Paradox: Hospital A treats a far higher proportion of critically ill/elderly patients than Hospital B",
            "Hospital B has fewer beds",
            "Patients prefer Hospital A's food"
        ],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Simpson's Paradox occurs when subgroup weighting (case-mix severity) reverses the aggregate trend.",
        "solution": "Step 1: Better in every subgroup, worse overall => confounding weight mix.\nStep 2: Hospital A receives more high-risk cases.",
        "tags": ["Critical Reasoning", "Paradox Resolution", "Simpson Paradox"],
    },
    {
        "question_text": "Identify the fallacy: 'The law says you have the right to a fair trial; therefore, it is right for you to be tried fairly.' (Or: 'A feather is light; what is light cannot be dark; therefore a feather cannot be dark.')",
        "options": ["Equivocation", "Straw Man", "Bandwagon", "False Cause"],
        "correct_option_index": 0,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Shifting the meaning of 'light' (weight vs brightness) mid-argument is Equivocation.",
        "solution": "Step 1: 'Light' changes meaning between premise 1 and premise 2.\nStep 2: Equivocation.",
        "tags": ["Critical Reasoning", "Logical Fallacies", "Core Logic"],
    },
    {
        "question_text": "Passage: 'Every team that won the championship had at least two all-star defenders. Team K has three all-star defenders.' What can be concluded?",
        "options": [
            "Team K will win the championship",
            "Team K meets the all-star defender condition shared by past champions, though winning is not guaranteed",
            "Team K cannot lose",
            "Teams without all-star defenders win half the time"
        ],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Champion -> >=2 defenders is a necessary condition, not a sufficient one.",
        "solution": "Step 1: Necessary condition != sufficient condition.\nStep 2: Team K satisfies the prerequisite without guaranteeing victory.",
        "tags": ["Critical Reasoning", "Inference", "Core Logic"],
    },
    {
        "question_text": "Argument: 'Our new spam filter flagged 99% of spam emails in testing. Therefore, users will almost never see spam and will never lose important emails.' What is overlooked?",
        "options": [
            "The filter's color theme",
            "False positives: the argument ignores how often the filter wrongly blocks legitimate important emails",
            "Email size limits",
            "Spam senders' locations"
        ],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "High recall (catching spam) does not measure precision/false-positive rate (blocking valid emails).",
        "solution": "Step 1: Conclusion claims users 'never lose important emails'.\nStep 2: Catching 99% spam says nothing about false positives on real mail.",
        "tags": ["Critical Reasoning", "Argument Evaluation", "Core Logic"],
    },
    {
        "question_text": "Which best WEAKENS: 'Drinking Coffee Brand X improves memory because 80% of Nobel laureates surveyed drink Brand X'?",
        "options": [
            "Brand X is sold in supermarkets",
            "Brand X is the default coffee stocked in university faculty lounges worldwide, regardless of cognitive effect",
            "Coffee contains caffeine",
            "Some laureates drink tea"
        ],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Availability in faculty lounges explains the high usage without any memory-boosting effect.",
        "solution": "Step 1: Provide non-causal explanation for high Brand X usage among laureates.\nStep 2: Ubiquity in faculty lounges breaks the causal link.",
        "tags": ["Critical Reasoning", "Weaken Argument", "Core Logic"],
    },
    {
        "question_text": "Identify the fallacy: 'This medicine works because it is effective—it heals patients reliably.'",
        "options": ["Circular Reasoning (Begging the Question)", "Ad Hominem", "Slippery Slope", "False Dilemma"],
        "correct_option_index": 0,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Restating the conclusion ('it works') as the premise ('it is effective / heals reliably') without independent evidence is Circular Reasoning.",
        "solution": "Step 1: Premise merely rephrases the conclusion.\nStep 2: Circular Reasoning.",
        "tags": ["Critical Reasoning", "Logical Fallacies", "Core Logic"],
    },
    {
        "question_text": "Argument: 'Sales of ice cream and sunglasses both peak in July, so buying ice cream makes people buy sunglasses.' What is the flaw?",
        "options": [
            "Hasty generalization",
            "Ignoring a common cause (hot, sunny summer weather drives both purchases independently)",
            "Equivocation",
            "Straw Man"
        ],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Both variables are effects of a shared seasonal cause (summer heat/sunlight).",
        "solution": "Step 1: Common third cause (summer weather) explains both trends.",
        "tags": ["Critical Reasoning", "Causal Flaws", "Core Logic"],
    },
    {
        "question_text": "Paradox: 'Company Z introduced an automated checkout kiosk to speed up queues, yet average customer wait time increased.' Which resolves this?",
        "options": [
            "The kiosks have touchscreens",
            "Half the human cashiers were removed and most customers needed staff assistance to fix kiosk barcode errors",
            "The store plays background music",
            "Receipts are printed on recycled paper"
        ],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Removing human cashiers + frequent kiosk errors requiring staff help directly explains slower queues.",
        "solution": "Step 1: Look for an operational bottleneck introduced by the kiosks.\nStep 2: Fewer cashiers + staff interventions explain longer waits.",
        "tags": ["Critical Reasoning", "Paradox Resolution", "Core Logic"],
    },
    {
        "question_text": "Which is an ASSUMPTION of: 'Since no fossil of Species X has been found in rocks younger than 10 million years, Species X went extinct 10 million years ago'?",
        "options": [
            "Species X was a carnivore",
            "If Species X had survived past 10 million years ago, its fossils would likely have been formed and discovered in younger rocks",
            "All species leave fossils",
            "Rocks older than 10 million years are rare"
        ],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Inferring extinction from absence of younger fossils requires assuming that survival would have left discoverable younger fossils.",
        "solution": "Step 1: Bridge 'no fossils found' to 'went extinct'.\nStep 2: Survival would have produced discoverable fossils.",
        "tags": ["Critical Reasoning", "Assumption Identification", "Core Logic"],
    },
    {
        "question_text": "Passage: 'Every employee who attended the AI workshop received a certificate. Some marketing staff did not receive a certificate.' What follows?",
        "options": [
            "No marketing staff attended the AI workshop",
            "Some marketing staff did not attend the AI workshop",
            "All workshop attendees are in marketing",
            "Certificates were optional"
        ],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "By contrapositive (No certificate -> Did not attend), the marketing staff without certificates did not attend.",
        "solution": "Step 1: Attended -> Certificate; therefore ~Certificate -> ~Attended.\nStep 2: Some marketing staff did not attend.",
        "tags": ["Critical Reasoning", "Inference", "Core Logic"],
    },
    {
        "question_text": "Identify the fallacy: 'My grandfather smoked until age 95, so smoking cannot be harmful.'",
        "options": ["Anecdotal / Hasty Generalization", "Ad Hominem", "Equivocation", "Appeal to Authority"],
        "correct_option_index": 0,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Drawing a broad statistical/medical conclusion from a single outlier anecdote is Hasty Generalization / Anecdotal fallacy.",
        "solution": "Step 1: One case (n = 1) cannot override population-level risk.\nStep 2: Hasty Generalization.",
        "tags": ["Critical Reasoning", "Logical Fallacies", "Core Logic"],
    },
    {
        "question_text": "Which MOST STRENGTHENS: 'Installing motion-sensor LEDs in warehouses cuts electricity bills without hurting worker safety'?",
        "options": [
            "LEDs last longer than halogen bulbs",
            "A 6-month audit across 12 warehouses showed 38% lower lighting bills and zero change in workplace incident rates",
            "Workers prefer bright lights",
            "Electricity tariffs vary by state"
        ],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Supports BOTH halves of the claim: 38% lower bills AND zero change in safety incidents.",
        "solution": "Step 1: Claim has two parts: cost cut + safety preserved.\nStep 2: Option B validates both.",
        "tags": ["Critical Reasoning", "Strengthen Argument", "Core Logic"],
    },

    # === 10 HARD ===
    {
        "question_text": "Argument: 'In Country P, 70% of traffic accidents occur within 15 km of the driver's home. Therefore, drivers are less careful near home.' Which flaw is most prominent?",
        "options": [
            "Circular reasoning",
            "Ignoring base-rate exposure: drivers spend well over 70% of their driving time/trips within 15 km of home",
            "Ad Hominem",
            "Equivocation"
        ],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "If 85% of all driving happens near home, 70% of accidents near home actually reflects LOWER per-km risk, not carelessness.",
        "solution": "Step 1: Check exposure denominator (miles driven near home).\nStep 2: High raw % reflects high exposure, not higher risk.",
        "tags": ["Critical Reasoning", "Statistical Flaws", "Base Rate Fallacy"],
    },
    {
        "question_text": "Two economists debate: Economist A says 'Cutting corporate tax always boosts hiring.' Economist B replies 'Your 2021 study ignored that 80% of tax savings went to stock buybacks rather than payroll.' What role does B's point play?",
        "options": [
            "Provides a counterexample/alternative destination of funds that undermines A's causal mechanism",
            "Commits an Ad Hominem attack",
            "Agrees with Economist A",
            "Changes the topic to personal income tax"
        ],
        "correct_option_index": 0,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "B challenges A's assumed mechanism (tax savings -> hiring) by showing funds were diverted to buybacks.",
        "solution": "Step 1: A assumes tax cuts flow to payroll.\nStep 2: B shows 80% went to buybacks, breaking the causal link.",
        "tags": ["Critical Reasoning", "Argument Evaluation", "Core Logic"],
    },
    {
        "question_text": "Paradox: 'A new helmet law for cyclists reduced severe head injuries per rider by 25%, yet total cycling injuries per million km rose slightly.' Which best explains this?",
        "options": [
            "Helmets are heavy",
            "Risk compensation: some helmeted cyclists rode faster/more aggressively, increasing minor falls even as severe head trauma dropped",
            "Fewer people bought bikes",
            "Roads became smoother"
        ],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "Risk compensation explains why minor crashes rose while helmets simultaneously protected against severe head injury.",
        "solution": "Step 1: Need a mechanism explaining BOTH lower head-injury severity and higher overall crash rate.\nStep 2: Risk compensation fits both facts.",
        "tags": ["Critical Reasoning", "Paradox Resolution", "Core Logic"],
    },
    {
        "question_text": "Argument: 'No student who failed to submit Lab 3 passed the course. Amit passed the course. Therefore, Amit must have scored 100% on Lab 3.' Which option matches the flaw?",
        "options": [
            "Confusing a necessary condition (submitting Lab 3) with a specific performance level (100%)",
            "Assuming correlation is causation",
            "Appealing to popularity",
            "Using circular definitions"
        ],
        "correct_option_index": 0,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "Submitting Lab 3 is necessary to pass, but passing does not require scoring 100% on Lab 3.",
        "solution": "Step 1: Valid deduction: Amit submitted Lab 3.\nStep 2: Invalid leap: Amit scored 100%.",
        "tags": ["Critical Reasoning", "Logical Fallacies", "Core Logic"],
    },
    {
        "question_text": "Which assumption is REQUIRED for: 'Company M's new 4-day workweek will not lower annual output, because employees will work 25% faster during the 4 days'?",
        "options": [
            "Employees prefer Fridays off",
            "Employees can sustain a 25% higher pace across all 4 days without burnout or errors cancelling out the gain",
            "Competitors also have 4-day weeks",
            "Office electricity costs will drop"
        ],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "4 days × 1.25 = 5 day-equivalents ONLY if the 25% speedup is actually sustainable without rework/errors.",
        "solution": "Step 1: 4 × 1.25 = 5.\nStep 2: Negation test: if burnout/errors offset the 25% boost, output drops.",
        "tags": ["Critical Reasoning", "Assumption Identification", "Negation Test"],
    },
    {
        "question_text": "Identify the structural flaw in: 'All great leaders are decisive. Priya is decisive. Therefore, Priya is a great leader.'",
        "options": [
            "Affirming the consequent (treating a necessary trait as sufficient)",
            "Denying the antecedent",
            "Equivocation",
            "False dilemma"
        ],
        "correct_option_index": 0,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "Great Leader -> Decisive, and Decisive, therefore Great Leader is the formal fallacy of Affirming the Consequent.",
        "solution": "Step 1: P -> Q and Q does not imply P.\nStep 2: Affirming the consequent.",
        "tags": ["Critical Reasoning", "Logical Fallacies", "Core Logic"],
    },
    {
        "question_text": "A study finds that people who own expensive running shoes run faster 5K times. Which finding would MOST WEAKEN the claim that the shoes themselves make runners faster?",
        "options": [
            "Expensive shoes come in bright colors",
            "Experienced, high-mileage runners who already run fast are far more likely to buy expensive shoes than beginners",
            "Shoes wear out after 500 km",
            "Running outdoors burns calories"
        ],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "Reverse causality / selection bias: fast runners choose expensive shoes, rather than shoes making them fast.",
        "solution": "Step 1: Reverse causal direction.\nStep 2: Fast runners buy expensive shoes.",
        "tags": ["Critical Reasoning", "Weaken Argument", "Reverse Causality"],
    },
    {
        "question_text": "Passage: 'In 2025, Region X cut plastic bag usage by 60% via a Rs. 5 bag fee, yet total plastic waste weight fell by only 8%.' Which is MOST consistent with this?",
        "options": [
            "Plastic bags were only a small fraction of total plastic waste, or consumers switched to heavier reusable/thick plastic bags",
            "Nobody paid the Rs. 5 fee",
            "Plastic bags are heavier than bottles",
            "Region X stopped recycling"
        ],
        "correct_option_index": 0,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "If thin bags are a small share of total plastic weight (or replaced by thicker bags), a 60% unit drop yields a small weight drop.",
        "solution": "Step 1: Reconcile 60% bag-count drop with 8% total-weight drop.\nStep 2: Thin bags are a small share of total plastic mass.",
        "tags": ["Critical Reasoning", "Paradox Resolution", "Core Logic"],
    },
    {
        "question_text": "Evaluate the argument: 'To reduce cyberattacks, Bank B should ban employees from using USB drives. Since 40% of past breaches involved USBs, this ban will cut breaches by 40%.' Which assumption is questionable?",
        "options": [
            "USBs store data",
            "Attackers will not simply shift to phishing or email attachments to achieve the same breaches once USBs are banned",
            "Bank B has employees",
            "Passwords are 12 characters long"
        ],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "Assumes attack vectors are static rather than substitutable (attackers pivot to phishing if USBs are blocked).",
        "solution": "Step 1: Check static-substitution assumption.\nStep 2: Attackers can substitute other vectors.",
        "tags": ["Critical Reasoning", "Assumption Identification", "Core Logic"],
    },
    {
        "question_text": "Which conclusion is MOST reliably supported by: 'In a blind taste test, 68% of regular Cola-A drinkers preferred Cola-B when labels were hidden, yet 80% buy Cola-A in stores.'?",
        "options": [
            "Cola-A is cheaper than Cola-B",
            "Branding, habit, or packaging strongly influences store purchases beyond blind taste alone",
            "Cola-B will go bankrupt",
            "Blind taste tests are invalid"
        ],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "The gap between blind preference (68% B) and labeled buying (80% A) points to non-taste factors like branding/habit.",
        "solution": "Step 1: Contrast blind taste vs labeled purchase.\nStep 2: Non-taste factors (branding/habit) drive store choice.",
        "tags": ["Critical Reasoning", "Inference", "Core Logic"],
    },

    # === 5 PYQ-TAGGED ===
    {
        "question_text": "Statement: 'Should all private cars be banned in city centers?' Argument I: 'Yes, it will sharply cut congestion and emissions.' Argument II: 'No, without adequate public transit first, commuters will face severe hardship.' Which argument is strong?",
        "options": ["Only I is strong", "Only II is strong", "Both I and II are strong", "Neither is strong"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "is_pyq": True,
        "explanation": "Both present substantive, direct real-world consequences (environmental/traffic benefit vs commuter infrastructure prerequisite).",
        "solution": "Step 1: Arg I gives a direct environmental/traffic benefit.\nStep 2: Arg II identifies a practical infrastructure dependency.\nStep 3: Both are strong.",
        "tags": ["PYQ", "Critical Reasoning", "Argument Evaluation"],
    },
    {
        "question_text": "Statement: 'Please do not use mobile phones inside the ICU.' Assumption I: 'Mobile signals or ringtones may disturb critical care equipment or patients.' Assumption II: 'Visitors carry mobile phones.' Which assumption(s) are implicit?",
        "options": ["Only I", "Only II", "Both I and II", "Neither"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "is_pyq": True,
        "explanation": "Posting the notice assumes visitors carry phones (II) and that using them inside poses a disturbance/risk (I).",
        "solution": "Step 1: Why ban phones? Because they pose a disturbance/risk (I) and people bring them (II).\nStep 2: Both I and II are implicit.",
        "tags": ["PYQ", "Critical Reasoning", "Assumption Identification"],
    },
    {
        "question_text": "Which best WEAKENS: 'Tuition coaching guarantees high exam scores because 90% of top-100 rankers attended coaching'?",
        "options": [
            "Coaching fees are high",
            "Almost all top-100 rankers were already scoring in the top 1% before joining coaching, and thousands of coaching students did not rank",
            "Exams are held in May",
            "Coaching uses printed notes"
        ],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "is_pyq": True,
        "explanation": "Exposes both selection bias (already top 1%) and missing denominator (thousands who attended coaching and didn't rank).",
        "solution": "Step 1: Refutes 'guarantees' via non-ranking attendees and pre-existing ability.",
        "tags": ["PYQ", "Critical Reasoning", "Weaken Argument"],
    },
    {
        "question_text": "Identify the fallacy: 'Professor Sharma's proposal on renewable energy is wrong because he once failed a math quiz in college.'",
        "options": ["Ad Hominem", "Straw Man", "Bandwagon", "Slippery Slope"],
        "correct_option_index": 0,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "is_pyq": True,
        "explanation": "Attacking the person's irrelevant past instead of evaluating their proposal is Ad Hominem.",
        "solution": "Step 1: Personal attack irrelevant to the energy proposal.\nStep 2: Ad Hominem.",
        "tags": ["PYQ", "Critical Reasoning", "Logical Fallacies"],
    },
    {
        "question_text": "Paradox: 'A town doubled its number of police patrols, yet reported thefts rose by 15% that year.' Which best resolves this?",
        "options": [
            "Patrol cars are white",
            "With twice as many officers visible, residents reported minor thefts they previously wouldn't bother reporting",
            "Streetlights were upgraded",
            "The town population stayed constant"
        ],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "is_pyq": True,
        "explanation": "Distinguishes 'reported thefts' from 'actual thefts': higher police visibility increases reporting rates.",
        "solution": "Step 1: Metric is REPORTED thefts, not actual thefts.\nStep 2: Higher reporting rate resolves the paradox.",
        "tags": ["PYQ", "Critical Reasoning", "Paradox Resolution"],
    },
]

assert len(questions) == 50, f"Expected 50 questions, got {len(questions)}"

spec = {
    "phase": "Phase 12",
    "subject": {
        "id": "a0000000-0000-0000-0000-000000000002",
        "name": "Logical Reasoning",
        "slug": "logical-reasoning"
    },
    "topic": {
        "name": "Critical Reasoning",
        "description": "Argument evaluation, assumption identification (negation test), strengthening/weakening, fallacies, and paradox resolution."
    },
    "questions": questions,
    "lms": {
        "lesson": {
            "id": "lesson-reasoning-critical",
            "course_node_id": "b04d4d56-6cbc-5b6d-a631-b2981c26ad86",
            "title": "Critical Reasoning & Argument Analysis Mastery",
            "slug": "critical-reasoning-mastery",
            "summary": "Premise-conclusion decomposition, the Negation Test for assumptions, causal flaws, and Simpson's/reporting paradoxes.",
            "duration_minutes": 40,
            "is_published": True,
            "sections": [
                {
                    "id": "sec-cr-1",
                    "title": "Premise, Assumption & Conclusion Structure",
                    "content": "Every argument has Premises (given facts), an unstated Assumption (bridge), and a Conclusion. An assumption is necessary iff negating it collapses the conclusion."
                },
                {
                    "id": "sec-cr-2",
                    "title": "Strengthen, Weaken & Paradox Resolution",
                    "content": "To weaken a causal claim, introduce an alternative cause, reverse causality, or missing denominator. To resolve a paradox, find a mechanism where both seemingly contradictory facts hold simultaneously."
                }
            ],
            "methods": [
                {
                    "id": "meth-cr-1",
                    "name": "The Assumption Negation Test",
                    "description": "Negate a candidate assumption; if the argument's conclusion falls apart, that statement is a necessary assumption."
                },
                {
                    "id": "meth-cr-2",
                    "name": "3-Way Causal Flaw Check",
                    "description": "Test every causal claim for: (1) Reverse causality, (2) Common third cause, (3) Survivorship / base-rate bias."
                }
            ],
            "tricks": [
                {
                    "id": "trick-cr-1",
                    "title": "Reported vs. Actual Metric Trap",
                    "content": "When 'reported' incidents rise after new enforcement, check whether reporting rate rose rather than actual incidents."
                },
                {
                    "id": "trick-cr-2",
                    "title": "Inference Must Be Conservative",
                    "content": "Eliminate inference choices with extreme words ('all', 'never', 'guarantees') unless stated in the passage."
                }
            ],
            "examples": [
                {
                    "id": "ex-cr-1",
                    "problem": "Hospital A has higher overall mortality than B, yet lower in every age/severity group.",
                    "solution": "Simpson's Paradox: Hospital A treats a larger share of high-risk/elderly patients."
                }
            ]
        },
        "flashcardDeck": {
            "id": "deck-critical-reasoning",
            "course_node_id": "b04d4d56-6cbc-5b6d-a631-b2981c26ad86",
            "lesson_id": "lesson-reasoning-critical",
            "title": "Critical Reasoning & Fallacies",
            "description": "Negation test, formal/informal fallacies, and statistical paradoxes.",
            "category": "Reasoning & Logic",
            "card_count": 5,
            "display_order": 14,
            "is_published": True,
            "cards": [
                {
                    "id": "card-cr-1",
                    "deck_id": "deck-critical-reasoning",
                    "front_text": "How does the Negation Test verify a necessary assumption?",
                    "front_latex": "\\text{Negation Test}",
                    "back_text": "Negate the option: if it destroys the conclusion, it is a necessary assumption.",
                    "back_latex": "\\neg A \\implies \\text{Conclusion Fails}",
                    "hint": "Use logical negation ('not'), not extreme opposites.",
                    "trick": "Necessary assumptions are required bridges.",
                    "display_order": 1
                },
                {
                    "id": "card-cr-2",
                    "deck_id": "deck-critical-reasoning",
                    "front_text": "What is Simpson's Paradox?",
                    "front_latex": "\\text{Simpson's Paradox}",
                    "back_text": "A trend present in every subgroup reverses when subgroups are aggregated due to unequal group weights.",
                    "back_latex": "\\text{Subgroup } A > B \\text{ yet } \\text{Total } A < B",
                    "hint": "Caused by a lurking confounding variable (like case severity).",
                    "trick": "Always check subgroup proportions.",
                    "display_order": 2
                },
                {
                    "id": "card-cr-3",
                    "deck_id": "deck-critical-reasoning",
                    "front_text": "Distinguish Straw Man vs. Ad Hominem fallacies.",
                    "front_latex": "\\text{Fallacies}",
                    "back_text": "Straw Man distorts the opponent's argument; Ad Hominem attacks the person instead of the argument.",
                    "back_latex": "\\text{Distort Claim vs. Attack Person}",
                    "hint": "Both avoid refuting the actual claim.",
                    "trick": "Straw = fake claim; Hominem = human attack.",
                    "display_order": 3
                },
                {
                    "id": "card-cr-4",
                    "deck_id": "deck-critical-reasoning",
                    "front_text": "What is the Base-Rate / Numerator-Only statistical flaw?",
                    "front_latex": "\\text{Base Rate}",
                    "back_text": "Comparing raw counts (e.g., 20 vs 2) without dividing by total exposure/population.",
                    "back_latex": "\\text{Count} \\neq \\text{Rate}",
                    "hint": "Always ask: 'Out of how many total cases?'",
                    "trick": "Missing denominator invalidates risk comparisons.",
                    "display_order": 4
                },
                {
                    "id": "card-cr-5",
                    "deck_id": "deck-critical-reasoning",
                    "front_text": "What is Post Hoc Ergo Propter Hoc?",
                    "front_latex": "X \\text{ before } Y",
                    "back_text": "Assuming X caused Y solely because X happened before Y.",
                    "back_latex": "\\text{Sequence} \\neq \\text{Causation}",
                    "hint": "Superstition and coincidences are classic examples.",
                    "trick": "After this, therefore because of this (invalid).",
                    "display_order": 5
                }
            ]
        },
        "memoryMap": {
            "id": "mmap-critical-reasoning",
            "course_node_id": "b04d4d56-6cbc-5b6d-a631-b2981c26ad86",
            "lesson_id": "lesson-reasoning-critical",
            "title": "Critical Reasoning Analysis Map",
            "description": "From argument structure to causal flaws and paradoxes.",
            "graph_data": {
                "nodes": [
                    {"id": "cr-root", "label": "Critical Reasoning", "x": 400, "y": 60},
                    {"id": "cr-assump", "label": "Assumptions & Inferences", "x": 160, "y": 180},
                    {"id": "cr-causal", "label": "Strengthen / Weaken", "x": 400, "y": 180},
                    {"id": "cr-fall", "label": "Fallacies & Paradoxes", "x": 640, "y": 180}
                ],
                "edges": [
                    {"from": "cr-root", "to": "cr-assump", "label": "Negation Test"},
                    {"from": "cr-root", "to": "cr-causal", "label": "Alt Cause / Base Rate"},
                    {"from": "cr-root", "to": "cr-fall", "label": "Simpson / Equivocation"}
                ]
            },
            "display_order": 12,
            "is_published": True
        },
        "scenario": {
            "id": "scen-critical-reasoning-1",
            "course_node_id": "b04d4d56-6cbc-5b6d-a631-b2981c26ad86",
            "lesson_id": "lesson-reasoning-critical",
            "title": "A/B Experiment Review & Simpson's Paradox Audit",
            "domain": "Software Systems & Throughput Engineering",
            "narrative": "A data scientist reviews a conversion experiment where Variant A outperforms Variant B on both mobile and desktop segments separately, yet loses in the combined aggregate due to traffic weighting.",
            "concept_applied": "Simpson's Paradox & Selection-Bias Auditing",
            "worked_solution": "Step 1: Segment-level rates are invariant; aggregate reversal stems from skewed mobile/desktop sample sizes.\nStep 2: Report stratified metrics.",
            "key_insight": "Never evaluate aggregate metrics when subgroup weights are imbalanced.",
            "display_order": 12,
            "is_published": True
        }
    },
    "conceptSlides": {
        "topic": {
            "id": "00000000-0000-0000-0000-000000000013",
            "slug": "critical-reasoning",
            "title": "Critical Reasoning",
            "exam_category": "Reasoning & Logic",
            "description": "Assumptions, strengthening/weakening, logical fallacies, and paradoxes.",
            "is_published": True,
            "created_at": "2027-01-01T00:00:00.000Z"
        },
        "slides": [
            {
                "id": "00000000-0000-0000-0000-000000001301",
                "topic_id": "00000000-0000-0000-0000-000000000013",
                "position": 1,
                "theme": "light",
                "notes": "Title slide",
                "visual_type": "title",
                "content": {
                    "eyebrow": "Reasoning & Logic",
                    "title": "Critical Reasoning",
                    "subtitle": "Assumptions, causal flaws, fallacies, and paradox resolution."
                }
            },
            {
                "id": "00000000-0000-0000-0000-000000001302",
                "topic_id": "00000000-0000-0000-0000-000000000013",
                "position": 2,
                "theme": "light",
                "notes": "Takeaway",
                "visual_type": "takeaway",
                "content": {
                    "heading": "Core Critical Reasoning Rules",
                    "points": [
                        "Use the Negation Test to prove necessary assumptions.",
                        "Always check for base-rate exposure and alternative causes.",
                        "Resolve paradoxes by finding a mechanism where both facts hold."
                    ]
                }
            }
        ]
    }
}

out_path = Path("scripts/phase_specs/phase-12-critical-reasoning.json")
out_path.write_text(json.dumps(spec, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
print(f"Wrote {out_path} with {len(questions)} questions.")
