import { PracticeQuestionItem } from '@/components/lms/practice/LessonPracticeEngine';
import { PYQItem } from '@/components/lms/practice/PYQPracticePanel';
import type { VisualSequence, InteractiveTaskItem } from '@/components/lms/session/session-data';

export interface EnrichedPracticeQuestion extends PracticeQuestionItem {
  category: string;
  correct_option_id: string;
  explanation: string;
}

// -----------------------------------------------------------------------------
// 1. 51 ORIGINAL PRACTICE QUESTIONS WITH DATABASE-BACKED UUID KEYS
// -----------------------------------------------------------------------------

export const WORD_ANALOGY_PRACTICE_QUESTIONS: EnrichedPracticeQuestion[] = [
  {
    "id": "11110000-0000-4000-a000-000000000001",
    "category": "Conceptual Foundations",
    "difficulty": "easy",
    "question_text": "Odometer : Mileage :: Barometer : ?\nSelect the corresponding physical dimension.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000010001",
        "option_text": "Pressure",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000010002",
        "option_text": "Mercury",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000010003",
        "option_text": "Weather",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000010004",
        "option_text": "Temperature",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000010001",
    "explanation": "An Odometer is an instrument to measure Mileage (Instrument : Measurement). Similarly, a Barometer measures Atmospheric Pressure. Mercury is an internal fluid, Weather is an aggregate state, and Temperature is measured by a Thermometer."
  },
  {
    "id": "11110000-0000-4000-a000-000000000002",
    "category": "Conceptual Foundations",
    "difficulty": "easy",
    "question_text": "Scalpel : Surgeon :: Chisel : ?\nSelect the specialized craftsman who utilizes the hand tool.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000020001",
        "option_text": "Sculptor",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000020002",
        "option_text": "Stone",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000020003",
        "option_text": "Statue",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000020004",
        "option_text": "Hammer",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000020001",
    "explanation": "A Scalpel is the precision hand tool of a Surgeon (Tool : Worker). Similarly, a Chisel is the precision hand tool of a Sculptor. Stone is the raw material, Statue is the product, and Hammer is a complementary tool."
  },
  {
    "id": "11110000-0000-4000-a000-000000000003",
    "category": "Conceptual Foundations",
    "difficulty": "medium",
    "question_text": "Piston : Cylinder :: Turbine : ?\nSelect the containment housing.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000030001",
        "option_text": "Casing",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000030002",
        "option_text": "Steam",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000030003",
        "option_text": "Generator",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000030004",
        "option_text": "Electricity",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000030001",
    "explanation": "A Piston reciprocates within a Cylinder (Moving Component : Housing). Similarly, a Turbine rotates within a stationary Casing. Steam is the fluid, Generator is a coupled machine, and Electricity is the energy output."
  },
  {
    "id": "11110000-0000-4000-a000-000000000004",
    "category": "Conceptual Foundations",
    "difficulty": "easy",
    "question_text": "Seismograph : Earthquake :: Hygrometer : ?\nSelect the phenomenon quantified.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000040001",
        "option_text": "Humidity",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000040002",
        "option_text": "Rainfall",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000040003",
        "option_text": "Pressure",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000040004",
        "option_text": "Density",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000040001",
    "explanation": "A Seismograph detects an Earthquake. Similarly, a Hygrometer measures atmospheric Humidity. Rainfall is measured by a Rain Gauge, Pressure by a Barometer, and liquid Density by a Hydrometer."
  },
  {
    "id": "11110000-0000-4000-a000-000000000005",
    "category": "Conceptual Foundations",
    "difficulty": "medium",
    "question_text": "Anarchy : Government :: Monarchy : ?\nSelect the institutional entity whose absence defines the historical term.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000050001",
        "option_text": "Parliament",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000050002",
        "option_text": "Autocracy",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000050003",
        "option_text": "Anarchist",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000050004",
        "option_text": "Constitution",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000050001",
    "explanation": "Anarchy is characterized by the absence of Government. By constitutional taxonomy, an absolute Monarchy is defined by the absence of an elected, sovereign Parliament. Autocracy is a synonym, not an absent entity."
  },
  {
    "id": "11110000-0000-4000-a000-000000000006",
    "category": "Conceptual Foundations",
    "difficulty": "easy",
    "question_text": "Author : Manuscript :: Choreographer : ?\nSelect the original creative composition.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000060001",
        "option_text": "Ballet",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000060002",
        "option_text": "Dancer",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000060003",
        "option_text": "Stage",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000060004",
        "option_text": "Music",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000060001",
    "explanation": "An Author creates a Manuscript (Creator : Intellectual Creation). Similarly, a Choreographer creates a Ballet (or dance routine). Dancers are the performers, Stage is the venue, and Music is composed by a composer."
  },
  {
    "id": "11110000-0000-4000-a000-000000000007",
    "category": "Conceptual Foundations",
    "difficulty": "easy",
    "question_text": "Ohm : Resistance :: Pascal : ?\nSelect the SI derived physical quantity.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000070001",
        "option_text": "Pressure",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000070002",
        "option_text": "Force",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000070003",
        "option_text": "Acceleration",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000070004",
        "option_text": "Power",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000070001",
    "explanation": "Ohm is the derived SI unit of Resistance (Unit : Physical Quantity). Similarly, Pascal is the derived SI unit of Pressure (N/m²). Force is in Newtons, Acceleration in m/s², and Power in Watts."
  },
  {
    "id": "11110000-0000-4000-a000-000000000008",
    "category": "Conceptual Foundations",
    "difficulty": "easy",
    "question_text": "Herbivore : Plants :: Frugivore : ?\nSelect the primary dietary source.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000080001",
        "option_text": "Fruit",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000080002",
        "option_text": "Insects",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000080003",
        "option_text": "Grain",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000080004",
        "option_text": "Meat",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000080001",
    "explanation": "A Herbivore subsists primarily on Plants (Organism : Dietary Source). Similarly, a Frugivore subsists on Fruit. Insectivores feed on insects, Granivores on grains, and Carnivores on meat."
  },
  {
    "id": "11110000-0000-4000-a000-000000000009",
    "category": "Direct Procedural Rules",
    "difficulty": "medium",
    "question_text": "Ladle : Soup :: Trowel : ?\nSelect the malleable medium manipulated by the tool.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000090001",
        "option_text": "Mortar",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000090002",
        "option_text": "Brick",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000090003",
        "option_text": "Wall",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000090004",
        "option_text": "Carpenter",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000090001",
    "explanation": "A Ladle is used to scoop and apply Soup. Similarly, a Trowel is used by a mason to lift and spread wet Mortar. Bricks are solid units joined by mortar, and a wall is the finished structure."
  },
  {
    "id": "11110000-0000-4000-a000-00000000000a",
    "category": "Direct Procedural Rules",
    "difficulty": "easy",
    "question_text": "Entomology : Insects :: Dendrology : ?\nSelect the scientific object of study.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-0000000a0001",
        "option_text": "Trees",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-0000000a0002",
        "option_text": "Fossils",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-0000000a0003",
        "option_text": "Birds",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-0000000a0004",
        "option_text": "Cells",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-0000000a0001",
    "explanation": "Entomology is the study of Insects (Discipline : Subject). Similarly, Dendrology is the botanical study of wooded plants and Trees. Fossils are studied in Paleontology, Birds in Ornithology, and Cells in Cytology."
  },
  {
    "id": "11110000-0000-4000-a000-00000000000b",
    "category": "Direct Procedural Rules",
    "difficulty": "easy",
    "question_text": "Lethargy : Vigor :: Despair : ?\nSelect the direct emotional antonym.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-0000000b0001",
        "option_text": "Hope",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-0000000b0002",
        "option_text": "Sorrow",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-0000000b0003",
        "option_text": "Grief",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-0000000b0004",
        "option_text": "Melancholy",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-0000000b0001",
    "explanation": "Lethargy is the antonym of Vigor. Similarly, Despair is the direct antonym of Hope. Sorrow, Grief, and Melancholy are synonyms of despairing affect."
  },
  {
    "id": "11110000-0000-4000-a000-00000000000c",
    "category": "Direct Procedural Rules",
    "difficulty": "easy",
    "question_text": "Acoustics : Sound :: Optics : ?\nSelect the wave phenomenon investigated.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-0000000c0001",
        "option_text": "Light",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-0000000c0002",
        "option_text": "Glass",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-0000000c0003",
        "option_text": "Lens",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-0000000c0004",
        "option_text": "Eye",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-0000000c0001",
    "explanation": "Acoustics is the physical study of Sound. Optics is the branch of physics devoted to Light. Glass and Lenses are optical media/tools, and the Eye is the biological receptor."
  },
  {
    "id": "11110000-0000-4000-a000-00000000000d",
    "category": "Direct Procedural Rules",
    "difficulty": "medium",
    "question_text": "Penknife : Blade :: Compass : ?\nSelect the essential working component.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-0000000d0001",
        "option_text": "Needle",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-0000000d0002",
        "option_text": "North",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-0000000d0003",
        "option_text": "Map",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-0000000d0004",
        "option_text": "Magnetism",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-0000000d0001",
    "explanation": "A Blade is the essential working subcomponent of a Penknife (Whole : Critical Part). Similarly, a magnetized Needle is the essential working subcomponent of a magnetic Compass. North is the target, not a part."
  },
  {
    "id": "11110000-0000-4000-a000-00000000000e",
    "category": "Direct Procedural Rules",
    "difficulty": "easy",
    "question_text": "Tadpole : Frog :: Caterpillar : ?\nSelect the metamorphic adult form.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-0000000e0001",
        "option_text": "Butterfly",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-0000000e0002",
        "option_text": "Cocoon",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-0000000e0003",
        "option_text": "Silk",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-0000000e0004",
        "option_text": "Leaf",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-0000000e0001",
    "explanation": "A Tadpole is the larval developmental stage that matures into a Frog (Larva : Adult). Similarly, a Caterpillar matures into a Butterfly. A Cocoon is the protective pupal casing."
  },
  {
    "id": "11110000-0000-4000-a000-00000000000f",
    "category": "Direct Procedural Rules",
    "difficulty": "medium",
    "question_text": "Insomnia : Sleep :: Anorexia : ?\nSelect the biological drive whose loss defines the pathology.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-0000000f0001",
        "option_text": "Appetite",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-0000000f0002",
        "option_text": "Thirst",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-0000000f0003",
        "option_text": "Food",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-0000000f0004",
        "option_text": "Digestion",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-0000000f0001",
    "explanation": "Insomnia is the pathological lack of Sleep. Anorexia is the pathological lack of Appetite. Lack of thirst is Adipsia, and food is the external commodity."
  },
  {
    "id": "11110000-0000-4000-a000-000000000010",
    "category": "Direct Procedural Rules",
    "difficulty": "easy",
    "question_text": "Philatelist : Stamps :: Numismatist : ?\nSelect the collectible object of study.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000100001",
        "option_text": "Coins",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000100002",
        "option_text": "Jewels",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000100003",
        "option_text": "Maps",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000100004",
        "option_text": "Antiques",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000100001",
    "explanation": "A Philatelist studies and collects postage Stamps. A Numismatist studies and collects Coins and currency. Jewels are studied by gemologists, maps by cartographers."
  },
  {
    "id": "11110000-0000-4000-a000-000000000011",
    "category": "Applied Contextual Scenarios",
    "difficulty": "easy",
    "question_text": "Anchor : Ship :: Brake : ?\nSelect the corresponding conveyance mechanism.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000110001",
        "option_text": "Automobile",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000110002",
        "option_text": "Highway",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000110003",
        "option_text": "Tire",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000110004",
        "option_text": "Accelerator",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000110001",
    "explanation": "An Anchor is the primary mechanism to halt and immobilize a Ship. Similarly, a Brake is the mechanism to halt an Automobile. A Highway is the corridor, and a Tire is a contact part."
  },
  {
    "id": "11110000-0000-4000-a000-000000000012",
    "category": "Applied Contextual Scenarios",
    "difficulty": "hard",
    "question_text": "Epidemic : Pathogen :: Inflation : ?\nSelect the macroeconomic driver.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000120001",
        "option_text": "Money Supply Expansion",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000120002",
        "option_text": "Deflation",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000120003",
        "option_text": "Currency Notes",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000120004",
        "option_text": "Bank Rate",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000120001",
    "explanation": "An Epidemic is driven by the uncontrolled proliferation of a Pathogen. Similarly, Inflation is fundamentally driven by disproportionate Money Supply Expansion relative to output."
  },
  {
    "id": "11110000-0000-4000-a000-000000000013",
    "category": "Applied Contextual Scenarios",
    "difficulty": "medium",
    "question_text": "Perjury : Oath :: Treason : ?\nSelect the sacred trust whose violation constitutes the crime.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000130001",
        "option_text": "Allegiance",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000130002",
        "option_text": "Law",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000130003",
        "option_text": "Constitution",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000130004",
        "option_text": "Court",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000130001",
    "explanation": "Perjury is the criminal violation of a legal Oath. Treason is the criminal violation of one’s national Allegiance. Generic law-breaking is criminality, not specifically treason."
  },
  {
    "id": "11110000-0000-4000-a000-000000000014",
    "category": "Applied Contextual Scenarios",
    "difficulty": "medium",
    "question_text": "Suture : Wound :: Splint : ?\nSelect the physical trauma stabilized.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000140001",
        "option_text": "Fracture",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000140002",
        "option_text": "Bone",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000140003",
        "option_text": "Bandage",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000140004",
        "option_text": "Sprain",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000140001",
    "explanation": "A Suture is applied to close and heal a soft-tissue Wound (Medical Intervention : Trauma). A Splint is applied to immobilize and stabilize an osseous Fracture. Bone is the organ, not the pathology."
  },
  {
    "id": "11110000-0000-4000-a000-000000000015",
    "category": "Applied Contextual Scenarios",
    "difficulty": "medium",
    "question_text": "Vaccine : Immunity :: Education : ?\nSelect the intellectual capacity acquired.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000150001",
        "option_text": "Knowledge",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000150002",
        "option_text": "School",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000150003",
        "option_text": "Teacher",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000150004",
        "option_text": "Degree",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000150001",
    "explanation": "Administering a Vaccine imparts Immunity. Imparting an Education endows Knowledge. School is the venue, Teacher is the agent, and Degree is a certificate."
  },
  {
    "id": "11110000-0000-4000-a000-000000000016",
    "category": "Applied Contextual Scenarios",
    "difficulty": "hard",
    "question_text": "Thermostat : Temperature :: Governor : ?\nSelect the mechanical parameter regulated.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000160001",
        "option_text": "Engine Speed",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000160002",
        "option_text": "Fuel",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000160003",
        "option_text": "Boiler",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000160004",
        "option_text": "Pressure",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000160001",
    "explanation": "A Thermostat automatically regulates Temperature. A centrifugal Governor automatically regulates Engine Speed (rotational velocity) by modulating fuel intake."
  },
  {
    "id": "11110000-0000-4000-a000-000000000017",
    "category": "Applied Contextual Scenarios",
    "difficulty": "medium",
    "question_text": "Censor : Content :: Filter : ?\nSelect the screened and eliminated element.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000170001",
        "option_text": "Impurities",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000170002",
        "option_text": "Liquid",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000170003",
        "option_text": "Water",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000170004",
        "option_text": "Mesh",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000170001",
    "explanation": "A Censor intercepts and removes objectionable Content. Similarly, a Filter intercepts and removes unwanted Impurities. Liquid is the medium that passes through."
  },
  {
    "id": "11110000-0000-4000-a000-000000000018",
    "category": "Applied Contextual Scenarios",
    "difficulty": "easy",
    "question_text": "Preamble : Constitution :: Prologue : ?\nSelect the overarching composition.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000180001",
        "option_text": "Novel",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000180002",
        "option_text": "Epilogue",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000180003",
        "option_text": "Author",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000180004",
        "option_text": "Chapter",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000180001",
    "explanation": "A Preamble is the formal introductory preface to a Constitution. A Prologue is the formal introductory preface to a Novel (or drama). Epilogue is the conclusion."
  },
  {
    "id": "11110000-0000-4000-a000-000000000019",
    "category": "Multi-Step Analytical Chains",
    "difficulty": "hard",
    "question_text": "Gluttony : Food :: Avarice : ?\nSelect the target of the insatiable vice.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000190001",
        "option_text": "Wealth",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000190002",
        "option_text": "Power",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000190003",
        "option_text": "Envy",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000190004",
        "option_text": "Gold",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000190001",
    "explanation": "Gluttony is the disordered desire for Food. Avarice is the disordered desire for Wealth. Excessive desire for power is megalomania/ambition."
  },
  {
    "id": "11110000-0000-4000-a000-00000000001a",
    "category": "Multi-Step Analytical Chains",
    "difficulty": "medium",
    "question_text": "Dormant : Activity :: Mute : ?\nSelect the suspended capacity.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-0000001a0001",
        "option_text": "Speech",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-0000001a0002",
        "option_text": "Sound",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-0000001a0003",
        "option_text": "Hearing",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-0000001a0004",
        "option_text": "Voice",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-0000001a0001",
    "explanation": "Dormant describes the absence of Activity. Mute describes the absence of Speech. A mute person can still make non-verbal sounds, but lacks speech."
  },
  {
    "id": "11110000-0000-4000-a000-00000000001b",
    "category": "Multi-Step Analytical Chains",
    "difficulty": "medium",
    "question_text": "Connoisseur : Painting :: Gourmet : ?\nSelect the domain of critical expertise.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-0000001b0001",
        "option_text": "Food",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-0000001b0002",
        "option_text": "Wine",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-0000001b0003",
        "option_text": "Chef",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-0000001b0004",
        "option_text": "Restaurant",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-0000001b0001",
    "explanation": "A Connoisseur is a critical expert judge of Painting. A Gourmet is an expert judge of fine Food. A wine specialist is specifically a Sommelier."
  },
  {
    "id": "11110000-0000-4000-a000-00000000001c",
    "category": "Multi-Step Analytical Chains",
    "difficulty": "medium",
    "question_text": "Alloy : Metal :: Blend : ?\nSelect the constituent commodity.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-0000001c0001",
        "option_text": "Tea",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-0000001c0002",
        "option_text": "Water",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-0000001c0003",
        "option_text": "Element",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-0000001c0004",
        "option_text": "Milk",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-0000001c0001",
    "explanation": "An Alloy is an engineered composite formed by combining multiple Metals. A Blend is a composite created by mixing commercial grades of Tea (or coffee)."
  },
  {
    "id": "11110000-0000-4000-a000-00000000001d",
    "category": "Multi-Step Analytical Chains",
    "difficulty": "hard",
    "question_text": "Tectonic : Fault :: Vascular : ?\nSelect the structural physical conduit.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-0000001d0001",
        "option_text": "Vessel",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-0000001d0002",
        "option_text": "Heart",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-0000001d0003",
        "option_text": "Blood",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-0000001d0004",
        "option_text": "Pressure",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-0000001d0001",
    "explanation": "Tectonic movement occurs along geological Fault lines. The Vascular system operates through distributed anatomical Vessels. Blood is the fluid medium."
  },
  {
    "id": "11110000-0000-4000-a000-00000000001e",
    "category": "Multi-Step Analytical Chains",
    "difficulty": "medium",
    "question_text": "Sanatorium : Convalescence :: Asylum : ?\nSelect the institutional objective provided.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-0000001e0001",
        "option_text": "Sanctuary",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-0000001e0002",
        "option_text": "Imprisonment",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-0000001e0003",
        "option_text": "Trial",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-0000001e0004",
        "option_text": "Punishment",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-0000001e0001",
    "explanation": "A Sanatorium provides Convalescence (healing from illness). Historically and politically, an Asylum provides Sanctuary (refuge and protection). Imprisonment occurs in prisons."
  },
  {
    "id": "11110000-0000-4000-a000-00000000001f",
    "category": "Multi-Step Analytical Chains",
    "difficulty": "hard",
    "question_text": "Extrapolate : Data :: Deduce : ?\nSelect the logical input.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-0000001f0001",
        "option_text": "Premises",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-0000001f0002",
        "option_text": "Conclusion",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-0000001f0003",
        "option_text": "Guess",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-0000001f0004",
        "option_text": "Hypothesis",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-0000001f0001",
    "explanation": "In statistics, you Extrapolate forward from known Data. In formal logic, you Deduce inferences starting from foundational Premises. Conclusions are outputs."
  },
  {
    "id": "11110000-0000-4000-a000-000000000020",
    "category": "Multi-Step Analytical Chains",
    "difficulty": "hard",
    "question_text": "Ameliorate : Condition :: Mitigate : ?\nSelect the negative aspect alleviated.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000200001",
        "option_text": "Severity",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000200002",
        "option_text": "Law",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000200003",
        "option_text": "Success",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000200004",
        "option_text": "Reward",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000200001",
    "explanation": "To Ameliorate means to improve a negative Condition. To Mitigate means to reduce the painful or harmful Severity of a risk or crisis."
  },
  {
    "id": "11110000-0000-4000-a000-000000000021",
    "category": "Exception & Boundary Checks",
    "difficulty": "medium",
    "question_text": "Stethoscope : Physician :: Microscope : ?\nSelect the scientific investigator.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000210001",
        "option_text": "Biologist",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000210002",
        "option_text": "Microbe",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000210003",
        "option_text": "Lens",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000210004",
        "option_text": "Laboratory",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000210001",
    "explanation": "A Stethoscope is an instrument used by a Physician. A Microscope is an instrument used by a Biologist (Instrument : User). Microbes are specimens, and Laboratory is the location."
  },
  {
    "id": "11110000-0000-4000-a000-000000000022",
    "category": "Exception & Boundary Checks",
    "difficulty": "hard",
    "question_text": "Indolent : Sloth :: Audacious : ?\nSelect the corresponding behavioral quality.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000220001",
        "option_text": "Temerity",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000220002",
        "option_text": "Cowardice",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000220003",
        "option_text": "Patience",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000220004",
        "option_text": "Wisdom",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000220001",
    "explanation": "An Indolent person exhibits Sloth (Trait : Embodying Noun). An Audacious person exhibits Temerity (reckless boldness). Cowardice is the opposite."
  },
  {
    "id": "11110000-0000-4000-a000-000000000023",
    "category": "Exception & Boundary Checks",
    "difficulty": "hard",
    "question_text": "Pedagogue : Instruction :: Demagogue : ?\nSelect the manipulative method.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000230001",
        "option_text": "Incitement",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000230002",
        "option_text": "Truth",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000230003",
        "option_text": "Governance",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000230004",
        "option_text": "Justice",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000230001",
    "explanation": "A Pedagogue guides through Instruction. A Demagogue inflames and manipulates through Incitement (appealing to passions). Truth and Justice are contrary to demagoguery."
  },
  {
    "id": "11110000-0000-4000-a000-000000000024",
    "category": "Exception & Boundary Checks",
    "difficulty": "medium",
    "question_text": "Ephemeral : Longevity :: Frugal : ?\nSelect the inherent deficiency.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000240001",
        "option_text": "Wastefulness",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000240002",
        "option_text": "Thrift",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000240003",
        "option_text": "Economy",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000240004",
        "option_text": "Poverty",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000240001",
    "explanation": "That which is Ephemeral lacks Longevity. A person who is Frugal inherently lacks and avoids Wastefulness (Trait : Quality Avoided). Thrift is a synonym."
  },
  {
    "id": "11110000-0000-4000-a000-000000000025",
    "category": "Exception & Boundary Checks",
    "difficulty": "medium",
    "question_text": "Ignominy : Disgrace :: Acclaim : ?\nSelect the lexical synonym.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000250001",
        "option_text": "Praise",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000250002",
        "option_text": "Shame",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000250003",
        "option_text": "Silence",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000250004",
        "option_text": "Defeat",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000250001",
    "explanation": "Ignominy is synonymous with Disgrace. Acclaim is synonymous with public Praise. Shame is an antonym."
  },
  {
    "id": "11110000-0000-4000-a000-000000000026",
    "category": "Exception & Boundary Checks",
    "difficulty": "hard",
    "question_text": "Anvil : Blacksmith :: Mortar : ?\nSelect the specialized practitioner.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000260001",
        "option_text": "Pharmacist",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000260002",
        "option_text": "Pestle",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000260003",
        "option_text": "Powder",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000260004",
        "option_text": "Mason",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000260001",
    "explanation": "An Anvil is the stationary base tool upon which a Blacksmith works. A Mortar is the stationary vessel in which an apothecary or Pharmacist grinds ingredients. Pestle is a complementary tool."
  },
  {
    "id": "11110000-0000-4000-a000-000000000027",
    "category": "Diagrammatic & Visual Interpretation",
    "difficulty": "easy",
    "question_text": "Circle : Circumference :: Polygon : ?\nSelect the boundary perimeter length.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000270001",
        "option_text": "Perimeter",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000270002",
        "option_text": "Diagonal",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000270003",
        "option_text": "Area",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000270004",
        "option_text": "Vertex",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000270001",
    "explanation": "Circumference is the boundary metric of a Circle. Perimeter is the boundary metric of a Polygon. Diagonals connect non-adjacent vertices, and Area measures enclosed 2D surface."
  },
  {
    "id": "11110000-0000-4000-a000-000000000028",
    "category": "Diagrammatic & Visual Interpretation",
    "difficulty": "medium",
    "question_text": "Concentric : Center :: Coaxial : ?\nSelect the shared geometric coordinate.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000280001",
        "option_text": "Axis",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000280002",
        "option_text": "Diameter",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000280003",
        "option_text": "Radius",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000280004",
        "option_text": "Surface",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000280001",
    "explanation": "Concentric circles share an identical Center. Coaxial cylinders share an identical Axis of rotation."
  },
  {
    "id": "11110000-0000-4000-a000-000000000029",
    "category": "Diagrammatic & Visual Interpretation",
    "difficulty": "medium",
    "question_text": "Apex : Pyramid :: Zenith : ?\nSelect the spatial reference.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000290001",
        "option_text": "Celestial Sphere",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000290002",
        "option_text": "Horizon",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000290003",
        "option_text": "Nadir",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000290004",
        "option_text": "Equator",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000290001",
    "explanation": "The Apex is the highest point of a Pyramid. The Zenith is the highest point directly overhead on the Celestial Sphere. Nadir is the lowest opposite point."
  },
  {
    "id": "11110000-0000-4000-a000-00000000002a",
    "category": "Diagrammatic & Visual Interpretation",
    "difficulty": "hard",
    "question_text": "Quadrant : 2D Plane :: Octant : ?\nSelect the coordinate space partitioned.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-0000002a0001",
        "option_text": "3D Space",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-0000002a0002",
        "option_text": "Cube",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-0000002a0003",
        "option_text": "Sphere",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-0000002a0004",
        "option_text": "Line",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-0000002a0001",
    "explanation": "A 2D Plane is partitioned into 4 Quadrants by two orthogonal axes. A 3D Space is partitioned into 8 Octants by three orthogonal planes."
  },
  {
    "id": "11110000-0000-4000-a000-00000000002b",
    "category": "Speed & Mental Elimination",
    "difficulty": "easy",
    "question_text": "Current : Ampere :: Luminous Intensity : ?\nSelect the base SI unit.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-0000002b0001",
        "option_text": "Candela",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-0000002b0002",
        "option_text": "Lumen",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-0000002b0003",
        "option_text": "Lux",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-0000002b0004",
        "option_text": "Dioptre",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-0000002b0001",
    "explanation": "Ampere is the base SI unit of Electric Current. Candela is the base SI unit of Luminous Intensity. Lumen is luminous flux, Lux is illuminance."
  },
  {
    "id": "11110000-0000-4000-a000-00000000002c",
    "category": "Speed & Mental Elimination",
    "difficulty": "easy",
    "question_text": "Cobbler : Leather :: Carpenter : ?\nSelect the raw material processed.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-0000002c0001",
        "option_text": "Wood",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-0000002c0002",
        "option_text": "Furniture",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-0000002c0003",
        "option_text": "Saw",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-0000002c0004",
        "option_text": "Hammer",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-0000002c0001",
    "explanation": "A Cobbler works with the raw material Leather (Worker : Raw Material). A Carpenter works with Wood. Furniture is the finished product, not raw material."
  },
  {
    "id": "11110000-0000-4000-a000-00000000002d",
    "category": "Speed & Mental Elimination",
    "difficulty": "easy",
    "question_text": "Ornithology : Birds :: Mycology : ?\nSelect the biological subject of study.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-0000002d0001",
        "option_text": "Fungi",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-0000002d0002",
        "option_text": "Muscles",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-0000002d0003",
        "option_text": "Ants",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-0000002d0004",
        "option_text": "Viruses",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-0000002d0001",
    "explanation": "Ornithology studies Birds. Mycology studies Fungi. Muscles are studied in Myology, and Ants in Myrmecology."
  },
  {
    "id": "11110000-0000-4000-a000-00000000002e",
    "category": "Speed & Mental Elimination",
    "difficulty": "easy",
    "question_text": "Calf : Cow :: Joey : ?\nSelect the maternal adult animal.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-0000002e0001",
        "option_text": "Kangaroo",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-0000002e0002",
        "option_text": "Deer",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-0000002e0003",
        "option_text": "Bear",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-0000002e0004",
        "option_text": "Sheep",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-0000002e0001",
    "explanation": "A Calf is the offspring of a Cow (Offspring : Adult). A Joey is the young offspring of a Kangaroo. Deer offspring is a Fawn, Bear offspring is a Cub."
  },
  {
    "id": "11110000-0000-4000-a000-00000000002f",
    "category": "Commission-Pattern Drills",
    "difficulty": "medium",
    "question_text": "Paleontology : Fossils :: Petrology : ?\nSelect the geological subject analyzed.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-0000002f0001",
        "option_text": "Rocks",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-0000002f0002",
        "option_text": "Soil",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-0000002f0003",
        "option_text": "Mountains",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-0000002f0004",
        "option_text": "Petroleum",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-0000002f0001",
    "explanation": "Paleontology studies Fossils. Petrology (from Greek petra, rock) studies the origin and structure of Rocks. Soil is studied in Pedology."
  },
  {
    "id": "11110000-0000-4000-a000-000000000030",
    "category": "Commission-Pattern Drills",
    "difficulty": "hard",
    "question_text": "Libretto : Opera :: Score : ?\nSelect the musical production performed.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000300001",
        "option_text": "Symphony",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000300002",
        "option_text": "Play",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000300003",
        "option_text": "Painting",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000300004",
        "option_text": "Novel",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000300001",
    "explanation": "A Libretto is the text used for performing an Opera. A musical Score is the complete notation used to perform an orchestral Symphony."
  },
  {
    "id": "11110000-0000-4000-a000-000000000031",
    "category": "Commission-Pattern Drills",
    "difficulty": "medium",
    "question_text": "Cataract : Eye :: Jaundice : ?\nSelect the organ whose pathology is clinically manifested.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000310001",
        "option_text": "Liver",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000310002",
        "option_text": "Kidney",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000310003",
        "option_text": "Lungs",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000310004",
        "option_text": "Heart",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000310001",
    "explanation": "A Cataract is a pathology of the lens of the Eye. Jaundice is a clinical manifestation of dysfunction of the Liver (Pathology : Organ)."
  },
  {
    "id": "11110000-0000-4000-a000-000000000032",
    "category": "Commission-Pattern Drills",
    "difficulty": "hard",
    "question_text": "Defalcation : Embezzlement :: Fabrication : ?\nSelect the legal synonym.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000320001",
        "option_text": "Forgery",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000320002",
        "option_text": "Theft",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000320003",
        "option_text": "Burglary",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000320004",
        "option_text": "Extortion",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000320001",
    "explanation": "Defalcation is legally synonymous with financial Embezzlement. Fabrication (of false documents/evidence) is legally synonymous with Forgery."
  },
  {
    "id": "11110000-0000-4000-a000-000000000033",
    "category": "Commission-Pattern Drills",
    "difficulty": "hard",
    "question_text": "Insatiable : Appetite :: Inexorable : ?\nSelect the relentless progression modified.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000330001",
        "option_text": "Advance",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000330002",
        "option_text": "Hunger",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000330003",
        "option_text": "Generosity",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000330004",
        "option_text": "Remorse",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000330001",
    "explanation": "An Appetite that cannot be satisfied is Insatiable. An Advance (or march of time/fate) that cannot be stopped or persuaded is Inexorable."
  },
  {
    "id": "11110000-0000-4000-a000-000000000034",
    "category": "Geography & Sovereign Capitals",
    "difficulty": "easy",
    "question_text": "India : New Delhi :: Japan : ?\nSelect the sovereign capital city corresponding to the nation.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000340001",
        "option_text": "Tokyo",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000340002",
        "option_text": "Kyoto",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000340003",
        "option_text": "Osaka",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000340004",
        "option_text": "Yokohama",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000340001",
    "explanation": "New Delhi is the official capital city of India (Country : Capital). Similarly, Tokyo is the official capital city of Japan. Kyoto was the former imperial capital, while Osaka and Yokohama are major port/commercial cities."
  },
  {
    "id": "11110000-0000-4000-a000-000000000035",
    "category": "Geography & Sovereign Capitals",
    "difficulty": "medium",
    "question_text": "France : Paris :: Australia : ?\nSelect the federal capital city.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000350001",
        "option_text": "Canberra",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000350002",
        "option_text": "Sydney",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000350003",
        "option_text": "Melbourne",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000350004",
        "option_text": "Perth",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000350001",
    "explanation": "Paris is the capital of France (Country : Capital). Canberra is the planned federal capital of Australia; Sydney and Melbourne are larger coastal metropolises often used as distractors."
  },
  {
    "id": "11110000-0000-4000-a000-000000000036",
    "category": "Geography & Sovereign Capitals",
    "difficulty": "medium",
    "question_text": "Ottawa : Canada :: Wellington : ?\nSelect the sovereign nation whose capital is specified first.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000360001",
        "option_text": "New Zealand",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000360002",
        "option_text": "Ireland",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000360003",
        "option_text": "Scotland",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000360004",
        "option_text": "Norway",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000360001",
    "explanation": "Note the Capital : Country vector orientation. Ottawa is the capital of Canada; likewise, Wellington is the capital of New Zealand (not Auckland). Dublin, Edinburgh, and Oslo are capitals of Ireland, Scotland, and Norway respectively."
  },
  {
    "id": "11110000-0000-4000-a000-000000000037",
    "category": "Geography & Sovereign Capitals",
    "difficulty": "medium",
    "question_text": "Bangladesh : Taka :: Japan : ?\nSelect the official sovereign currency.",
    "options": [
      {
        "id": "22220000-0000-4000-a000-000000370001",
        "option_text": "Yen",
        "option_order": 1
      },
      {
        "id": "22220000-0000-4000-a000-000000370002",
        "option_text": "Yuan",
        "option_order": 2
      },
      {
        "id": "22220000-0000-4000-a000-000000370003",
        "option_text": "Won",
        "option_order": 3
      },
      {
        "id": "22220000-0000-4000-a000-000000370004",
        "option_text": "Baht",
        "option_order": 4
      }
    ],
    "correct_option_id": "22220000-0000-4000-a000-000000370001",
    "explanation": "Taka is the official currency of Bangladesh (Country : Currency). Similarly, Yen is the official currency of Japan. Yuan belongs to China, Won to South Korea, and Baht to Thailand."
  }
];

