import type { Question } from "#/components/CbtSimulator/types";
import { cellCycleQuestionsPart1 } from "./part1";
import { cellCycleQuestionsPart2 } from "./part2";

export type { Question };
export const cellCycleQuestions: Question[] = [
	...cellCycleQuestionsPart1,
	...cellCycleQuestionsPart2,
];
