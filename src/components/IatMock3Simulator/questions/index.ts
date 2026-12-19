import type { Question, SectionInfo } from "#/components/CbtSimulator/types";
import { iat3BiologyQuestions } from "./biology";
import { iat3ChemistryQuestions } from "./chemistry";
import { iat3MathsQuestions } from "./maths";
import { iat3PhysicsQuestions } from "./physics";

export type { Question, SectionInfo };

export const iatMock3Questions: Question[] = [
	...iat3PhysicsQuestions,
	...iat3ChemistryQuestions,
	...iat3MathsQuestions,
	...iat3BiologyQuestions,
];

export const iatMock3Sections: SectionInfo[] = [
	{ name: "Physics", startIndex: 0, endIndex: 14 },
	{ name: "Chemistry", startIndex: 15, endIndex: 29 },
	{ name: "Mathematics", startIndex: 30, endIndex: 44 },
	{ name: "Biology", startIndex: 45, endIndex: 59 },
];

export const iatMock3Chapters: string[] = [
	// Physics (Class 12)
	"Electric Charges and Fields",
	"Electrostatic Potential and Capacitance",
	"Current Electricity",
	"Moving Charges and Magnetism",
	"Magnetism and Matter",
	"Electromagnetic Induction",
	"Alternating Current",
	"Electromagnetic Waves",
	"Ray Optics and Optical Instruments",
	"Wave Optics",
	"Dual Nature of Radiation and Matter",
	"Atoms",
	"Nuclei",
	"Semiconductor Electronics",
	// Chemistry (Class 12)
	"Solutions",
	"Electrochemistry",
	"Chemical Kinetics",
	"The d- and f-Block Elements",
	"Coordination Compounds",
	"Haloalkanes and Haloarenes",
	"Alcohols, Phenols and Ethers",
	"Aldehydes, Ketones and Carboxylic Acids",
	"Amines",
	"Biomolecules",
	// Mathematics (Class 12)
	"Relations and Functions",
	"Inverse Trigonometric Functions",
	"Matrices",
	"Determinants",
	"Continuity and Differentiability",
	"Application of Derivatives",
	"Integrals",
	"Application of Integrals",
	"Differential Equations",
	"Vector Algebra",
	"Three-Dimensional Geometry",
	"Linear Programming",
	"Probability",
	// Biology (Class 12)
	"Sexual Reproduction in Flowering Plants",
	"Human Reproduction",
	"Reproductive Health",
	"Principles of Inheritance and Variation",
	"Molecular Basis of Inheritance",
	"Evolution",
	"Human Health and Disease",
	"Microbes in Human Welfare",
	"Biotechnology: Principles and Processes",
	"Biotechnology and its Applications",
	"Organisms and Populations",
	"Ecosystem",
	"Biodiversity and Conservation",
];