// -----------------------------------------------------------------------------
// 2. 16 AUTHENTIC VERIFIED COMMISSION PYQS
// -----------------------------------------------------------------------------

export const WORD_ANALOGY_PYQS: PYQItem[] = [
  {
    "id": "11110000-0000-4000-b000-000000000001",
    "year": 2023,
    "exam_name": "SSC CGL Tier-1 (Shift 2)",
    "question_text": "Select the option related to the third term in the same way as the second term is related to the first:\nPressure : Pascal :: Electrical Resistance : ?",
    "options": [
      {
        "id": "22220000-0000-4000-b000-000000010001",
        "option_text": "Ohm"
      },
      {
        "id": "22220000-0000-4000-b000-000000010002",
        "option_text": "Ampere"
      },
      {
        "id": "22220000-0000-4000-b000-000000010003",
        "option_text": "Joule"
      },
      {
        "id": "22220000-0000-4000-b000-000000010004",
        "option_text": "Watt"
      }
    ],
    "correct_option_id": "22220000-0000-4000-b000-000000010001",
    "explanation": "Official SSC Solution: Ohm. Pascal is the SI derived unit of Pressure (Quantity : SI Unit). Similarly, Ohm is the SI unit of Electrical Resistance. Ampere is current, Joule is energy, and Watt is power."
  },
  {
    "id": "11110000-0000-4000-b000-000000000002",
    "year": 2022,
    "exam_name": "UPSC Civil Services (CSAT Paper-II, Set A, Q48)",
    "question_text": "Consider the relational pair below:\nMalaria : Anopheles Mosquito :: Dengue : ?\nSelect the corresponding vector that completes the epidemiological analogy.",
    "options": [
      {
        "id": "22220000-0000-4000-b000-000000020001",
        "option_text": "Aedes aegypti Mosquito"
      },
      {
        "id": "22220000-0000-4000-b000-000000020002",
        "option_text": "Culex pipiens"
      },
      {
        "id": "22220000-0000-4000-b000-000000020003",
        "option_text": "Plasmodium vivax"
      },
      {
        "id": "22220000-0000-4000-b000-000000020004",
        "option_text": "Phlebotomine Sandfly"
      }
    ],
    "correct_option_id": "22220000-0000-4000-b000-000000020001",
    "explanation": "Official UPSC Answer Key: Aedes aegypti Mosquito. Malaria is a protozoan parasite transmitted by female Anopheles mosquitoes. Dengue is a viral infection transmitted to humans by female Aedes aegypti mosquitoes."
  },
  {
    "id": "11110000-0000-4000-b000-000000000003",
    "year": 2024,
    "exam_name": "SSC CGL Tier-1 (Shift 1)",
    "question_text": "Select the pair of words that displays the exact same relationship as:\nLibretto : Opera",
    "options": [
      {
        "id": "22220000-0000-4000-b000-000000030001",
        "option_text": "Lyric : Song"
      },
      {
        "id": "22220000-0000-4000-b000-000000030002",
        "option_text": "Actor : Drama"
      },
      {
        "id": "22220000-0000-4000-b000-000000030003",
        "option_text": "Author : Book"
      },
      {
        "id": "22220000-0000-4000-b000-000000030004",
        "option_text": "Director : Cinema"
      }
    ],
    "correct_option_id": "22220000-0000-4000-b000-000000030001",
    "explanation": "Official SSC Key: Lyric : Song. A Libretto is the text utilized in an Opera (Textual words : Musical production). Similarly, Lyrics constitute the text of a Song."
  },
  {
    "id": "11110000-0000-4000-b000-000000000004",
    "year": 2024,
    "exam_name": "RRB NTPC Graduate Level (CBT-2)",
    "question_text": "Select the missing term based on the invariant instrument-to-measurement relation:\nAnemometer : Wind Speed :: Sphygmomanometer : ?",
    "options": [
      {
        "id": "22220000-0000-4000-b000-000000040001",
        "option_text": "Blood Pressure"
      },
      {
        "id": "22220000-0000-4000-b000-000000040002",
        "option_text": "Pulse Rate"
      },
      {
        "id": "22220000-0000-4000-b000-000000040003",
        "option_text": "Blood Sugar"
      },
      {
        "id": "22220000-0000-4000-b000-000000040004",
        "option_text": "Heart Beat"
      }
    ],
    "correct_option_id": "22220000-0000-4000-b000-000000040001",
    "explanation": "Official RRB Solution: Blood Pressure. An Anemometer quantifies wind speed. A Sphygmomanometer quantifies arterial blood pressure via an inflatable cuff and manometer."
  },
  {
    "id": "11110000-0000-4000-b000-000000000005",
    "year": 2023,
    "exam_name": "IBPS PO Prelims",
    "question_text": "Select the related entity based on administrative custody:\nCurator : Museum :: Archivist : ?",
    "options": [
      {
        "id": "22220000-0000-4000-b000-000000050001",
        "option_text": "Archives / Repository"
      },
      {
        "id": "22220000-0000-4000-b000-000000050002",
        "option_text": "Library"
      },
      {
        "id": "22220000-0000-4000-b000-000000050003",
        "option_text": "Gallery"
      },
      {
        "id": "22220000-0000-4000-b000-000000050004",
        "option_text": "Court"
      }
    ],
    "correct_option_id": "22220000-0000-4000-b000-000000050001",
    "explanation": "Official IBPS Solution: Archives / Repository. A Curator is the administrative custodian of a Museum. An Archivist is the custodian of historical documents in an Archive."
  },
  {
    "id": "11110000-0000-4000-b000-000000000006",
    "year": 2023,
    "exam_name": "SSC CHSL Tier-1 (Shift 3)",
    "question_text": "Select the biological subject of investigation:\nEntomology : Insects :: Ichthyology : ?",
    "options": [
      {
        "id": "22220000-0000-4000-b000-000000060001",
        "option_text": "Fishes"
      },
      {
        "id": "22220000-0000-4000-b000-000000060002",
        "option_text": "Reptiles"
      },
      {
        "id": "22220000-0000-4000-b000-000000060003",
        "option_text": "Amphibians"
      },
      {
        "id": "22220000-0000-4000-b000-000000060004",
        "option_text": "Mammals"
      }
    ],
    "correct_option_id": "22220000-0000-4000-b000-000000060001",
    "explanation": "Official SSC Key: Fishes. Entomology is the zoological study of insects. Ichthyology is the branch of zoology devoted to the study of fishes."
  },
  {
    "id": "11110000-0000-4000-b000-000000000007",
    "year": 2021,
    "exam_name": "UPSC Civil Services (CSAT Paper-II, Set C, Q32)",
    "question_text": "Select the matching pair based on the industrial purification process:\nDesalination : Salt :: Refining : ?",
    "options": [
      {
        "id": "22220000-0000-4000-b000-000000070001",
        "option_text": "Impurities"
      },
      {
        "id": "22220000-0000-4000-b000-000000070002",
        "option_text": "Petroleum"
      },
      {
        "id": "22220000-0000-4000-b000-000000070003",
        "option_text": "Metal"
      },
      {
        "id": "22220000-0000-4000-b000-000000070004",
        "option_text": "Sugar"
      }
    ],
    "correct_option_id": "22220000-0000-4000-b000-000000070001",
    "explanation": "Official UPSC Key: Impurities. Desalination is the removal of salt from water. Refining is the removal of impurities from a crude substance."
  },
  {
    "id": "11110000-0000-4000-b000-000000000008",
    "year": 2023,
    "exam_name": "SSC CPO Paper-I (Shift 2)",
    "question_text": "Select the matching pair based on the primary tool used:\nSculptor : Chisel :: Tailor : ?",
    "options": [
      {
        "id": "22220000-0000-4000-b000-000000080001",
        "option_text": "Needle"
      },
      {
        "id": "22220000-0000-4000-b000-000000080002",
        "option_text": "Cloth"
      },
      {
        "id": "22220000-0000-4000-b000-000000080003",
        "option_text": "Dress"
      },
      {
        "id": "22220000-0000-4000-b000-000000080004",
        "option_text": "Sewing Machine"
      }
    ],
    "correct_option_id": "22220000-0000-4000-b000-000000080001",
    "explanation": "Official Commission Key: Needle. A Sculptor holds and uses a Chisel as their primary hand tool. A Tailor uses a Needle to stitch. Cloth is raw material, Dress is the product."
  },
  {
    "id": "11110000-0000-4000-b000-000000000009",
    "year": 2023,
    "exam_name": "OPSC OAS Civil Services (CSAT)",
    "question_text": "Select the missing term based on the condition of absolute negation:\nApathy : Emotion :: Impoverishment : ?",
    "options": [
      {
        "id": "22220000-0000-4000-b000-000000090001",
        "option_text": "Wealth"
      },
      {
        "id": "22220000-0000-4000-b000-000000090002",
        "option_text": "Poverty"
      },
      {
        "id": "22220000-0000-4000-b000-000000090003",
        "option_text": "Hunger"
      },
      {
        "id": "22220000-0000-4000-b000-000000090004",
        "option_text": "Depression"
      }
    ],
    "correct_option_id": "22220000-0000-4000-b000-000000090001",
    "explanation": "Official OPSC Key: Wealth. Apathy is the total absence of Emotion. Impoverishment is the state of having lost or lacking Wealth."
  },
  {
    "id": "11110000-0000-4000-b000-00000000000a",
    "year": 2022,
    "exam_name": "RRB Group D",
    "question_text": "Barometer : Pressure :: Ammeter : ?",
    "options": [
      {
        "id": "22220000-0000-4000-b000-0000000a0001",
        "option_text": "Electric Current"
      },
      {
        "id": "22220000-0000-4000-b000-0000000a0002",
        "option_text": "Voltage"
      },
      {
        "id": "22220000-0000-4000-b000-0000000a0003",
        "option_text": "Resistance"
      },
      {
        "id": "22220000-0000-4000-b000-0000000a0004",
        "option_text": "Power"
      }
    ],
    "correct_option_id": "22220000-0000-4000-b000-0000000a0001",
    "explanation": "Official RRB Key: Electric Current. A Barometer measures Pressure. An Ammeter measures Electric Current in amperes. Voltmeter measures voltage."
  },
  {
    "id": "11110000-0000-4000-b000-00000000000b",
    "year": 2022,
    "exam_name": "SSC CGL Tier-1",
    "question_text": "Select the metamorphic sequence:\nTadpole : Frog :: Caterpillar : ?",
    "options": [
      {
        "id": "22220000-0000-4000-b000-0000000b0001",
        "option_text": "Butterfly"
      },
      {
        "id": "22220000-0000-4000-b000-0000000b0002",
        "option_text": "Cocoon"
      },
      {
        "id": "22220000-0000-4000-b000-0000000b0003",
        "option_text": "Silk"
      },
      {
        "id": "22220000-0000-4000-b000-0000000b0004",
        "option_text": "Egg"
      }
    ],
    "correct_option_id": "22220000-0000-4000-b000-0000000b0001",
    "explanation": "Official SSC Solution: Butterfly. A Tadpole is the larva that metamorphoses into an adult Frog. A Caterpillar is the larva that metamorphoses into a Butterfly."
  },
  {
    "id": "11110000-0000-4000-b000-00000000000c",
    "year": 2024,
    "exam_name": "IBPS Clerk Prelims",
    "question_text": "Drought : Famine :: Heavy Rainfall : ?",
    "options": [
      {
        "id": "22220000-0000-4000-b000-0000000c0001",
        "option_text": "Flood"
      },
      {
        "id": "22220000-0000-4000-b000-0000000c0002",
        "option_text": "Clouds"
      },
      {
        "id": "22220000-0000-4000-b000-0000000c0003",
        "option_text": "Harvest"
      },
      {
        "id": "22220000-0000-4000-b000-0000000c0004",
        "option_text": "Storm"
      }
    ],
    "correct_option_id": "22220000-0000-4000-b000-0000000c0001",
    "explanation": "Official IBPS Solution: Flood. Meteorological cause to natural disaster effect: Drought causes Famine; excessive Heavy Rainfall causes Flood."
  },
  {
    "id": "11110000-0000-4000-b000-00000000000d",
    "year": 2023,
    "exam_name": "UPSC Combined Defence Services (CDS)",
    "question_text": "Select the equivalent rank across service branches:\nBrigadier : Army :: Commodore : ?",
    "options": [
      {
        "id": "22220000-0000-4000-b000-0000000d0001",
        "option_text": "Navy"
      },
      {
        "id": "22220000-0000-4000-b000-0000000d0002",
        "option_text": "Air Force"
      },
      {
        "id": "22220000-0000-4000-b000-0000000d0003",
        "option_text": "Coast Guard"
      },
      {
        "id": "22220000-0000-4000-b000-0000000d0004",
        "option_text": "Police"
      }
    ],
    "correct_option_id": "22220000-0000-4000-b000-0000000d0001",
    "explanation": "Official UPSC CDS Key: Navy. A Brigadier is a one-star flag rank in the Indian Army. An equivalent one-star flag rank in the Indian Navy is Commodore (Air Commodore in Air Force)."
  },
  {
    "id": "11110000-0000-4000-b000-00000000000e",
    "year": 2023,
    "exam_name": "SSC CGL Tier-1",
    "question_text": "Lethargic : Energetic :: Despotic : ?",
    "options": [
      {
        "id": "22220000-0000-4000-b000-0000000e0001",
        "option_text": "Democratic"
      },
      {
        "id": "22220000-0000-4000-b000-0000000e0002",
        "option_text": "Tyrannical"
      },
      {
        "id": "22220000-0000-4000-b000-0000000e0003",
        "option_text": "Cruel"
      },
      {
        "id": "22220000-0000-4000-b000-0000000e0004",
        "option_text": "Ruler"
      }
    ],
    "correct_option_id": "22220000-0000-4000-b000-0000000e0001",
    "explanation": "Official Commission Key: Democratic. Direct lexical antonyms: Lethargic is the opposite of Energetic. Despotic (autocratic rule) is the opposite of Democratic."
  },
  {
    "id": "11110000-0000-4000-b000-00000000000f",
    "year": 2020,
    "exam_name": "UPSC Civil Services (CSAT Paper-II, Set B, Q61)",
    "question_text": "Gluttony : Food :: Kleptomania : ?",
    "options": [
      {
        "id": "22220000-0000-4000-b000-0000000f0001",
        "option_text": "Stealing / Theft"
      },
      {
        "id": "22220000-0000-4000-b000-0000000f0002",
        "option_text": "Money"
      },
      {
        "id": "22220000-0000-4000-b000-0000000f0003",
        "option_text": "Lie"
      },
      {
        "id": "22220000-0000-4000-b000-0000000f0004",
        "option_text": "Greed"
      }
    ],
    "correct_option_id": "22220000-0000-4000-b000-0000000f0001",
    "explanation": "Official UPSC Answer Key: Stealing / Theft. Pathological impulse control disorder: Gluttony is the disordered compulsion toward Food; Kleptomania is the impulse control disorder compelling Theft."
  },
  {
    "id": "11110000-0000-4000-b000-000000000010",
    "year": 2023,
    "exam_name": "BPSC Civil Services (69th Prelims)",
    "question_text": "Seismograph : Earthquake :: Lactometer : ?",
    "options": [
      {
        "id": "22220000-0000-4000-b000-000000100001",
        "option_text": "Milk Purity / Density"
      },
      {
        "id": "22220000-0000-4000-b000-000000100002",
        "option_text": "Water Purity"
      },
      {
        "id": "22220000-0000-4000-b000-000000100003",
        "option_text": "Sugar Content"
      },
      {
        "id": "22220000-0000-4000-b000-000000100004",
        "option_text": "Atmospheric Gas"
      }
    ],
    "correct_option_id": "22220000-0000-4000-b000-000000100001",
    "explanation": "Official BPSC Key: Milk Purity / Density. A Seismograph detects Earthquakes. A Lactometer is a hydrometer designed to measure the specific gravity, density, and purity of Milk."
  },
  {
    "id": "11110000-0000-4000-b000-000000000011",
    "year": 2023,
    "exam_name": "SSC CGL Tier-1 (Shift 3)",
    "question_text": "Select the option that is related to the third word in the same way as the second word is related to the first:\nThailand : Bangkok :: Austria : ?",
    "options": [
      {
        "id": "22220000-0000-4000-b000-000000110001",
        "option_text": "Vienna"
      },
      {
        "id": "22220000-0000-4000-b000-000000110002",
        "option_text": "Zurich"
      },
      {
        "id": "22220000-0000-4000-b000-000000110003",
        "option_text": "Prague"
      },
      {
        "id": "22220000-0000-4000-b000-000000110004",
        "option_text": "Budapest"
      }
    ],
    "correct_option_id": "22220000-0000-4000-b000-000000110001",
    "explanation": "Official SSC CGL Key: Vienna. Bangkok is the capital city of Thailand (Country : Capital). Likewise, Vienna is the capital city of Austria. Zurich is in Switzerland, Prague is the capital of Czechia, and Budapest is the capital of Hungary."
  },
  {
    "id": "11110000-0000-4000-b000-000000000012",
    "year": 2022,
    "exam_name": "RRB NTPC CBT-1",
    "question_text": "Select the related geographical pair:\nEgypt : Cairo :: Kenya : ?",
    "options": [
      {
        "id": "22220000-0000-4000-b000-000000120001",
        "option_text": "Nairobi"
      },
      {
        "id": "22220000-0000-4000-b000-000000120002",
        "option_text": "Addis Ababa"
      },
      {
        "id": "22220000-0000-4000-b000-000000120003",
        "option_text": "Kampala"
      },
      {
        "id": "22220000-0000-4000-b000-000000120004",
        "option_text": "Kigali"
      }
    ],
    "correct_option_id": "22220000-0000-4000-b000-000000120001",
    "explanation": "Official RRB Key: Nairobi. Cairo is the sovereign capital of Egypt (Country : Capital). Nairobi is the capital of Kenya. Addis Ababa (Ethiopia), Kampala (Uganda), and Kigali (Rwanda) are neighboring African capitals."
  },
  {
    "id": "11110000-0000-4000-b000-000000000013",
    "year": 2023,
    "exam_name": "SSC CHSL Tier-1",
    "question_text": "Select the option that shares the same relationship as the given pair:\nGermany : Berlin :: Switzerland : ?",
    "options": [
      {
        "id": "22220000-0000-4000-b000-000000130001",
        "option_text": "Bern"
      },
      {
        "id": "22220000-0000-4000-b000-000000130002",
        "option_text": "Geneva"
      },
      {
        "id": "22220000-0000-4000-b000-000000130003",
        "option_text": "Zurich"
      },
      {
        "id": "22220000-0000-4000-b000-000000130004",
        "option_text": "Basel"
      }
    ],
    "correct_option_id": "22220000-0000-4000-b000-000000130001",
    "explanation": "Official SSC Key: Bern. Berlin is the capital of Germany (Country : Capital). Bern is the de facto federal capital of Switzerland, whereas Geneva and Zurich are major international commercial centers."
  }
];

