import { createFileRoute } from "@tanstack/react-router";
import {
	CbtRouteShell,
	KATEX_HEAD_LINKS,
} from "#/components/CbtSimulator/CbtRouteShell";
import { cellCycleQuestions } from "#/components/CellCycleSimulator/questions";

export const Route = createFileRoute("/rt-cell-cycle-1")({
	head: () => ({ links: KATEX_HEAD_LINKS }),
	component: () => (
		<CbtRouteShell
			testName="Cell Cycle and Cell Division"
			subtitle="Class 11 Biology | Chapter Assessment"
			chaptersCovered={["Cell Cycle and Cell Division"]}
			questions={cellCycleQuestions}
		/>
	),
});
