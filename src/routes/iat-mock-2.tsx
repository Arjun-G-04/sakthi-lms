import { createFileRoute } from "@tanstack/react-router";
import {
	CbtRouteShell,
	KATEX_HEAD_LINKS,
} from "#/components/CbtSimulator/CbtRouteShell";
import {
	iatMock2Chapters,
	iatMock2Questions,
	iatMock2Sections,
} from "#/components/IatMock2Simulator/questions";

export const Route = createFileRoute("/iat-mock-2")({
	head: () => ({ links: KATEX_HEAD_LINKS }),
	component: () => (
		<CbtRouteShell
			testName="IAT Mock Test 2"
			subtitle="IISER Aptitude Test (IAT) 2026 Pattern | 60 Questions | 240 Marks | 3 Hours"
			chaptersCovered={iatMock2Chapters}
			durationMinutes={180}
			questions={iatMock2Questions}
			sections={iatMock2Sections}
			testType="Full Mock"
		/>
	),
});
