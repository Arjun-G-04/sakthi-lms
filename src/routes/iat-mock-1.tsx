import { createFileRoute } from "@tanstack/react-router";
import {
	CbtRouteShell,
	KATEX_HEAD_LINKS,
} from "#/components/CbtSimulator/CbtRouteShell";
import {
	iatMock1Chapters,
	iatMock1Questions,
	iatMock1Sections,
} from "#/components/IatMock1Simulator/questions";

export const Route = createFileRoute("/iat-mock-1")({
	head: () => ({ links: KATEX_HEAD_LINKS }),
	component: () => (
		<CbtRouteShell
			testName="IAT Mock Test 1"
			subtitle="IISER Aptitude Test (IAT) Pattern | 60 Questions | 240 Marks | 3 Hours"
			chaptersCovered={iatMock1Chapters}
			durationMinutes={180}
			questions={iatMock1Questions}
			sections={iatMock1Sections}
			testType="Full Mock"
		/>
	),
});
