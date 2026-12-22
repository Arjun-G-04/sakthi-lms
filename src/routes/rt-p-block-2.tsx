import { createFileRoute } from "@tanstack/react-router";
import {
	CbtRouteShell,
	KATEX_HEAD_LINKS,
} from "#/components/CbtSimulator/CbtRouteShell";
import { pBlock2Questions } from "#/components/PBlock2Simulator/questions";

export const Route = createFileRoute("/rt-p-block-2")({
	head: () => ({ links: KATEX_HEAD_LINKS }),
	component: () => (
		<CbtRouteShell
			testName="p-block (Test 2)"
			subtitle="Class 11 Chemistry | Chapter Assessment 2"
			chaptersCovered={["p-block"]}
			questions={pBlock2Questions}
		/>
	),
});
