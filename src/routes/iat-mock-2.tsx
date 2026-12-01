import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Simulator } from "#/components/CbtSimulator/Simulator";
import {
	iatMock2Chapters,
	iatMock2Questions,
	iatMock2Sections,
} from "#/components/IatMock2Simulator/questions";

export const Route = createFileRoute("/iat-mock-2")({
	head: () => ({
		links: [
			{
				rel: "stylesheet",
				href: "https://cdn.jsdelivr.net/npm/katex@0.17.0/dist/katex.min.css",
			},
		],
	}),
	component: IatMock2Page,
});

function IatMock2Page() {
	const [isMounted, setIsMounted] = useState(false);

	useEffect(() => {
		setIsMounted(true);
	}, []);

	return (
		<main className="relative min-h-screen text-[#1a2840] py-6 px-4 sm:px-6 lg:px-8">
			<div className="mx-auto max-w-[1440px] space-y-4 relative z-10">
				{isMounted ? (
					<Simulator
						testName="IAT Mock Test 2"
						subtitle="IISER Aptitude Test (IAT) 2026 Pattern | 60 Questions | 240 Marks | 3 Hours"
						chaptersCovered={iatMock2Chapters}
						durationMinutes={180}
						questions={iatMock2Questions}
						sections={iatMock2Sections}
						testType="Full Mock"
					/>
				) : (
					<div className="min-h-[400px] flex flex-col items-center justify-center rounded-2xl border border-[#1a2840]/12 bg-[#fdfaf4]/90 p-8 text-center shadow-xs">
						<div className="h-8 w-8 animate-spin rounded-full border-4 border-[#b8872a] border-t-transparent" />
						<p className="mt-4 text-xs font-bold uppercase tracking-widest text-[#1a2840]/60">
							Initialising CBT Exam Terminal...
						</p>
					</div>
				)}
			</div>
		</main>
	);
}
