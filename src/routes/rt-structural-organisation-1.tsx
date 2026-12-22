import { createFileRoute } from "@tanstack/react-router";
import {
	CbtRouteShell,
	KATEX_HEAD_LINKS,
} from "#/components/CbtSimulator/CbtRouteShell";
import { structuralOrganisationQuestions } from "#/components/StructuralOrganisationSimulator/questions";

export const Route = createFileRoute("/rt-structural-organisation-1")({
	head: () => ({ links: KATEX_HEAD_LINKS }),
	component: () => (
		<CbtRouteShell
			testName="Structural Organisation in Animals"
			subtitle="Class 11 Biology | Chapter Assessment"
			chaptersCovered={["Structural Organisation in Animals"]}
			questions={structuralOrganisationQuestions}
		/>
	),
});
