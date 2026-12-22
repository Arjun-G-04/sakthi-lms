import { createFileRoute } from "@tanstack/react-router";
import {
	aiatsMock1Chapters,
	aiatsMock1Questions,
	aiatsMock1Sections,
} from "#/components/AiatsMock1Simulator/questions";
import {
	CbtRouteShell,
	KATEX_HEAD_LINKS,
} from "#/components/CbtSimulator/CbtRouteShell";

export const Route = createFileRoute("/aiats-mock-1")({
	head: () => ({ links: KATEX_HEAD_LINKS }),
	component: () => (
		<CbtRouteShell
			testName="AIATS Mock Test 1"
			subtitle="NEET Pattern (70% Standard + 30% AIATS Elevated) | 180 Questions | 720 Marks"
			chaptersCovered={aiatsMock1Chapters}
			durationMinutes={180}
			questions={aiatsMock1Questions}
			sections={aiatsMock1Sections}
			testType="Full Mock"
		/>
	),
});
