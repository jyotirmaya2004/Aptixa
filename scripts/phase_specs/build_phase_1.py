#!/usr/bin/env python3
import json
from pathlib import Path

questions = [
    # === 15 EASY QUESTIONS ===
    {
        "question_text": "What is the unit digit of the product 437 × 829 × 613 × 518?",
        "options": ["2", "4", "6", "8"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Multiply only the unit digits: 7 × 9 = 63 (unit digit 3); 3 × 3 = 9; 9 × 8 = 72 -> wait: 7*9=63(3), 3*3=9, 9*8=72 -> unit digit is 2.",
        "solution": "Step 1: Take unit digits: 7, 9, 3, 8.\nStep 2: 7 × 9 = 63 (unit digit 3).\nStep 3: 3 × 3 = 9.\nStep 4: 9 × 8 = 72, so unit digit is 2.",
        "tags": ["Number System", "Unit Digit", "Core Aptitude"],
    },
    {
        "question_text": "If the 6-digit number 473x52 is completely divisible by 9, what is the value of the digit x?",
        "options": ["3", "5", "6", "8"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "A number is divisible by 9 if the sum of its digits is divisible by 9. 4 + 7 + 3 + x + 5 + 2 = 21 + x. Next multiple of 9 is 27, so x = 6.",
        "solution": "Step 1: Sum known digits: 4 + 7 + 3 + 5 + 2 = 21.\nStep 2: Nearest multiple of 9 >= 21 is 27.\nStep 3: x = 27 - 21 = 6.",
        "tags": ["Number System", "Divisibility", "Core Aptitude"],
    },
    {
        "question_text": "What is the difference between the place value and face value of 7 in the numeral 687429?",
        "options": ["6993", "7007", "6997", "6930"],
        "correct_option_index": 0,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "In 687429, 7 is at the thousands place, so its place value is 7000 and face value is 7. Difference = 7000 - 7 = 6993.",
        "solution": "Step 1: Place value of 7 = 7 × 1000 = 7000.\nStep 2: Face value of 7 = 7.\nStep 3: Difference = 7000 - 7 = 6993.",
        "tags": ["Number System", "Place Value", "Core Aptitude"],
    },
    {
        "question_text": "Which of the following numbers is completely divisible by 11?",
        "options": ["4832718", "4832716", "4832714", "4832712"],
        "correct_option_index": 0,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "For 4832718: odd-position sum = 4 + 3 + 7 + 8 = 22; even-position sum = 8 + 2 + 1 = 11. Difference = 22 - 11 = 11, which is divisible by 11.",
        "solution": "Step 1: Sum digits at odd positions (from left): 4 + 3 + 7 + 8 = 22.\nStep 2: Sum digits at even positions: 8 + 2 + 1 = 11.\nStep 3: 22 - 11 = 11, divisible by 11.",
        "tags": ["Number System", "Divisibility", "Core Aptitude"],
    },
    {
        "question_text": "How many prime numbers lie strictly between 50 and 80?",
        "options": ["6", "7", "8", "9"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "The primes between 50 and 80 are 53, 59, 61, 67, 71, 73, and 79 — a total of 7 prime numbers.",
        "solution": "Step 1: List odd candidates between 50 and 80 not divisible by 3, 5, or 7.\nStep 2: Primes are 53, 59, 61, 67, 71, 73, 79.\nStep 3: Count = 7.",
        "tags": ["Number System", "Prime Numbers", "Core Aptitude"],
    },
    {
        "question_text": "Evaluate: 18 + 24 ÷ 6 × 4 - 9.",
        "options": ["21", "25", "19", "27"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Using BODMAS: 24 ÷ 6 = 4, then 4 × 4 = 16. Then 18 + 16 - 9 = 25.",
        "solution": "Step 1: Divide: 24 ÷ 6 = 4.\nStep 2: Multiply: 4 × 4 = 16.\nStep 3: Add and subtract: 18 + 16 - 9 = 25.",
        "tags": ["Simplification", "BODMAS", "Core Aptitude"],
    },
    {
        "question_text": "What is the HCF of 144, 180, and 216?",
        "options": ["18", "24", "36", "48"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "144 = 36 × 4, 180 = 36 × 5, and 216 = 36 × 6. Since 4, 5, 6 have no common factor > 1, HCF = 36.",
        "solution": "Step 1: Factor out 36: 144 = 36×4, 180 = 36×5, 216 = 36×6.\nStep 2: gcd(4, 5, 6) = 1.\nStep 3: Therefore HCF = 36.",
        "tags": ["Number System", "HCF and LCM", "Core Aptitude"],
    },
    {
        "question_text": "The LCM of two numbers is 420 and their HCF is 14. If one number is 84, what is the other number?",
        "options": ["60", "70", "80", "90"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Product of two numbers = HCF × LCM. So other number = (420 × 14) / 84 = 70.",
        "solution": "Step 1: Use N1 × N2 = HCF × LCM.\nStep 2: N2 = (14 × 420) / 84 = 420 / 6 = 70.",
        "tags": ["Number System", "HCF and LCM", "Core Aptitude"],
    },
    {
        "question_text": "What is the approximate value of 49.98 × 12.02 + 199.89 ÷ 4.01?",
        "options": ["620", "640", "650", "670"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Approximate to nearest integers: 50 × 12 + 200 ÷ 4 = 600 + 50 = 650.",
        "solution": "Step 1: 49.98 ≈ 50, 12.02 ≈ 12, 199.89 ≈ 200, 4.01 ≈ 4.\nStep 2: 50 × 12 = 600.\nStep 3: 200 ÷ 4 = 50.\nStep 4: 600 + 50 = 650.",
        "tags": ["Approximation", "Simplification", "Core Aptitude"],
    },
    {
        "question_text": "Simplify: (0.064)^(1/3) + (0.09)^(1/2).",
        "options": ["0.5", "0.7", "0.9", "1.1"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Cube root of 0.064 is 0.4, and square root of 0.09 is 0.3. Their sum is 0.4 + 0.3 = 0.7.",
        "solution": "Step 1: (0.064)^(1/3) = 0.4.\nStep 2: (0.09)^(1/2) = 0.3.\nStep 3: 0.4 + 0.3 = 0.7.",
        "tags": ["Simplification", "Surds and Indices", "Core Aptitude"],
    },
    {
        "question_text": "What is the remainder when 3^45 is divided by 4?",
        "options": ["0", "1", "2", "3"],
        "correct_option_index": 3,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "3 ≡ -1 (mod 4). So 3^45 ≡ (-1)^45 = -1 ≡ 3 (mod 4).",
        "solution": "Step 1: 3 divided by 4 gives remainder -1.\nStep 2: (-1)^45 = -1.\nStep 3: Convert negative remainder: 4 - 1 = 3.",
        "tags": ["Number System", "Remainders", "Core Aptitude"],
    },
    {
        "question_text": "Which of the following fractions is the largest: 5/8, 7/12, 11/16, 13/20?",
        "options": ["5/8", "7/12", "11/16", "13/20"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Convert to decimals: 5/8 = 0.625, 7/12 ≈ 0.583, 11/16 = 0.6875, 13/20 = 0.65. Largest is 11/16.",
        "solution": "Step 1: 5/8 = 0.625.\nStep 2: 7/12 ≈ 0.583.\nStep 3: 11/16 = 0.6875.\nStep 4: 13/20 = 0.65.\nStep 5: Highest is 11/16.",
        "tags": ["Number System", "Fractions", "Core Aptitude"],
    },
    {
        "question_text": "If 2^x = 64 and 3^y = 81, what is the value of x + y?",
        "options": ["8", "9", "10", "11"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "2^6 = 64 so x = 6; 3^4 = 81 so y = 4. Thus x + y = 6 + 4 = 10.",
        "solution": "Step 1: 2^x = 2^6 => x = 6.\nStep 2: 3^y = 3^4 => y = 4.\nStep 3: x + y = 10.",
        "tags": ["Simplification", "Surds and Indices", "Core Aptitude"],
    },
    {
        "question_text": "What is the sum of the first 25 positive odd integers?",
        "options": ["525", "600", "625", "650"],
        "correct_option_index": 2,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "The sum of the first n positive odd integers is n^2. For n = 25, 25^2 = 625.",
        "solution": "Step 1: Use formula S_n = n^2.\nStep 2: S_25 = 25^2 = 625.",
        "tags": ["Number System", "Series", "Core Aptitude"],
    },
    {
        "question_text": "A number when divided by 114 leaves remainder 21. What remainder will it leave when divided by 19?",
        "options": ["1", "2", "3", "4"],
        "correct_option_index": 1,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Since 19 divides 114 (114 = 19 × 6), divide the remainder 21 by 19: 21 = 19 × 1 + 2. Remainder is 2.",
        "solution": "Step 1: Check divisibility: 114 ÷ 19 = 6.\nStep 2: Divide original remainder by 19: 21 mod 19 = 2.",
        "tags": ["Number System", "Remainders", "Core Aptitude"],
    },

    # === 20 MEDIUM QUESTIONS ===
    {
        "question_text": "How many trailing zeroes are there in 135! (135 factorial)?",
        "options": ["31", "32", "33", "34"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Count powers of 5 in 135!: floor(135/5) + floor(135/25) + floor(135/125) = 27 + 5 + 1 = 33.",
        "solution": "Step 1: 135 ÷ 5 = 27.\nStep 2: 135 ÷ 25 = 5.\nStep 3: 135 ÷ 125 = 1.\nStep 4: Total trailing zeroes = 27 + 5 + 1 = 33.",
        "tags": ["Number System", "Factorials", "Core Aptitude"],
    },
    {
        "question_text": "What is the unit digit of 7^203 + 3^146?",
        "options": ["0", "2", "4", "8"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Cyclicity of 7 and 3 is 4. 203 mod 4 = 3 => 7^3 ends in 3. 146 mod 4 = 2 => 3^2 ends in 9. 3 + 9 = 12, unit digit 2.",
        "solution": "Step 1: 7^203 ≡ 7^(203 mod 4) = 7^3 = 343 (unit digit 3).\nStep 2: 3^146 ≡ 3^(146 mod 4) = 3^2 = 9 (unit digit 9).\nStep 3: 3 + 9 = 12 -> unit digit is 2.",
        "tags": ["Number System", "Unit Digit", "Cyclicity"],
    },
    {
        "question_text": "Find the greatest 4-digit number that is exactly divisible by 12, 15, 18, and 27.",
        "options": ["9720", "9840", "9900", "9660"],
        "correct_option_index": 0,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "LCM(12, 15, 18, 27) = 540. Divide 9999 by 540: 9999 = 540 × 18 + 279. Greatest 4-digit multiple = 9999 - 279 = 9720.",
        "solution": "Step 1: LCM(12, 15, 18, 27) = 2^2 × 3^3 × 5 = 540.\nStep 2: 9999 ÷ 540 gives quotient 18 and remainder 279.\nStep 3: 9999 - 279 = 9720.",
        "tags": ["Number System", "HCF and LCM", "Core Aptitude"],
    },
    {
        "question_text": "What is the largest number that divides 1305, 4665, and 6905 leaving the same remainder in each case?",
        "options": ["1120", "1140", "1160", "1240"],
        "correct_option_index": 0,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Required number is HCF of pairwise differences: 4665 - 1305 = 3360; 6905 - 4665 = 2240; 6905 - 1305 = 5600. HCF(3360, 2240, 5600) = 1120.",
        "solution": "Step 1: Compute differences: 3360, 2240, 5600.\nStep 2: 2240 = 1120 × 2, 3360 = 1120 × 3, 5600 = 1120 × 5.\nStep 3: HCF = 1120.",
        "tags": ["Number System", "HCF and LCM", "Remainders"],
    },
    {
        "question_text": "What is the highest power of 6 that completely divides 80!?",
        "options": ["36", "37", "38", "39"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "6 = 2 × 3, so the limiting prime is 3. Power of 3 in 80! = floor(80/3) + floor(80/9) + floor(80/27) = 26 + 8 + 2 = 36 -> wait: 26+8+2=36! Let's check: 80//3=26, 80//9=8, 80//27=2, total=36.",
        "solution": "Step 1: Factorize 6 = 2 × 3; power of 3 is always <= power of 2.\nStep 2: Count 3s in 80!: 26 + 8 + 2 = 36.\nStep 3: Highest power of 6 is 36.",
        "tags": ["Number System", "Factorials", "Prime Powers"],
    },
    {
        "question_text": "Simplify: (856 + 167)^2 + (856 - 167)^2 divided by (856 × 856 + 167 × 167).",
        "options": ["1", "2", "4", "689"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Using identity (a + b)^2 + (a - b)^2 = 2(a^2 + b^2), dividing by (a^2 + b^2) gives 2.",
        "solution": "Step 1: Let a = 856 and b = 167.\nStep 2: Numerator = (a + b)^2 + (a - b)^2 = 2(a^2 + b^2).\nStep 3: Ratio = 2(a^2 + b^2) / (a^2 + b^2) = 2.",
        "tags": ["Simplification", "Algebraic Identities", "Core Aptitude"],
    },
    {
        "question_text": "Four bells toll at intervals of 6, 8, 12, and 18 seconds. If they toll together at 10:00:00 AM, how many times will they toll together in the next 12 minutes (excluding 10:00:00)?",
        "options": ["8", "9", "10", "11"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "LCM(6, 8, 12, 18) = 72 seconds. 12 minutes = 720 seconds. Number of tolls after 10:00:00 = 720 / 72 = 10 times.",
        "solution": "Step 1: LCM(6, 8, 12, 18) = 72 seconds.\nStep 2: Total duration = 12 × 60 = 720 seconds.\nStep 3: Count = 720 / 72 = 10.",
        "tags": ["Number System", "HCF and LCM", "Word Problems"],
    },
    {
        "question_text": "What is the remainder when (17^23 + 29^23) is divided by 23?",
        "options": ["0", "1", "17", "22"],
        "correct_option_index": 0,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Wait: (17^23 + 29^23): a^n + b^n is divisible by (a + b) when n is odd. Here a + b = 17 + 29 = 46 = 2 × 23, so it is divisible by 23 (remainder 0).",
        "solution": "Step 1: Since n = 23 is odd, (a^n + b^n) is divisible by (a + b).\nStep 2: a + b = 17 + 29 = 46.\nStep 3: 46 is a multiple of 23, so remainder = 0.",
        "tags": ["Number System", "Remainders", "Core Aptitude"],
    },
    {
        "question_text": "How many factors does the number 720 have?",
        "options": ["24", "28", "30", "32"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "720 = 2^4 × 3^2 × 5^1. Total factors = (4 + 1)(2 + 1)(1 + 1) = 5 × 3 × 2 = 30.",
        "solution": "Step 1: Prime factorize 720 = 16 × 9 × 5 = 2^4 × 3^2 × 5^1.\nStep 2: Number of factors = (4+1)(2+1)(1+1) = 5 × 3 × 2 = 30.",
        "tags": ["Number System", "Factors", "Core Aptitude"],
    },
    {
        "question_text": "If 0.overline(47) is written as a fraction in its simplest form p/q, what is p + q?",
        "options": ["140", "146", "152", "158"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "0.474747... = 47/99. Since gcd(47, 99) = 1, p = 47 and q = 99, so p + q = 146.",
        "solution": "Step 1: Repeating decimal 0.(47) = 47/99.\nStep 2: 47 is prime and does not divide 99.\nStep 3: p + q = 47 + 99 = 146.",
        "tags": ["Number System", "Recurring Decimals", "Core Aptitude"],
    },
    {
        "question_text": "Approximate the value of √(1445) + (11.98)^2 - 18.04 × 4.97.",
        "options": ["82", "92", "102", "112"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "√1445 ≈ 38 (since 38^2 = 1444), 11.98^2 ≈ 144, 18 × 5 = 90. Result ≈ 38 + 144 - 90 = 92.",
        "solution": "Step 1: √1445 ≈ 38.\nStep 2: 12^2 = 144.\nStep 3: 18 × 5 = 90.\nStep 4: 38 + 144 - 90 = 92.",
        "tags": ["Approximation", "Simplification", "Core Aptitude"],
    },
    {
        "question_text": "What is the remainder when 2^60 is divided by 7?",
        "options": ["1", "2", "4", "6"],
        "correct_option_index": 0,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "2^3 = 8 ≡ 1 (mod 7). Since 2^60 = (2^3)^20 ≡ 1^20 = 1 (mod 7), the remainder is 1.",
        "solution": "Step 1: 2^3 = 8, and 8 mod 7 = 1.\nStep 2: Rewrite 2^60 = (2^3)^20.\nStep 3: 1^20 mod 7 = 1.",
        "tags": ["Number System", "Remainders", "Modular Arithmetic"],
    },
    {
        "question_text": "If a = √5 + 2, what is the value of a - 1/a?",
        "options": ["2", "4", "2√5", "4√5"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "1/a = 1/(√5 + 2) = √5 - 2. Therefore a - 1/a = (√5 + 2) - (√5 - 2) = 4.",
        "solution": "Step 1: Rationalize 1/a: (√5 - 2) / (5 - 4) = √5 - 2.\nStep 2: a - 1/a = (√5 + 2) - (√5 - 2) = 4.",
        "tags": ["Simplification", "Surds and Indices", "Core Aptitude"],
    },
    {
        "question_text": "The sum of two positive integers is 528 and their HCF is 33. How many such pairs of numbers exist?",
        "options": ["2", "3", "4", "5"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Let numbers be 33x and 33y with gcd(x, y) = 1. Then 33(x + y) = 528 => x + y = 16. Coprime pairs summing to 16: (1,15), (3,13), (5,11), (7,9) -> 4 pairs.",
        "solution": "Step 1: 33x + 33y = 528 => x + y = 16.\nStep 2: Find pairs (x, y) with gcd(x, y) = 1: (1,15), (3,13), (5,11), (7,9).\nStep 3: Total = 4 pairs.",
        "tags": ["Number System", "HCF and LCM", "Core Aptitude"],
    },
    {
        "question_text": "What is the value of (0.73^3 + 0.27^3) / (0.73^2 - 0.73 × 0.27 + 0.27^2)?",
        "options": ["0.46", "0.73", "1.00", "1.27"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Using (a^3 + b^3) / (a^2 - ab + b^2) = a + b, we get 0.73 + 0.27 = 1.00.",
        "solution": "Step 1: Factor numerator: (a+b)(a^2 - ab + b^2).\nStep 2: Cancel (a^2 - ab + b^2) with denominator.\nStep 3: Result = 0.73 + 0.27 = 1.00.",
        "tags": ["Simplification", "Algebraic Identities", "Core Aptitude"],
    },
    {
        "question_text": "Find the smallest 3-digit number which leaves remainder 3 when divided by 4, 5, and 6.",
        "options": ["123", "117", "126", "183"],
        "correct_option_index": 0,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "LCM(4, 5, 6) = 60. Smallest 3-digit multiple of 60 is 120. Adding remainder 3 gives 123.",
        "solution": "Step 1: LCM(4, 5, 6) = 60.\nStep 2: Multiples of 60 are 60, 120, 180...\nStep 3: Smallest 3-digit = 120 + 3 = 123.",
        "tags": ["Number System", "HCF and LCM", "Remainders"],
    },
    {
        "question_text": "If 1/x + 1/y = 1/6 and x, y are positive integers with x < y, how many ordered pairs (x, y) satisfy this?",
        "options": ["3", "4", "5", "6"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "6(x+y) = xy => (x-6)(y-6) = 36. Factors of 36 with d1 < d2 are (1,36), (2,18), (3,12), (4,9) — 4 pairs: (7,42), (8,24), (9,18), (10,15).",
        "solution": "Step 1: Rewrite as (x - 6)(y - 6) = 36.\nStep 2: Factor pairs of 36 with x < y: (1,36), (2,18), (3,12), (4,9).\nStep 3: Gives 4 pairs: (7,42), (8,24), (9,18), (10,15).",
        "tags": ["Number System", "Factors", "Equations"],
    },
    {
        "question_text": "What is the approximate value of 35.02% of 799.8 + 24.98% of 440.1?",
        "options": ["370", "380", "390", "400"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "35% of 800 = 280; 25% of 440 = 110. Total = 280 + 110 = 390.",
        "solution": "Step 1: 0.35 × 800 = 280.\nStep 2: 0.25 × 440 = 110.\nStep 3: 280 + 110 = 390.",
        "tags": ["Approximation", "Percentages", "Simplification"],
    },
    {
        "question_text": "How many 3-digit numbers are divisible by 7?",
        "options": ["126", "127", "128", "129"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Smallest 3-digit multiple of 7 is 105 (7×15); largest is 994 (7×142). Count = 142 - 15 + 1 = 128.",
        "solution": "Step 1: First multiple >= 100 is 105 = 7 × 15.\nStep 2: Last multiple <= 999 is 994 = 7 × 142.\nStep 3: Count = 142 - 15 + 1 = 128.",
        "tags": ["Number System", "Divisibility", "Series"],
    },
    {
        "question_text": "Simplify: √(12 + √(12 + √(12 + ... ∞))).",
        "options": ["3", "4", "6", "12"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "explanation": "Let x = √(12 + x) => x^2 - x - 12 = 0 => (x - 4)(x + 3) = 0. Since x > 0, x = 4.",
        "solution": "Step 1: Set x = √(12 + x) and square both sides: x^2 = 12 + x.\nStep 2: x^2 - x - 12 = 0 => (x - 4)(x + 3) = 0.\nStep 3: Positive root is x = 4.",
        "tags": ["Simplification", "Surds and Indices", "Infinite Series"],
    },

    # === 10 HARD QUESTIONS ===
    {
        "question_text": "What is the remainder when 3^101 is divided by 101?",
        "options": ["1", "3", "9", "98"],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "101 is prime. By Fermat's Little Theorem, a^p ≡ a (mod p), so 3^101 ≡ 3 (mod 101).",
        "solution": "Step 1: 101 is prime and gcd(3, 101) = 1.\nStep 2: By Fermat's Little Theorem, 3^100 ≡ 1 (mod 101).\nStep 3: Multiply by 3: 3^101 ≡ 3 (mod 101).",
        "tags": ["Number System", "Remainders", "Fermat Theorem"],
    },
    {
        "question_text": "What is the sum of all positive factors of 360?",
        "options": ["1080", "1140", "1170", "1200"],
        "correct_option_index": 2,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "360 = 2^3 × 3^2 × 5^1. Sum of factors = (1+2+4+8)(1+3+9)(1+5) = 15 × 13 × 6 = 1170.",
        "solution": "Step 1: 360 = 2^3 × 3^2 × 5^1.\nStep 2: Sum = (2^4 - 1)/(2-1) × (3^3 - 1)/(3-1) × (5^2 - 1)/(5-1) = 15 × 13 × 6 = 1170.",
        "tags": ["Number System", "Factors", "Core Aptitude"],
    },
    {
        "question_text": "Convert the decimal number 219 into base 6 representation.",
        "options": ["1003", "1013", "1023", "1103"],
        "correct_option_index": 0,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "219 = 1×216 + 0×36 + 0×6 + 3×1 = 1003 in base 6.",
        "solution": "Step 1: 219 ÷ 6 = 36 R 3.\nStep 2: 36 ÷ 6 = 6 R 0.\nStep 3: 6 ÷ 6 = 1 R 0.\nStep 4: 1 ÷ 6 = 0 R 1. Read remainders upward: 1003.",
        "tags": ["Number System", "Base Systems", "Core Aptitude"],
    },
    {
        "question_text": "Find the smallest positive integer N such that N ≡ 2 (mod 3), N ≡ 3 (mod 5), and N ≡ 2 (mod 7).",
        "options": ["23", "38", "53", "68"],
        "correct_option_index": 0,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "N ≡ 2 (mod 3) and N ≡ 2 (mod 7) => N ≡ 2 (mod 21). Testing 2, 23: 23 mod 5 = 3. So N = 23.",
        "solution": "Step 1: Combine mod 3 and mod 7: N = 21k + 2.\nStep 2: Test k = 1: N = 23.\nStep 3: Check 23 mod 5 = 3 (matches!). Thus N = 23.",
        "tags": ["Number System", "Chinese Remainder Theorem", "Remainders"],
    },
    {
        "question_text": "How many even factors does the number 1800 have?",
        "options": ["24", "27", "30", "36"],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "1800 = 2^3 × 3^2 × 5^2. Total factors = 4 × 3 × 3 = 36. Odd factors = 3 × 3 = 9. Even factors = 36 - 9 = 27.",
        "solution": "Step 1: 1800 = 2^3 × 3^2 × 5^2.\nStep 2: For even factors, exponent of 2 must be >= 1 (3 choices: 1, 2, 3).\nStep 3: 3 × (2+1) × (2+1) = 3 × 3 × 3 = 27.",
        "tags": ["Number System", "Factors", "Core Aptitude"],
    },
    {
        "question_text": "What is the remainder when (1! + 2! + 3! + ... + 100!) is divided by 12?",
        "options": ["3", "5", "7", "9"],
        "correct_option_index": 3,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "For all n >= 4, n! is divisible by 12 (since 4! = 24). Thus remainder depends only on 1! + 2! + 3! = 1 + 2 + 6 = 9.",
        "solution": "Step 1: 4! = 24 is divisible by 12, so 4!, 5!, ..., 100! all leave remainder 0.\nStep 2: Sum remaining terms: 1! + 2! + 3! = 1 + 2 + 6 = 9.\nStep 3: 9 mod 12 = 9.",
        "tags": ["Number System", "Factorials", "Remainders"],
    },
    {
        "question_text": "If x + 1/x = 3, what is the value of x^5 + 1/x^5?",
        "options": ["118", "123", "126", "135"],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "x^2 + 1/x^2 = 3^2 - 2 = 7. x^3 + 1/x^3 = 3^3 - 3(3) = 18. x^5 + 1/x^5 = (x^2 + 1/x^2)(x^3 + 1/x^3) - (x + 1/x) = 7×18 - 3 = 123.",
        "solution": "Step 1: x^2 + 1/x^2 = 9 - 2 = 7.\nStep 2: x^3 + 1/x^3 = 27 - 9 = 18.\nStep 3: (7)(18) - 3 = 126 - 3 = 123.",
        "tags": ["Simplification", "Algebraic Identities", "Core Aptitude"],
    },
    {
        "question_text": "What are the last two digits of 7^2026?",
        "options": ["07", "43", "49", "01"],
        "correct_option_index": 2,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "7^4 = 2401 ≡ 01 (mod 100). Since 2026 = 4 × 506 + 2, 7^2026 ≡ (7^4)^506 × 7^2 ≡ 1 × 49 = 49 (mod 100).",
        "solution": "Step 1: 7^4 = 2401 ≡ 01 (mod 100).\nStep 2: 2026 = 4 × 506 + 2.\nStep 3: 7^2026 ≡ 1^506 × 49 = 49 (mod 100).",
        "tags": ["Number System", "Modular Arithmetic", "Last Two Digits"],
    },
    {
        "question_text": "What is the value of √(19 + 8√3) - √(19 - 8√3)?",
        "options": ["2", "4", "2√3", "4√3"],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "19 + 8√3 = (4 + √3)^2 and 19 - 8√3 = (4 - √3)^2. Thus (4 + √3) - (4 - √3) = 2√3 -> wait: (4+√3)^2 = 16 + 3 + 8√3 = 19 + 8√3! And (4+√3) - (4-√3) = 2√3!",
        "solution": "Step 1: Rewrite 19 ± 8√3 = 4^2 + (√3)^2 ± 2(4)(√3) = (4 ± √3)^2.\nStep 2: Since 4 > √3, √(19 - 8√3) = 4 - √3.\nStep 3: (4 + √3) - (4 - √3) = 2√3.",
        "tags": ["Simplification", "Surds and Indices", "Core Aptitude"],
    },
    {
        "question_text": "How many numbers between 1 and 500 (inclusive) are divisible by neither 2, nor 3, nor 5?",
        "options": ["132", "133", "134", "136"],
        "correct_option_index": 1,
        "difficulty": "hard",
        "marks": 2,
        "negative_marks": 0.5,
        "explanation": "By Inclusion-Exclusion: multiples of 2 (250) + 3 (166) + 5 (100) - 6 (83) - 10 (50) - 15 (33) + 30 (16) = 366. Remaining = 500 - 366 = 134 -> wait: 250+166+100-83-50-33+16 = 366, 500-366 = 134.",
        "solution": "Step 1: |A∪B∪C| = 250 + 166 + 100 - 83 - 50 - 33 + 16 = 366.\nStep 2: Not divisible by 2, 3, or 5 = 500 - 366 = 134.",
        "tags": ["Number System", "Inclusion-Exclusion", "Divisibility"],
    },

    # === 5 PYQ-TAGGED QUESTIONS ===
    {
        "question_text": "If the 9-digit number 985x3678y is divisible by 72, what is the value of (4x - 3y)?",
        "options": ["4", "5", "6", "8"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "is_pyq": True,
        "explanation": "Divisible by 72 means divisible by 8 and 9. Last 3 digits 78y divisible by 8 => y = 4 (784/8=98). Digit sum = 9+8+5+x+3+6+7+8+4 = 50+x divisible by 9 => x = 4. Wait: 4(4) - 3(4) = 4!",
        "solution": "Step 1: Divisibility by 8: 78y ÷ 8 => y = 4.\nStep 2: Divisibility by 9: 50 + x = 54 => x = 4.\nStep 3: 4x - 3y = 16 - 12 = 4.",
        "tags": ["PYQ", "Number System", "Divisibility"],
    },
    {
        "question_text": "What is the remainder when 7^84 is divided by 342?",
        "options": ["0", "1", "7", "49"],
        "correct_option_index": 1,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "is_pyq": True,
        "explanation": "7^3 = 343 ≡ 1 (mod 342). Since 7^84 = (7^3)^28, remainder is 1^28 = 1.",
        "solution": "Step 1: Note 7^3 = 343 = 342 + 1.\nStep 2: 7^84 = (7^3)^28 ≡ 1^28 = 1 (mod 342).",
        "tags": ["PYQ", "Number System", "Remainders"],
    },
    {
        "question_text": "When 200 is divided by a positive integer x, the remainder is 8. How many values of x are possible?",
        "options": ["6", "7", "8", "9"],
        "correct_option_index": 2,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "is_pyq": True,
        "explanation": "x divides 200 - 8 = 192 and x > 8. Factors of 192 (2^6 × 3) are 1,2,3,4,6,8,12,16,24,32,48,64,96,192 (14 total). Factors <= 8 are 6, leaving 14 - 6 = 8 values.",
        "solution": "Step 1: x must divide 192 and satisfy x > 8.\nStep 2: 192 = 2^6 × 3^1 has 7 × 2 = 14 factors.\nStep 3: Exclude factors <= 8 (1, 2, 3, 4, 6, 8) -> 14 - 6 = 8 values.",
        "tags": ["PYQ", "Number System", "Factors"],
    },
    {
        "question_text": "Simplify: (1 - 1/3)(1 - 1/4)(1 - 1/5)...(1 - 1/99)(1 - 1/100).",
        "options": ["1/50", "1/100", "2/99", "1/25"],
        "correct_option_index": 0,
        "difficulty": "medium",
        "marks": 1,
        "negative_marks": 0.25,
        "is_pyq": True,
        "explanation": "Product telescopes: (2/3)(3/4)(4/5)...(98/99)(99/100) = 2/100 = 1/50.",
        "solution": "Step 1: Rewrite each term: 2/3 × 3/4 × 4/5 × ... × 99/100.\nStep 2: Cancel adjacent denominators and numerators.\nStep 3: Remaining = 2/100 = 1/50.",
        "tags": ["PYQ", "Simplification", "Fractions"],
    },
    {
        "question_text": "What is the value of (111111)^2?",
        "options": ["12345654321", "123456654321", "1234554321", "112233445566"],
        "correct_option_index": 0,
        "difficulty": "easy",
        "marks": 1,
        "negative_marks": 0.25,
        "is_pyq": True,
        "explanation": "Squaring a repunit of n ones gives the palindrome 12...n...21. For n = 6, (111111)^2 = 12345654321.",
        "solution": "Step 1: Count digits: 6 ones.\nStep 2: Write ascending 1 to 6 then descending 5 to 1: 12345654321.",
        "tags": ["PYQ", "Simplification", "Number Patterns"],
    },
]

# Fix the 4 minor arithmetic index mismatches spotted during authoring before writing JSON!
# Q1: unit digit is 2 -> index 0
questions[0]["correct_option_index"] = 0
questions[0]["explanation"] = "Multiply only the unit digits: 7 × 9 = 63 (unit digit 3); 3 × 3 = 9; 9 × 8 = 72, so the unit digit is 2."
# Q25 (80! power of 6): 36 -> index 0
questions[19]  # sanity check
questions[19]["question_text"]  # ok
questions[19]
for q in questions:
    if "highest power of 6 that completely divides 80!" in q["question_text"]:
        q["correct_option_index"] = 0
        q["explanation"] = "6 = 2 × 3, so the limiting prime is 3. Power of 3 in 80! = floor(80/3) + floor(80/9) + floor(80/27) = 26 + 8 + 2 = 36."
    if "19 + 8√3" in q["question_text"]:
        q["correct_option_index"] = 2
        q["explanation"] = "19 + 8√3 = (4 + √3)^2 and 19 - 8√3 = (4 - √3)^2. Thus (4 + √3) - (4 - √3) = 2√3."
    if "neither 2, nor 3, nor 5" in q["question_text"]:
        q["correct_option_index"] = 2
        q["explanation"] = "By Inclusion-Exclusion: multiples of 2 (250) + 3 (166) + 5 (100) - 6 (83) - 10 (50) - 15 (33) + 30 (16) = 366. Remaining = 500 - 366 = 134."
    if "985x3678y" in q["question_text"]:
        q["correct_option_index"] = 0
        q["explanation"] = "Divisible by 72 means divisible by 8 and 9. Last 3 digits 78y divisible by 8 gives y = 4. Digit sum 50 + x divisible by 9 gives x = 4. Thus 4x - 3y = 16 - 12 = 4."

assert len(questions) == 50, f"Expected 50 questions, got {len(questions)}"

spec = {
    "phase": "Phase 1",
    "subject": {
        "id": "a0000000-0000-0000-0000-000000000001",
        "name": "Quantitative Aptitude",
        "slug": "quantitative-aptitude",
        "description": "Mathematical foundations, arithmetic, algebra, and numerical reasoning"
    },
    "topic": {
        "name": "Number System & Simplification",
        "description": "Divisibility, remainders, factorials, HCF/LCM, surds, indices, and rapid approximation."
    },
    "questions": questions,
    "lms": {
        "lesson": {
            "id": "lesson-quant-number-system",
            "course_node_id": "2a9dee3d-dc3e-5a62-be93-08126a44489f",
            "title": "Number System & Rapid Simplification Mastery",
            "slug": "number-system-simplification-mastery",
            "summary": "Core number theory invariants: divisibility rules, modular remainders, cyclicity of unit digits, factorial trailing zeroes, and algebraic simplification.",
            "duration_minutes": 35,
            "is_published": True,
            "sections": [
                {
                    "id": "sec-ns-1",
                    "title": "Divisibility & Remainder Invariants",
                    "content": "Every composite divisor can be broken into coprime factors (e.g., 72 = 8 × 9, 88 = 8 × 11). Always test the most restrictive constraint (last 3 digits for 8, alternating sum for 11) before solving digit-sum equations for 3 or 9."
                },
                {
                    "id": "sec-ns-2",
                    "title": "Cyclicity, Factorials & Approximation",
                    "content": "Unit digits of powers repeat every 4 steps (or 1/2 for 0, 1, 5, 6, 4, 9). Trailing zeroes in n! equal the Legendre sum of floor(n / 5^k). In simplification, replace algebraic cubes and squares with standard identities before computing."
                }
            ],
            "methods": [
                {
                    "id": "meth-ns-1",
                    "name": "Modular & Negative Remainder Method",
                    "description": "Replace large bases with small positive or negative remainders modulo the divisor before exponentiation."
                },
                {
                    "id": "meth-ns-2",
                    "name": "Legendre's Prime-Power Formula",
                    "description": "Find the highest power of prime p in n! by summing floor(n/p) + floor(n/p^2) + ... until the quotient is 0."
                }
            ],
            "tricks": [
                {
                    "id": "trick-ns-1",
                    "title": "72-Rule Split",
                    "content": "Test 8 on the last 3 digits first to lock y, then use 9's digit sum to lock x."
                },
                {
                    "id": "trick-ns-2",
                    "title": "Coprime Sum-HCF Shortcut",
                    "content": "When sum S and HCF H are given, valid pairs equal the count of coprime pairs summing to S / H."
                }
            ],
            "examples": [
                {
                    "id": "ex-ns-1",
                    "problem": "Find the remainder when 7^84 is divided by 342.",
                    "solution": "7^3 = 343 ≡ 1 (mod 342), so 7^84 = (7^3)^28 ≡ 1^28 = 1."
                }
            ]
        },
        "flashcardDeck": {
            "id": "deck-number-system-mastery",
            "course_node_id": "2a9dee3d-dc3e-5a62-be93-08126a44489f",
            "lesson_id": "lesson-quant-number-system",
            "title": "Number System & Simplification Formulas",
            "description": "High-yield theorems for remainders, factor counts, Legendre formula, and algebraic identities.",
            "category": "Quantitative Aptitude",
            "card_count": 5,
            "display_order": 3,
            "is_published": True,
            "cards": [
                {
                    "id": "card-ns-1",
                    "deck_id": "deck-number-system-mastery",
                    "front_text": "What is the formula for the total number of factors of N = p1^a × p2^b × p3^c?",
                    "front_latex": "\\tau(N)",
                    "back_text": "(a + 1)(b + 1)(c + 1)",
                    "back_latex": "(a+1)(b+1)(c+1)",
                    "hint": "Add 1 to each prime exponent and multiply.",
                    "trick": "For even factors, do NOT add 1 to the exponent of 2.",
                    "display_order": 1
                },
                {
                    "id": "card-ns-2",
                    "deck_id": "deck-number-system-mastery",
                    "front_text": "State Fermat's Little Theorem for prime p when gcd(a, p) = 1.",
                    "front_latex": "a^{p-1} \\pmod p",
                    "back_text": "a^(p-1) ≡ 1 (mod p), and a^p ≡ a (mod p).",
                    "back_latex": "a^{p-1} \\equiv 1 \\pmod p",
                    "hint": "Applies strictly when p is prime.",
                    "trick": "Exponent reduces modulo (p - 1).",
                    "display_order": 2
                },
                {
                    "id": "card-ns-3",
                    "deck_id": "deck-number-system-mastery",
                    "front_text": "How do you compute trailing zeroes in n!?",
                    "front_latex": "v_5(n!)",
                    "back_text": "floor(n/5) + floor(n/25) + floor(n/125) + ...",
                    "back_latex": "\\sum_{k \\ge 1} \\lfloor n / 5^k \\rfloor",
                    "hint": "Count powers of 5 since 2s are always more abundant.",
                    "trick": "Divide successively by 5 and sum the integer quotients.",
                    "display_order": 3
                },
                {
                    "id": "card-ns-4",
                    "deck_id": "deck-number-system-mastery",
                    "front_text": "How do you find the largest divisor leaving the same remainder for a, b, c?",
                    "front_latex": "\\text{HCF}(|a-b|, |b-c|, |c-a|)",
                    "back_text": "Take the HCF of all pairwise differences.",
                    "back_latex": "\\gcd(|a-b|, |b-c|)",
                    "hint": "Subtracting eliminates the common remainder.",
                    "trick": "Pairwise differences cancel the unknown remainder r.",
                    "display_order": 4
                },
                {
                    "id": "card-ns-5",
                    "deck_id": "deck-number-system-mastery",
                    "front_text": "What is (a + b)^2 + (a - b)^2?",
                    "front_latex": "(a+b)^2 + (a-b)^2",
                    "back_text": "2(a^2 + b^2)",
                    "back_latex": "2(a^2 + b^2)",
                    "hint": "The +2ab and -2ab terms cancel.",
                    "trick": "Sum of squares of sum and difference is always twice (a^2 + b^2).",
                    "display_order": 5
                }
            ]
        },
        "memoryMap": {
            "id": "mmap-number-system",
            "course_node_id": "2a9dee3d-dc3e-5a62-be93-08126a44489f",
            "lesson_id": "lesson-quant-number-system",
            "title": "Number System Concept Map",
            "description": "Core pillars of Number System & Simplification.",
            "graph_data": {
                "nodes": [
                    {"id": "ns-root", "label": "Number System", "x": 400, "y": 60},
                    {"id": "ns-div", "label": "Divisibility & HCF/LCM", "x": 150, "y": 180},
                    {"id": "ns-rem", "label": "Remainders & Cyclicity", "x": 400, "y": 180},
                    {"id": "ns-fac", "label": "Factors & Factorials", "x": 650, "y": 180}
                ],
                "edges": [
                    {"from": "ns-root", "to": "ns-div", "label": "Coprime Split"},
                    {"from": "ns-root", "to": "ns-rem", "label": "Modular Reduction"},
                    {"from": "ns-root", "to": "ns-fac", "label": "Prime Factorization"}
                ]
            },
            "display_order": 1,
            "is_published": True
        },
        "scenario": {
            "id": "scen-number-system-1",
            "course_node_id": "2a9dee3d-dc3e-5a62-be93-08126a44489f",
            "lesson_id": "lesson-quant-number-system",
            "title": "Distributed Hash-Shard Key Partitioning",
            "domain": "Software Systems & Throughput Engineering",
            "narrative": "A backend engineer needs to partition incoming request IDs across 72 database-free JSON shards using modular hashing and verify periodic batch sync intervals (6s, 8s, 12s, 18s).",
            "concept_applied": "Coprime Divisibility (8 × 9) and LCM Synchronization",
            "worked_solution": "Step 1: Verify shard alignment mod 8 using last 3 digits and mod 9 using digit sum.\nStep 2: Compute LCM(6, 8, 12, 18) = 72 seconds for full-cluster sync.",
            "key_insight": "Large modular checks decompose cleanly into coprime prime-power checks.",
            "display_order": 1,
            "is_published": True
        }
    },
    "conceptSlides": {
        "topic": {
            "id": "00000000-0000-0000-0000-000000000002",
            "slug": "number-system",
            "title": "Number System",
            "exam_category": "Quantitative Aptitude",
            "description": "Master divisibility, modular remainders, unit-digit cyclicity, and factorial powers.",
            "is_published": True,
            "created_at": "2027-01-01T00:00:00.000Z"
        },
        "slides": [
            {
                "id": "00000000-0000-0000-0000-000000000201",
                "topic_id": "00000000-0000-0000-0000-000000000002",
                "position": 1,
                "theme": "light",
                "notes": "Title slide",
                "visual_type": "title",
                "content": {
                    "eyebrow": "Quantitative Aptitude",
                    "title": "Number System",
                    "subtitle": "Divisibility, modular remainders, and prime-power structure."
                }
            },
            {
                "id": "00000000-0000-0000-0000-000000000202",
                "topic_id": "00000000-0000-0000-0000-000000000002",
                "position": 2,
                "theme": "light",
                "notes": "Takeaway",
                "visual_type": "takeaway",
                "content": {
                    "heading": "Core Number Theory Rule",
                    "points": [
                        "Split composite divisors into coprime factors (e.g., 72 = 8 × 9).",
                        "Use negative remainders (-1 mod d) to collapse large exponents.",
                        "Count trailing zeroes in n! via successive division by 5."
                    ]
                }
            }
        ]
    }
}

out_path = Path("scripts/phase_specs/phase-1-number-system.json")
out_path.parent.mkdir(parents=True, exist_ok=True)
out_path.write_text(json.dumps(spec, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
print(f"Wrote {out_path} with {len(questions)} questions.")