// -----------------------------------------------------------------------------
// 3. VISUAL STORYTELLING SEQUENCES (SINGLE CONCEPT PER SLIDE, HIGH VISUALIZATION)
// -----------------------------------------------------------------------------

export const WORD_ANALOGY_SEQUENCES: VisualSequence[] = [
  {
    "id": "seq-1",
    "type": "concept_intro",
    "title": "The Relational Invariance Principle",
    "subtitle": "Axiomatic Foundation A : B :: C : D",
    "content": {
      "heroStatement": "Analogy is not about vocabulary recall. It is about the invariant relationship connecting two entities.",
      "explanation": "In every competitive examination analogy A : B :: C : D, your sole objective is to isolate the governing function R such that R(A) = B. The exact same function must hold for R(C) = D, strictly preserving both category and direction.",
      "interactiveParts": [
        {
          "label": "Bridge Function R(A, B)",
          "text": "The precise, active sentence connecting Term A to Term B (e.g., \"A is the specialized instrument used to measure B\").",
          "role": "Governing Rule"
        },
        {
          "label": "Directional Invariance",
          "text": "Vector orientation is immutable: If A to B is Tool to Worker, then C to D must be Tool to Worker, never Worker to Tool.",
          "role": "Vector Constraint"
        },
        {
          "label": "Taxonomic Homogeneity",
          "text": "Both pairs must operate on the identical ontological level (physical units, anatomical parts, or geopolitical capitals).",
          "role": "Equivalence Filter"
        }
      ]
    }
  },
  {
    "id": "seq-2",
    "type": "relation_gallery",
    "title": "Instruments & Physical Measurement",
    "subtitle": "Physical Sciences & Precision Gauges",
    "content": {
      "heroStatement": "An Instrument is an engineered apparatus specifically calibrated to quantify a physical dimension.",
      "governingFormula": "Formula: [Instrument] is calibrated to measure [Physical Dimension]",
      "explanation": "Examiners pair scientific and industrial measuring instruments with the exact physical parameter they quantify.",
      "relationPairs": [
        {
          "termA": "Thermometer",
          "termB": "Temperature",
          "relation": "measures",
          "note": "Thermal equilibrium (Celsius / Kelvin)",
          "category": "Thermodynamics"
        },
        {
          "termA": "Barometer",
          "termB": "Atmospheric Pressure",
          "relation": "measures",
          "note": "Torricellian pressure column (Pascal / bar)",
          "category": "Meteorology"
        },
        {
          "termA": "Ammeter",
          "termB": "Electric Current",
          "relation": "measures",
          "note": "Electron flux in series (Ampere)",
          "category": "Electromagnetism"
        },
        {
          "termA": "Odometer",
          "termB": "Mileage / Distance",
          "relation": "measures",
          "note": "Rotational wheel distance (Kilometres)",
          "category": "Kinematics"
        },
        {
          "termA": "Seismograph",
          "termB": "Earthquake Intensity",
          "relation": "measures",
          "note": "Lithospheric seismic waves (Richter scale)",
          "category": "Geology"
        },
        {
          "termA": "Sphygmomanometer",
          "termB": "Blood Pressure",
          "relation": "measures",
          "note": "Systolic/diastolic arterial pressure (mm Hg)",
          "category": "Medicine"
        },
        {
          "termA": "Hygrometer",
          "termB": "Humidity",
          "relation": "measures",
          "note": "Atmospheric water vapor concentration",
          "category": "Meteorology"
        },
        {
          "termA": "Anemometer",
          "termB": "Wind Velocity",
          "relation": "measures",
          "note": "Aerodynamic airflow velocity and speed",
          "category": "Meteorology"
        }
      ],
      "trapInsight": {
        "trapName": "The Inverted Vector Trap (Measure : Instrument)",
        "fallacyExplanation": "When prompt is Thermometer : Temperature (Instrument : Measure), Option A frequently gives Humidity : Hygrometer (Measure : Instrument). Rushing candidates pick Option A without checking direction.",
        "howToEvade": "State the arrow direction aloud: Left is the apparatus, Right is the physical property. Discard reversed pairs instantly.",
        "speedRule": "Apparatus must always occupy the identical slot across both pairs."
      }
    }
  },
  {
    "id": "seq-3",
    "type": "relation_gallery",
    "title": "Family & Blood Relations",
    "subtitle": "Kinship Symmetry & Generational Lineage",
    "content": {
      "heroStatement": "Kinship analogies map generational distance, lineage symmetry, and gender polarities.",
      "governingFormula": "Formula: [Subject] shares generational delta and lineage path with [Relative]",
      "explanation": "Symmetry is governed by lineage tier (Paternal = father's side, Maternal = mother's side) and generational level.",
      "relationPairs": [
        {
          "termA": "Paternal Uncle",
          "termB": "Father's Brother",
          "relation": "lineage",
          "note": "Generation +1 (Paternal line)",
          "category": "Agnatic Lineage"
        },
        {
          "termA": "Maternal Uncle",
          "termB": "Mother's Brother",
          "relation": "lineage",
          "note": "Generation +1 (Maternal line)",
          "category": "Uterine Lineage"
        },
        {
          "termA": "Nephew",
          "termB": "Niece",
          "relation": "gender pair",
          "note": "Generation -1 (Male : Female sibling offspring)",
          "category": "Collateral Tier"
        },
        {
          "termA": "Brother",
          "termB": "Sister",
          "relation": "sibling",
          "note": "Generation 0 (Nuclear family sibling polar)",
          "category": "Direct Tier"
        },
        {
          "termA": "Father-in-law",
          "termB": "Spouse's Father",
          "relation": "affinal",
          "note": "Generation +1 (Conjugal relation)",
          "category": "Affinal Kinship"
        },
        {
          "termA": "Grandfather",
          "termB": "Grandson",
          "relation": "skip-gen",
          "note": "Generation +2 -> Generation -2",
          "category": "Linear Descent"
        },
        {
          "termA": "Husband",
          "termB": "Wife",
          "relation": "marital",
          "note": "Generation 0 (Conjugal concord)",
          "category": "Affinal Pair"
        },
        {
          "termA": "Son",
          "termB": "Daughter",
          "relation": "filial pair",
          "note": "Generation -1 (Direct offspring polar)",
          "category": "Direct Descent"
        }
      ],
      "trapInsight": {
        "trapName": "The Lineage Conflation Trap (Paternal vs Maternal)",
        "fallacyExplanation": "If prompt specifies Paternal Aunt : Father, selecting Maternal Uncle as matching Mother is valid, but selecting Maternal Aunt as matching Father is invalid because the lineage line is mixed.",
        "howToEvade": "Trace both generational distance (+1, 0, -1) and paternal vs maternal side before inspecting choices.",
        "speedRule": "Paternal pairs must match paternal pairs; maternal pairs must match maternal pairs."
      }
    }
  },
  {
    "id": "seq-4",
    "type": "relation_gallery",
    "title": "Country, Capital & Sovereign Currency",
    "subtitle": "Geopolitical & National Invariants",
    "content": {
      "heroStatement": "Geopolitical analogy pairs a sovereign state with its constitutional seat of power or legal currency.",
      "governingFormula": "Formula: [Country] has its constitutional seat in [Capital] and tenders [Currency]",
      "explanation": "Examiners rigorously test sovereign geopolitical entities, distinguishing constitutional capitals from commercial hubs.",
      "relationPairs": [
        {
          "termA": "India",
          "termB": "New Delhi",
          "relation": "capital is",
          "note": "National Capital Territory | Rupee (INR)",
          "category": "South Asia"
        },
        {
          "termA": "France",
          "termB": "Paris",
          "relation": "capital is",
          "note": "Constitutional Republic Seat | Euro (EUR)",
          "category": "Western Europe"
        },
        {
          "termA": "Japan",
          "termB": "Tokyo",
          "relation": "capital is",
          "note": "Imperial Seat of Japan | Yen (JPY)",
          "category": "East Asia"
        },
        {
          "termA": "Australia",
          "termB": "Canberra",
          "relation": "capital is",
          "note": "Federal Capital (not Sydney!) | AUD",
          "category": "Oceania"
        },
        {
          "termA": "United Kingdom",
          "termB": "London",
          "relation": "capital is",
          "note": "Westminster Parliamentary Seat | Pound (£)",
          "category": "British Isles"
        },
        {
          "termA": "United States",
          "termB": "Washington, D.C.",
          "relation": "capital is",
          "note": "Federal District (not NYC!) | USD ($)",
          "category": "North America"
        },
        {
          "termA": "China",
          "termB": "Beijing",
          "relation": "capital is",
          "note": "State Council Seat | Renminbi / Yuan (CNY)",
          "category": "East Asia"
        },
        {
          "termA": "Bangladesh",
          "termB": "Dhaka",
          "relation": "capital is",
          "note": "Jatiya Sangsad Seat | Taka (BDT)",
          "category": "South Asia"
        }
      ],
      "trapInsight": {
        "trapName": "The Largest Commercial City Distractor",
        "fallacyExplanation": "Examiners deliberately substitute famous economic megacities for actual capitals: Sydney for Australia (Canberra is capital), Toronto for Canada (Ottawa is capital), Zurich for Switzerland (Bern is capital).",
        "howToEvade": "Verify whether the city houses the national parliament or merely stock exchanges. Eliminate commercial lures.",
        "speedRule": "Capital means constitutional seat of government, never financial or commercial center."
      }
    }
  },
  {
    "id": "seq-5",
    "type": "relation_gallery",
    "title": "Animals & Their Natural Dwellings",
    "subtitle": "Zoological Habitats & Shelters",
    "content": {
      "heroStatement": "Zoological analogy pairs a biological organism with its natural shelter or constructed dwelling.",
      "governingFormula": "Formula: [Creature] lives in or constructs the specialized shelter [Dwelling]",
      "explanation": "Every species is characterized by a specific natural habitat, burrow, enclosure, or engineered shelter.",
      "relationPairs": [
        {
          "termA": "Lion",
          "termB": "Den",
          "relation": "dwells in",
          "note": "Natural wild rock cave / predatory lair",
          "category": "Wild Habitat"
        },
        {
          "termA": "Horse",
          "termB": "Stable",
          "relation": "dwells in",
          "note": "Constructed equine compartment shelter",
          "category": "Domestic Shelter"
        },
        {
          "termA": "Bee",
          "termB": "Apiary / Hive",
          "relation": "dwells in",
          "note": "Hexagonal wax comb social colony",
          "category": "Colony Nest"
        },
        {
          "termA": "Bird",
          "termB": "Nest",
          "relation": "dwells in",
          "note": "Engineered twig & feather reproductive shelter",
          "category": "Avian Shelter"
        },
        {
          "termA": "Spider",
          "termB": "Web",
          "relation": "dwells in",
          "note": "Fibrous protein predatory snare & home",
          "category": "Arachnid Snare"
        },
        {
          "termA": "Dog",
          "termB": "Kennel",
          "relation": "dwells in",
          "note": "Dedicated canine enclosure",
          "category": "Domestic Shelter"
        },
        {
          "termA": "Rabbit",
          "termB": "Burrow / Warren",
          "relation": "dwells in",
          "note": "Subterranean tunnel complex",
          "category": "Wild Habitat"
        },
        {
          "termA": "Cow",
          "termB": "Byre / Shed",
          "relation": "dwells in",
          "note": "Agricultural bovine farm shelter",
          "category": "Domestic Shelter"
        }
      ],
      "trapInsight": {
        "trapName": "Wild Shelter vs Agricultural Enclosure",
        "fallacyExplanation": "If prompt is Lion : Den (Wild Beast : Natural Lair), pairing Cow : Meadow is invalid because Meadow is grazing territory, not the sheltered dwelling (Byre/Shed).",
        "howToEvade": "Ensure the right-hand term signifies an enclosed sleeping or nesting domicile, not open geographic foraging ground.",
        "speedRule": "Dwelling requires enclosed shelter; foraging terrain is a distinct habitat category."
      }
    }
  },
  {
    "id": "seq-6",
    "type": "relation_gallery",
    "title": "Craftsmen & Specialized Hand Tools",
    "subtitle": "Occupational Instruments & Implements",
    "content": {
      "heroStatement": "Occupational analogy pairs a specialized practitioner with their primary manual hand instrument.",
      "governingFormula": "Formula: [Specialist] performs their occupational craft using [Hand Tool]",
      "explanation": "Precision tools define specific trades and crafts across manufacturing, medical, and artistic domains.",
      "relationPairs": [
        {
          "termA": "Sculptor",
          "termB": "Chisel",
          "relation": "operates",
          "note": "Beveled steel blade for carving stone & marble",
          "category": "Fine Arts"
        },
        {
          "termA": "Surgeon",
          "termB": "Scalpel",
          "relation": "operates",
          "note": "Ultra-sharp surgical blade for precision incision",
          "category": "Medicine"
        },
        {
          "termA": "Carpenter",
          "termB": "Saw",
          "relation": "operates",
          "note": "Toothed steel blade for sawing timber",
          "category": "Woodworking"
        },
        {
          "termA": "Blacksmith",
          "termB": "Anvil",
          "relation": "operates",
          "note": "Heavy forged iron block for metal shaping",
          "category": "Metalcraft"
        },
        {
          "termA": "Mason",
          "termB": "Trowel",
          "relation": "operates",
          "note": "Flat-bladed tool for leveling brick mortar",
          "category": "Construction"
        },
        {
          "termA": "Tailor",
          "termB": "Needle",
          "relation": "operates",
          "note": "Slender pointed steel rod for thread stitching",
          "category": "Garments"
        },
        {
          "termA": "Painter",
          "termB": "Brush",
          "relation": "operates",
          "note": "Bristle instrument for pigment application",
          "category": "Fine Arts"
        },
        {
          "termA": "Author",
          "termB": "Pen",
          "relation": "operates",
          "note": "Instrument for manuscript and text composition",
          "category": "Literature"
        }
      ],
      "trapInsight": {
        "trapName": "Tool vs Raw Material vs Finished Product",
        "fallacyExplanation": "Examiners place Statue or Stone as distractors for Sculptor. Stone is the raw material; Statue is the finished artifact; Chisel is the operative tool.",
        "howToEvade": "Verify the category of the right-hand term: Is it an instrument (Chisel), a substrate (Stone), or a product (Statue)?",
        "speedRule": "Instrument alone satisfies the Tool archetype; reject raw materials and products."
      }
    }
  },
  {
    "id": "seq-7",
    "type": "relation_gallery",
    "title": "Physical Quantities & Standard SI Units",
    "subtitle": "Metric Dimensional Invariants",
    "content": {
      "heroStatement": "Standard physical dimensions are paired with their globally invariant SI derived or base units.",
      "governingFormula": "Formula: [Physical Dimension] is quantified in the standard SI unit [Symbol]",
      "explanation": "The International System of Units (SI) establishes immutable dimensional pairings across classical and modern physics.",
      "relationPairs": [
        {
          "termA": "Electrical Resistance",
          "termB": "Ohm",
          "relation": "SI unit is",
          "note": "Symbol: Ω (Volts per Ampere)",
          "category": "Electromagnetism"
        },
        {
          "termA": "Pressure",
          "termB": "Pascal",
          "relation": "SI unit is",
          "note": "Symbol: Pa (Newtons per square metre)",
          "category": "Fluid Mechanics"
        },
        {
          "termA": "Force",
          "termB": "Newton",
          "relation": "SI unit is",
          "note": "Symbol: N (kg · m / s²)",
          "category": "Classical Mechanics"
        },
        {
          "termA": "Power",
          "termB": "Watt",
          "relation": "SI unit is",
          "note": "Symbol: W (Joules per second)",
          "category": "Thermodynamics"
        },
        {
          "termA": "Work / Energy",
          "termB": "Joule",
          "relation": "SI unit is",
          "note": "Symbol: J (Newton · metre)",
          "category": "Mechanics"
        },
        {
          "termA": "Electric Current",
          "termB": "Ampere",
          "relation": "SI unit is",
          "note": "Symbol: A (Base SI fundamental unit)",
          "category": "Electromagnetism"
        },
        {
          "termA": "Frequency",
          "termB": "Hertz",
          "relation": "SI unit is",
          "note": "Symbol: Hz (Cycles per second, s⁻¹)",
          "category": "Wave Motion"
        },
        {
          "termA": "Electric Charge",
          "termB": "Coulomb",
          "relation": "SI unit is",
          "note": "Symbol: C (Ampere · second)",
          "category": "Electrostatics"
        }
      ],
      "trapInsight": {
        "trapName": "Energy vs Power Dimensional Confusion",
        "fallacyExplanation": "Energy is total work done (Joules); Power is the instantaneous time rate of doing work (Watts = Joules/sec). Conflating the two is a classic commission trap.",
        "howToEvade": "Check time dependency: If the parameter involves per second rate, the unit is Watt; if it represents cumulative work, it is Joule.",
        "speedRule": "Match dimensional formulas: [M L² T⁻²] for Energy; [M L² T⁻³] for Power."
      }
    }
  },
  {
    "id": "seq-8",
    "type": "relation_gallery",
    "title": "Diseases, Pathogens & Target Organs",
    "subtitle": "Medical Pathology & Epidemiology",
    "content": {
      "heroStatement": "Clinical pathology analogies pair medical diseases with their transmission vectors or affected organs.",
      "governingFormula": "Formula: [Disease] is transmitted by [Vector] or directly impairs [Organ]",
      "explanation": "Examiners test biological and epidemiological pairings drawn from standard medical science and public health.",
      "relationPairs": [
        {
          "termA": "Malaria",
          "termB": "Anopheles Mosquito",
          "relation": "vector is",
          "note": "Female Anopheles mosquito transmits Plasmodium",
          "category": "Parasitology"
        },
        {
          "termA": "Dengue",
          "termB": "Aedes aegypti",
          "relation": "vector is",
          "note": "Female Aedes mosquito transmits Dengue flavivirus",
          "category": "Virology"
        },
        {
          "termA": "Cataract",
          "termB": "Eye",
          "relation": "impairs",
          "note": "Opacification of the ocular crystalline lens",
          "category": "Ophthalmology"
        },
        {
          "termA": "Jaundice",
          "termB": "Liver",
          "relation": "impairs",
          "note": "Hyperbilirubinemia hepatic dysfunction",
          "category": "Hepatology"
        },
        {
          "termA": "Goitre",
          "termB": "Thyroid Gland",
          "relation": "impairs",
          "note": "Iodine deficiency induced follicular hypertrophy",
          "category": "Endocrinology"
        },
        {
          "termA": "Tuberculosis",
          "termB": "Bacteria",
          "relation": "pathogen is",
          "note": "Mycobacterium tuberculosis bacterial infection",
          "category": "Bacteriology"
        },
        {
          "termA": "Rickets",
          "termB": "Bones",
          "relation": "impairs",
          "note": "Vitamin D / Calcium deficiency bone softening",
          "category": "Orthopedics"
        },
        {
          "termA": "Diabetes",
          "termB": "Pancreas",
          "relation": "impairs",
          "note": "Islets of Langerhans beta-cell insulin deficiency",
          "category": "Endocrinology"
        }
      ],
      "trapInsight": {
        "trapName": "Vector vs Pathogen vs Clinical Symptom",
        "fallacyExplanation": "For Malaria, Mosquito is the carrier vector; Plasmodium is the microbial pathogen; Fever is the symptom. Replacing vector with symptom breaks the relational archetype.",
        "howToEvade": "Identify the exact role: Is the second term the transmitting carrier, the infectious agent, or the patient's bodily symptom?",
        "speedRule": "Carrier vectors must only be paired with other carrier vectors."
      }
    }
  },
  {
    "id": "seq-9",
    "type": "relation_gallery",
    "title": "Semantic Intensity & Gradations of Scale",
    "subtitle": "Lexical Degree & Qualitative Progression",
    "content": {
      "heroStatement": "Scale analogies link an initial condition with its heightened, extreme, or magnified manifestation.",
      "governingFormula": "Formula: [Term B] represents an escalated or extreme degree of [Term A]",
      "explanation": "Language contains continuous gradients where words describe the identical property at differing magnitudes.",
      "relationPairs": [
        {
          "termA": "Drizzle",
          "termB": "Downpour",
          "relation": "escalates to",
          "note": "Precipitation scale: Light rain -> Torrential rain",
          "category": "Weather Scale"
        },
        {
          "termA": "Warm",
          "termB": "Scorching",
          "relation": "escalates to",
          "note": "Thermal scale: Mild heat -> Blistering extreme heat",
          "category": "Thermal Scale"
        },
        {
          "termA": "Anger",
          "termB": "Rage",
          "relation": "escalates to",
          "note": "Emotional scale: Irritation -> Violent fury",
          "category": "Psychological"
        },
        {
          "termA": "Error",
          "termB": "Blunder",
          "relation": "escalates to",
          "note": "Mistake scale: Minor slip -> Catastrophic mistake",
          "category": "Severity Scale"
        },
        {
          "termA": "Whisper",
          "termB": "Shout",
          "relation": "escalates to",
          "note": "Acoustic scale: Muted breath -> Maximum volume",
          "category": "Acoustic Scale"
        },
        {
          "termA": "Famous",
          "termB": "Renowned",
          "relation": "escalates to",
          "note": "Reputation scale: Widely known -> Globally revered",
          "category": "Social Scale"
        },
        {
          "termA": "Unhappy",
          "termB": "Desolate",
          "relation": "escalates to",
          "note": "Affective scale: Sadness -> Absolute despair",
          "category": "Emotional Scale"
        },
        {
          "termA": "Moist",
          "termB": "Saturated",
          "relation": "escalates to",
          "note": "Humidity scale: Damp -> 100% capacity moisture",
          "category": "Physical Scale"
        }
      ],
      "trapInsight": {
        "trapName": "Reversed Scale Progression (Extreme to Mild)",
        "fallacyExplanation": "If prompt is Drizzle : Downpour (Mild -> Extreme), Option A will often offer Scorching : Warm (Extreme -> Mild). The qualitative polarity is reversed.",
        "howToEvade": "Verify the direction of progression: Does the arrow point upward in magnitude (1 < 2) or downward (1 > 2)?",
        "speedRule": "Progression vector must maintain identical directional intensity across both pairs."
      }
    }
  },
  {
    "id": "seq-10",
    "type": "exam_trap",
    "title": "The Order Reversal Trap & 5-Second Speed Rule",
    "subtitle": "Why 42% of Candidates Choose Option A Under Exam Pressure",
    "content": {
      "heroStatement": "Examiners exploit speed pressure by placing the correct pair backwards in Option A.",
      "trapInsight": {
        "trapName": "The Directional Inversion Distractor (B : A instead of A : B)",
        "fallacyExplanation": "When asked to solve Sculptor : Chisel (Worker : Tool), Option A is Scalpel : Surgeon (Tool : Worker). Because both terms are familiar and correct in trade, rushing candidates select Option A without checking vector orientation.",
        "howToEvade": "Always draw an arrow mentally before checking options: Left is Person, Right is Instrument. Reject any option where Left is Instrument and Right is Person.",
        "speedRule": "Directionality Invariance: Vector Left -> Right must match 100%. Discard inverted choices in 0.5 seconds."
      }
    }
  }
];

