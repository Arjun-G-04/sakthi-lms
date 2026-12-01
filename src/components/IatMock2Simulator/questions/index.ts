import type { Question, SectionInfo } from "#/components/CbtSimulator/types";
import { iat2BiologyQuestions } from "./biology";
import { iat2ChemistryQuestions } from "./chemistry";
import { iat2MathsQuestions } from "./maths";
import { iat2PhysicsQuestions } from "./physics";

export type { Question, SectionInfo };

export const iatMock2Questions: Question[] = [
	...iat2PhysicsQuestions,
	...iat2ChemistryQuestions,
	...iat2MathsQuestions,
	...iat2BiologyQuestions,
];

export const iatMock2Sections: SectionInfo[] = [
	{ name: "Physics", startIndex: 0, endIndex: 14 },
	{ name: "Chemistry", startIndex: 15, endIndex: 29 },
	{ name: "Mathematics", startIndex: 30, endIndex: 44 },
	{ name: "Biology", startIndex: 45, endIndex: 59 },
];

export const iatMock2Chapters: string[] = [
	// Physics
	"Electrostatic Potential and Capacitance",
	"Current Electricity",
	"Moving Charges and Magnetism",
	"Magnetism and Matter",
	"Electromagnetic Induction",
	// Chemistry
	"Solutions",
	"Electrochemistry",
	"Chemical Kinetics",
	"The d-and f-Block Elements",
	"Coordination Compounds",
	// Maths
	"Relations and Functions",
	"Inverse Trigonometric Functions",
	"Matrices",
	"Determinants",
	"Continuity and Differentiability",
	"Application of Derivatives",
	"Integrals",
	"Application of Integrals",
	// Biology
	"Sexual Reproduction in Flowering Plants",
	"Human Reproduction",
	"Principles of Inheritance and Variation",
	"Molecular Basis of Inheritance",
	"Reproductive Health",
	"Evolution",
];
