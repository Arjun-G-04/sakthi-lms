import { createFileRoute } from "@tanstack/react-router";
import {
	basicConceptsAtomChapters,
	basicConceptsAtomQuestions,
	basicConceptsAtomSections,
} from "#/components/BasicConceptsAtomSimulator/questions";
import {
	CbtRouteShell,
	KATEX_HEAD_LINKS,
} from "#/components/CbtSimulator/CbtRouteShell";

export const Route = createFileRoute("/rt-basic-concepts-atom-1")({
	head: () => ({ links: KATEX_HEAD_LINKS }),
	component: () => (
		<CbtRouteShell
			testName="Some Basic Concepts & Structure of Atom"
			subtitle="Class 11 Chemistry | Chapter Assessment"
			chaptersCovered={basicConceptsAtomChapters}
			questions={basicConceptsAtomQuestions}
			sections={basicConceptsAtomSections}
		/>
	),
});