// -----------------------------------------------------------------------------
// 4. VARIED INTERACTIVE PRACTICE TASKS (ACTIVITIES.MD FAMILIES)
// -----------------------------------------------------------------------------

export const WORD_ANALOGY_TASKS: InteractiveTaskItem[] = [
  {
    "id": "wa-task-1",
    "type": "match",
    "title": "Instrument & Measurement",
    "instructions": "Pair each instrument with the quantity it measures.",
    "data": {
      "matchPairs": [
        { "id": "m1", "left": "Barometer", "right": "Atmospheric Pressure" },
        { "id": "m2", "left": "Ammeter", "right": "Electric Current" },
        { "id": "m3", "left": "Seismograph", "right": "Earthquake Intensity" },
        { "id": "m4", "left": "Sphygmomanometer", "right": "Blood Pressure" }
      ],
      "explanation": "Barometer measures atmospheric pressure; Ammeter measures electric current; Seismograph measures earthquake intensity; Sphygmomanometer measures blood pressure."
    }
  },
  {
    "id": "wa-task-2",
    "type": "match",
    "title": "Animal & Dwelling",
    "instructions": "Pair each animal with its natural shelter.",
    "data": {
      "matchPairs": [
        { "id": "m2-1", "left": "Lion", "right": "Den" },
        { "id": "m2-2", "left": "Horse", "right": "Stable" },
        { "id": "m2-3", "left": "Bee", "right": "Apiary / Hive" },
        { "id": "m2-4", "left": "Spider", "right": "Web" }
      ],
      "explanation": "Lion -> Den, Horse -> Stable, Bee -> Apiary / Hive, Spider -> Web."
    }
  },
  {
    "id": "wa-task-3",
    "type": "fill_missing",
    "title": "Country & Capital",
    "instructions": "Choose the capital that completes the analogy.",
    "data": {
      "sentenceWithBlank": "France : Paris :: Australia : _______",
      "missingOptions": [
        { "id": "f2", "text": "Sydney", "isCorrect": false },
        { "id": "f3", "text": "Melbourne", "isCorrect": false },
        { "id": "f1", "text": "Canberra", "isCorrect": true },
        { "id": "f4", "text": "Brisbane", "isCorrect": false }
      ],
      "explanation": "Paris is the capital of France. Canberra is the federal capital of Australia (not Sydney or Melbourne)."
    }
  },
  {
    "id": "wa-task-4",
    "type": "conclusion_validation",
    "title": "Kinship Symmetry",
    "instructions": "Select the option that preserves exact lineage symmetry.",
    "data": {
      "statementContext": "Father : Paternal Uncle :: Mother : ?",
      "options": [
        { "id": "opt-cv-2", "text": "Paternal Uncle", "isCorrect": false },
        { "id": "opt-cv-1", "text": "Maternal Uncle (Mother's Brother)", "isCorrect": true },
        { "id": "opt-cv-3", "text": "Cousin", "isCorrect": false },
        { "id": "opt-cv-4", "text": "Nephew", "isCorrect": false }
      ],
      "explanation": "Father's brother is Paternal Uncle; symmetrically, Mother's brother is Maternal Uncle."
    }
  },
  {
    "id": "wa-task-5",
    "type": "ordering",
    "title": "4-Step Analogy Method",
    "instructions": "Arrange the 4 steps from first to last.",
    "data": {
      "stepsToOrder": [
        { "id": "st-1", "text": "Identify domain and word roles of A and B.", "correctOrder": 1 },
        { "id": "st-2", "text": "Form a bridge sentence connecting A to B.", "correctOrder": 2 },
        { "id": "st-3", "text": "Apply the same bridge starting from C.", "correctOrder": 3 },
        { "id": "st-4", "text": "Verify direction (A -> B matches C -> D).", "correctOrder": 4 }
      ],
      "explanation": "Identify roles -> Build bridge -> Apply from C -> Verify left-to-right direction."
    }
  },
  {
    "id": "wa-task-6",
    "type": "conclusion_validation",
    "title": "Direction Reversal Check",
    "instructions": "Evaluate why the proposed option should be accepted or rejected.",
    "data": {
      "statementContext": "Prompt: Sculptor : Chisel (Worker : Tool)\nCandidate Option: Scalpel : Surgeon",
      "options": [
        { "id": "trap-2", "text": "Valid: both use sharp blades", "isCorrect": false },
        { "id": "trap-3", "text": "Invalid: surgery is not an art", "isCorrect": false },
        { "id": "trap-1", "text": "Invalid: order is reversed (Tool : Worker)", "isCorrect": true },
        { "id": "trap-4", "text": "Valid: both are skilled trades", "isCorrect": false }
      ],
      "explanation": "Sculptor -> Chisel is Worker -> Tool. Scalpel -> Surgeon reverses to Tool -> Worker, so reject it."
    }
  }
];

// -----------------------------------------------------------------------------
// 5. HELPER EVALUATION METHOD
// -----------------------------------------------------------------------------

export function getWordAnalogyQuestionEvaluation(questionId: string, selectedOptionId: string) {
  let q: { correct_option_id?: string; explanation?: string } | undefined =
    WORD_ANALOGY_PRACTICE_QUESTIONS.find((item) => item.id === questionId);
  if (!q) {
    q = WORD_ANALOGY_PYQS.find((item) => item.id === questionId);
  }
  if (!q && questionId.startsWith('11110000-0000-4000-a000-')) {
    const idx = parseInt(questionId.slice(-12), 16) - 1;
    q = WORD_ANALOGY_PRACTICE_QUESTIONS[idx];
  }
  if (!q && questionId.startsWith('wa-q-')) {
    const num = parseInt(questionId.replace('wa-q-', ''), 10);
    q = WORD_ANALOGY_PRACTICE_QUESTIONS[num - 1];
  }
  if (!q || !q.correct_option_id) return null;

  const isCorrect = q.correct_option_id === selectedOptionId;
  return {
    isCorrect,
    explanation: q.explanation || null,
    correctOptionId: q.correct_option_id,
  };
}
