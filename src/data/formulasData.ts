export interface MathFormula {
  id: string;
  category: string;
  name: string;
  formula: string;
  hindi: string;
  example: string;
  answer: string;
}

export const FORMULA_CATEGORIES: string[] = [
  'All',
  'Algebra',
  'Geometry',
  'Mensuration',
  'Area and Perimeter',
  'Volume and Surface Area',
  'Trigonometry',
  'Percentage',
  'Profit and Loss',
  'Speed, Time and Distance',
  'Statistics',
  'Probability',
  'Number System',
];

export const FORMULAS_DATA: MathFormula[] = [
  // 1. Algebra
  {
    id: 'alg-1',
    category: 'Algebra',
    name: 'Square of Sum',
    formula: '(a + b)² = a² + 2ab + b²',
    hindi:
      'Do numbers ke sum ka square nikalne ke liye pehle ka square, plus dono ke product ka double, plus doosre ka square karte hain.',
    example: 'Find (3 + 4)² = 3² + 2(3)(4) + 4² = 9 + 24 + 16',
    answer: 'Answer: 49',
  },
  {
    id: 'alg-2',
    category: 'Algebra',
    name: 'Square of Difference',
    formula: '(a − b)² = a² − 2ab + b²',
    hindi:
      'Do numbers ke difference ka square nikalte waqt a² aur b² ko jodkar usme se 2ab ghatate hain.',
    example: 'Find (10 − 2)² = 10² − 2(10)(2) + 2² = 100 − 40 + 4',
    answer: 'Answer: 64',
  },
  {
    id: 'alg-3',
    category: 'Algebra',
    name: 'Difference of Squares',
    formula: 'a² − b² = (a − b)(a + b)',
    hindi:
      'Do squares ke beech minus ho toh unhe (a − b) aur (a + b) ke multiplication mein tod sakte hain.',
    example: '15² − 5² = (15 − 5)(15 + 5) = 10 × 20',
    answer: 'Answer: 200',
  },
  {
    id: 'alg-4',
    category: 'Algebra',
    name: 'Quadratic Formula',
    formula: 'x = [−b ± √(b² − 4ac)] / 2a',
    hindi:
      'ax² + bx + c = 0 equation ke roots nikalne ka yeh sabse reliable formula hai.',
    example: 'For x² − 5x + 6 = 0: x = [5 ± √(25 − 24)] / 2 = (5 ± 1)/2',
    answer: 'Answer: x = 3, 2',
  },

  // 2. Geometry
  {
    id: 'geo-1',
    category: 'Geometry',
    name: 'Pythagoras Theorem',
    formula: 'a² + b² = c²',
    hindi:
      'Right-angled triangle mein base (a) aur height (b) ke squares ka sum sabse lambi side hypotenuse (c) ke square ke barabar hota hai.',
    example: 'If a = 3, b = 4: c² = 3² + 4² = 9 + 16 = 25 ⇒ c = √25',
    answer: 'Answer: c = 5',
  },
  {
    id: 'geo-2',
    category: 'Geometry',
    name: 'Area of Triangle',
    formula: 'Area = ½ × base × height',
    hindi:
      'Triangle ka area nikalne ke liye uske base aur perpendicular height ko multiply karke 2 se divide karte hain.',
    example: 'Base = 10 cm, Height = 6 cm ⇒ Area = ½ × 10 × 6',
    answer: 'Answer: 30 cm²',
  },
  {
    id: 'geo-3',
    category: 'Geometry',
    name: 'Area of Circle',
    formula: 'Area = πr²',
    hindi:
      'Circle ke andar ki poori jagah (area) π aur radius ke square ko multiply karke milti hai (π ≈ 22/7 ya 3.14).',
    example: 'If radius r = 7 cm ⇒ Area = (22/7) × 7 × 7',
    answer: 'Answer: 154 cm²',
  },
  {
    id: 'geo-4',
    category: 'Geometry',
    name: 'Circumference of Circle',
    formula: 'C = 2πr',
    hindi:
      'Circle ki poori gol boundary ki length ko Circumference kehte hain, jo 2 × π × radius ke barabar hoti hai.',
    example: 'If r = 7 cm ⇒ C = 2 × (22/7) × 7',
    answer: 'Answer: 44 cm',
  },

  // 3. Mensuration
  {
    id: 'men-1',
    category: 'Mensuration',
    name: 'Area of Square',
    formula: 'Area = side²',
    hindi:
      'Square ki ek side ko khud se multiply (side × side) karne par uska area milta hai.',
    example: 'Side = 9 cm ⇒ Area = 9 × 9',
    answer: 'Answer: 81 cm²',
  },
  {
    id: 'men-2',
    category: 'Mensuration',
    name: 'Area of Rectangle',
    formula: 'Area = length × breadth',
    hindi:
      'Rectangle ki lambai (length) aur chaudai (breadth) ko multiply karke uska area nikalte hain.',
    example: 'l = 12 cm, b = 5 cm ⇒ Area = 12 × 5',
    answer: 'Answer: 60 cm²',
  },

  // 4. Area and Perimeter
  {
    id: 'ap-1',
    category: 'Area and Perimeter',
    name: 'Perimeter of Rectangle',
    formula: 'Perimeter = 2(l + b)',
    hindi:
      'Rectangle ki chaaron sides ki total lambai nikalne ke liye length aur breadth ko jodkar 2 se guna karte hain.',
    example: 'l = 8 cm, b = 4 cm ⇒ P = 2(8 + 4) = 2 × 12',
    answer: 'Answer: 24 cm',
  },
  {
    id: 'ap-2',
    category: 'Area and Perimeter',
    name: 'Area of Trapezium',
    formula: 'Area = ½(a + b) × h',
    hindi:
      'Trapezium ki dono parallel sides (a aur b) ko jodkar aadha karein aur height (h) se multiply karein.',
    example: 'a = 6 cm, b = 10 cm, h = 5 cm ⇒ ½(6+10)×5 = 8×5',
    answer: 'Answer: 40 cm²',
  },

  // 5. Volume and Surface Area
  {
    id: 'vol-1',
    category: 'Volume and Surface Area',
    name: 'Volume of Cube',
    formula: 'Volume = a³',
    hindi:
      'Cube ki ek side (a) ko teen baar multiply (a × a × a) karne par uska volume milta hai.',
    example: 'Side a = 4 cm ⇒ Volume = 4 × 4 × 4',
    answer: 'Answer: 64 cm³',
  },
  {
    id: 'vol-2',
    category: 'Volume and Surface Area',
    name: 'Volume of Cuboid',
    formula: 'Volume = l × b × h',
    hindi:
      'Cuboid box ki capacity (volume) nikalne ke liye length, breadth aur height teeno ko multiply karte hain.',
    example: 'l = 5, b = 4, h = 3 ⇒ Volume = 5 × 4 × 3',
    answer: 'Answer: 60 cubic units',
  },
  {
    id: 'vol-3',
    category: 'Volume and Surface Area',
    name: 'Volume of Cylinder',
    formula: 'Volume = πr²h',
    hindi:
      'Cylinder ke base circle ka area (πr²) aur height (h) ko multiply karne par cylinder ka volume aata hai.',
    example: 'r = 7 cm, h = 10 cm ⇒ (22/7) × 7 × 7 × 10',
    answer: 'Answer: 1540 cm³',
  },
  {
    id: 'vol-4',
    category: 'Volume and Surface Area',
    name: 'Volume of Sphere',
    formula: 'Volume = (4/3)πr³',
    hindi:
      'Gol ball (sphere) ka volume (4/3) × π × r³ formula se nikalte hain.',
    example: 'r = 3 cm ⇒ (4/3) × π × 27 = 36π',
    answer: 'Answer: 113.04 cm³ (approx)',
  },

  // 6. Trigonometry
  {
    id: 'trig-1',
    category: 'Trigonometry',
    name: 'Basic Trig Ratios',
    formula: 'sin θ = P/H  |  cos θ = B/H  |  tan θ = P/B',
    hindi:
      'Right triangle mein P = Perpendicular, B = Base aur H = Hypotenuse hota hai. Yaad rakhein: Pandit Badri Prasad / Har Har Bole.',
    example: 'If P = 3, B = 4, H = 5 ⇒ sin θ = 3/5, cos θ = 4/5',
    answer: 'Answer: tan θ = 3/4',
  },
  {
    id: 'trig-2',
    category: 'Trigonometry',
    name: 'Fundamental Trig Identity',
    formula: 'sin²θ + cos²θ = 1',
    hindi:
      'Kisi bhi angle θ ke liye sin²θ aur cos²θ ka jod hamesha 1 hota hai.',
    example: 'For θ = 30°: (1/2)² + (√3/2)² = 1/4 + 3/4',
    answer: 'Answer: 1',
  },

  // 7. Percentage
  {
    id: 'pct-1',
    category: 'Percentage',
    name: 'Percentage Formula',
    formula: 'Percentage = (Part / Whole) × 100',
    hindi:
      'Kisi hisse ko 100 ke hisaab se dekhne ke liye Part ko Total (Whole) se divide karke 100 se multiply karte hain.',
    example: 'Marks = 45 out of 50 ⇒ (45 / 50) × 100',
    answer: 'Answer: 90%',
  },
  {
    id: 'pct-2',
    category: 'Percentage',
    name: 'Percentage of a Number',
    formula: 'X% of Y = (X / 100) × Y',
    hindi:
      'Kisi number Y ka X percent nikalne ke liye X ko 100 se divide karke Y se multiply karein.',
    example: '20% of 150 = (20 / 100) × 150',
    answer: 'Answer: 30',
  },

  // 8. Profit and Loss
  {
    id: 'pl-1',
    category: 'Profit and Loss',
    name: 'Profit & Profit %',
    formula: 'Profit = SP − CP  |  Profit % = (Profit / CP) × 100',
    hindi:
      'Jab Selling Price (SP) Cost Price (CP) se zyada ho toh Profit hota hai. Profit % hamesha CP par nikalta hai.',
    example: 'CP = ₹200, SP = ₹250 ⇒ Profit = ₹50 ⇒ (50/200)×100',
    answer: 'Answer: 25% Profit',
  },
  {
    id: 'pl-2',
    category: 'Profit and Loss',
    name: 'Loss & Loss %',
    formula: 'Loss = CP − SP  |  Loss % = (Loss / CP) × 100',
    hindi:
      'Jab kharidne ka daam (CP) bechne ke daam (SP) se zyada ho toh nuksan (Loss) hota hai.',
    example: 'CP = ₹500, SP = ₹450 ⇒ Loss = ₹50 ⇒ (50/500)×100',
    answer: 'Answer: 10% Loss',
  },

  // 9. Speed, Time and Distance
  {
    id: 'std-1',
    category: 'Speed, Time and Distance',
    name: 'Speed, Distance & Time',
    formula: 'Speed = Distance / Time  |  Distance = Speed × Time',
    hindi:
      'Gaadi ki speed nikalne ke liye tay ki gayi doori (Distance) ko lage hue samay (Time) se divide karte hain.',
    example: 'Distance = 120 km, Time = 2 hours ⇒ Speed = 120 / 2',
    answer: 'Answer: 60 km/h',
  },

  // 10. Statistics
  {
    id: 'stat-1',
    category: 'Statistics',
    name: 'Mean (Average)',
    formula: 'Mean = Sum of all observations / Total number of observations',
    hindi:
      'Sabhi numbers ko jodkar jitne numbers hain usse divide karne par Average (Mean) milta hai.',
    example: 'Data: 10, 20, 30 ⇒ Mean = (10 + 20 + 30) / 3 = 60 / 3',
    answer: 'Answer: 20',
  },

  // 11. Probability
  {
    id: 'prob-1',
    category: 'Probability',
    name: 'Probability of an Event',
    formula: 'P(E) = Favourable Outcomes / Total Outcomes',
    hindi:
      'Kisi ghatna ke hone ka chance (0 se 1 ke beech): jo chahiye woh upar aur total possible outcomes neeche likhte hain.',
    example: 'Dice fenkne par 4 aane ki probability = 1 / 6',
    answer: 'Answer: 1/6',
  },

  // 12. Number System
  {
    id: 'num-1',
    category: 'Number System',
    name: 'HCF & LCM Relation',
    formula: 'HCF × LCM = Product of Two Numbers (a × b)',
    hindi:
      'Kisi bhi do numbers ka HCF aur LCM multiply karne par un dono numbers ke multiplication ke barabar hota hai.',
    example: 'Numbers = 12, 18; HCF = 6 ⇒ 6 × LCM = 12 × 18 = 216',
    answer: 'Answer: LCM = 36',
  },
];
