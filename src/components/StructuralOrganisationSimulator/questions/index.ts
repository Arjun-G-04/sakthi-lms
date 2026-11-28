import type { Question } from "#/components/CbtSimulator/types";
import { structuralOrganisationQuestionsPart1 } from "./part1";
import { structuralOrganisationQuestionsPart2 } from "./part2";

export type { Question };
export const structuralOrganisationQuestions: Question[] = [
	...structuralOrganisationQuestionsPart1,
	...structuralOrganisationQuestionsPart2,
];
