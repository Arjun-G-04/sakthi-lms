import { createFileRoute } from "@tanstack/react-router";
import {
	CbtRouteShell,
	KATEX_HEAD_LINKS,
} from "#/components/CbtSimulator/CbtRouteShell";
import { oscillationsQuestions } from "#/components/TcsIonSimulator/questions";

export const Route = createFileRoute("/rt-oscillations-1")({
	head: () => ({ links: KATEX_HEAD_LINKS }),
	component: () => (
		<CbtRouteShell
			testName="Oscillations"
			subtitle="Class 11 Physics | Chapter Assessment"
			chaptersCovered={["Oscillations"]}
			questions={oscillationsQuestions}
		/>
	),
});
