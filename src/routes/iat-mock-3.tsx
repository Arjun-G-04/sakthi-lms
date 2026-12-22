import { createFileRoute } from "@tanstack/react-router";
import {
	CbtRouteShell,
	KATEX_HEAD_LINKS,
} from "#/components/CbtSimulator/CbtRouteShell";
import {
	iatMock3Chapters,
	iatMock3Questions,
	iatMock3Sections,
} from "#/components/IatMock3Simulator/questions";

export const Route = createFileRoute("/iat-mock-3")({
	head: () => ({ links: KATEX_HEAD_LINKS }),
	component: () => (
		<CbtRouteShell
			testName="IAT Mock Test 3 (Class 12)"
			subtitle="IISER Aptitude Test (IAT) 2026 Pattern | Full Class 12 Syllabus | 60 Questions | 240 Marks | 3 Hours"
			chaptersCovered={iatMock3Chapters}
			durationMinutes={180}
			questions={iatMock3Questions}
			sections={iatMock3Sections}
			testType="IAT-Mock"
		/>
	),
});
