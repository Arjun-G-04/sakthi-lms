import { createFileRoute } from "@tanstack/react-router";
import {
	CbtRouteShell,
	KATEX_HEAD_LINKS,
} from "#/components/CbtSimulator/CbtRouteShell";
import { pBlockQuestions } from "#/components/PBlockSimulator/questions";

export const Route = createFileRoute("/rt-p-block-1")({
	head: () => ({ links: KATEX_HEAD_LINKS }),
	component: () => (
		<CbtRouteShell
			testName="p-block"
			subtitle="Class 11 Chemistry | Chapter Assessment"
			chaptersCovered={["p-block"]}
			questions={pBlockQuestions}
		/>
	),
});
