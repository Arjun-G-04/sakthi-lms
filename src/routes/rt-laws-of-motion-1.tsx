import { createFileRoute } from "@tanstack/react-router";
import {
	CbtRouteShell,
	KATEX_HEAD_LINKS,
} from "#/components/CbtSimulator/CbtRouteShell";
import { lawsOfMotionQuestions } from "#/components/LawsOfMotionSimulator/questions";

export const Route = createFileRoute("/rt-laws-of-motion-1")({
	head: () => ({ links: KATEX_HEAD_LINKS }),
	component: () => (
		<CbtRouteShell
			testName="Laws of Motion"
			subtitle="Class 11 Physics | Chapter Assessment"
			chaptersCovered={["Laws of Motion"]}
			questions={lawsOfMotionQuestions}
		/>
	),
});
