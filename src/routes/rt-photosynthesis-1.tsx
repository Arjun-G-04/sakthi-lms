import { createFileRoute } from "@tanstack/react-router";
import {
	CbtRouteShell,
	KATEX_HEAD_LINKS,
} from "#/components/CbtSimulator/CbtRouteShell";
import { photosynthesisQuestions } from "#/components/PhotosynthesisSimulator/questions";

export const Route = createFileRoute("/rt-photosynthesis-1")({
	head: () => ({ links: KATEX_HEAD_LINKS }),
	component: () => (
		<CbtRouteShell
			testName="Photosynthesis in Higher Plants"
			subtitle="Class 11 Biology | Chapter Assessment"
			chaptersCovered={["Photosynthesis in Higher Plants"]}
			questions={photosynthesisQuestions}
		/>
	),
});
