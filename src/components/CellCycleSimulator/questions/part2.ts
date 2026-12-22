import type { Question } from "#/components/CbtSimulator/types";

export const cellCycleQuestionsPart2: Question[] = [
	{
		id: 31,
		text: "Arrange the five substages of Prophase I of meiosis in the correct chronological sequence:",
		options: [
			"Leptotene $\\to$ Pachytene $\\to$ Zygotene $\\to$ Diplotene $\\to$ Diakinesis",
			"Leptotene $\\to$ Zygotene $\\to$ Diplotene $\\to$ Pachytene $\\to$ Diakinesis",
			"Zygotene $\\to$ Leptotene $\\to$ Pachytene $\\to$ Diakinesis $\\to$ Diplotene",
			"Leptotene $\\to$ Zygotene $\\to$ Pachytene $\\to$ Diplotene $\\to$ Diakinesis",
		],
		correctOption: 3,
		explanation:
			"Prophase I is subdivided based on chromosomal behaviour into five sequential phases: Leptotene, Zygotene, Pachytene, Diplotene, and Diakinesis.",
	},
	{
		id: 32,
		text: "During which substage of Prophase I does synapsis between homologous chromosomes occur, accompanied by formation of the synaptonemal complex?",
		options: ["Leptotene", "Pachytene", "Zygotene", "Diplotene"],
		correctOption: 2,
		explanation:
			"During zygotene, homologous chromosomes start pairing together (synapsis), accompanied by the formation of a complex structure called the synaptonemal complex. The paired chromosomes form a bivalent or tetrad.",
	},
	{
		id: 33,
		text: "Crossing over between non-sister chromatids of homologous chromosomes occurs during pachytene and is mediated by the enzyme:",
		options: ["DNA ligase only", "Helicase", "Recombinase", "Primase"],
		correctOption: 2,
		explanation:
			"Crossing over is an enzyme-mediated process taking place during pachytene, catalysed by the enzyme recombinase at recombination nodules.",
	},
	{
		id: 34,
		text: "A diploid meiocyte has $2n = 24$ chromosomes. How many bivalents and total chromatids are visible during pachytene of meiosis I?",
		options: [
			"$12$ bivalents and $48$ chromatids",
			"$24$ bivalents and $48$ chromatids",
			"$12$ bivalents and $24$ chromatids",
			"$6$ bivalents and $24$ chromatids",
		],
		correctOption: 0,
		explanation:
			"Each bivalent consists of $2$ homologous chromosomes ($4$ chromatids, hence called a tetrad). For $2n = 24$ chromosomes, there are $24/2 = 12$ bivalents and $12 \\times 4 = 48$ chromatids.",
	},
	{
		id: 35,
		text: "The beginning of diplotene is recognised by:",
		options: [
			"Appearance of recombination nodules",
			"Dissolution of the synaptonemal complex and visibility of X-shaped chiasmata",
			"Complete terminalisation of chiasmata",
			"Alignment of bivalents at the equatorial plate",
		],
		correctOption: 1,
		explanation:
			"Diplotene begins with the dissolution of the synaptonemal complex and the tendency of recombined homologous chromosomes of the bivalents to separate except at the sites of crossovers. These X-shaped structures are called chiasmata.",
	},
	{
		id: 36,
		text: "In oocytes of some vertebrates, which substage of Prophase I can last for months or even years?",
		options: ["Zygotene", "Pachytene", "Diakinesis", "Diplotene"],
		correctOption: 3,
		explanation:
			"In oocytes of some vertebrates (including humans), diplotene (specifically dictyotene) can remain arrested for months or years before resuming prior to ovulation.",
	},
	{
		id: 37,
		text: "Terminalisation of chiasmata is the defining characteristic of:",
		options: ["Zygotene", "Pachytene", "Diplotene", "Diakinesis"],
		correctOption: 3,
		explanation:
			"The final stage of meiotic Prophase I is diakinesis, marked by terminalisation of chiasmata, full condensation of chromosomes, spindle assembly, and disappearance of the nucleolus and nuclear envelope.",
	},
	{
		id: 38,
		text: "A key difference between Metaphase I of meiosis and Metaphase of mitosis is that in Metaphase I:",
		options: [
			"Chromosomes do not condense fully.",
			"Sister chromatids split immediately.",
			"Bivalent chromosomes align on the equatorial plate, and microtubules from opposite poles attach to the kinetochore of homologous chromosomes.",
			"Each chromosome attaches to spindle fibres from both poles.",
		],
		correctOption: 2,
		explanation:
			"In Metaphase I, bivalents align on the equatorial plate in two rows (double metaphase plate), and microtubules from opposite poles attach to the pair of homologous chromosomes (one pole per homologue). In mitotic metaphase, both kinetochores of a single chromosome attach to opposite poles.",
	},
	{
		id: 39,
		text: "During Anaphase I of meiosis:",
		options: [
			"Centromeres split and sister chromatids separate.",
			"Bivalents form synaptonemal complexes.",
			"Homologous chromosomes separate, while sister chromatids remain associated at their centromeres.",
			"Nuclear envelope reforms around haploid nuclei.",
		],
		correctOption: 2,
		explanation:
			"During Anaphase I, homologous chromosomes separate (disjunction) and move to opposite poles, while sister chromatids remain associated at their centromeres. This is the actual reductional step in chromosome number.",
	},
	{
		id: 40,
		text: "Which statement correctly describes interkinesis between Meiosis I and Meiosis II?",
		options: [
			"It is a long phase during which DNA replicates a second time.",
			"It only occurs in animal cells and never in plants.",
			"It is identical to $G_0$ phase.",
			"It is generally short-lived, involves no DNA replication, and is followed by Prophase II.",
		],
		correctOption: 3,
		explanation:
			"The stage between the two meiotic divisions is called interkinesis and is generally short-lived. There is NO replication of DNA during interkinesis; it is followed by Prophase II.",
	},
	{
		id: 41,
		text: "If a meiocyte contains $2n = 20$ chromosomes and $2C$ DNA at $G_1$ phase, what will be the chromosome number and DNA content of ONE daughter cell immediately after Meiosis I (Telophase I)?",
		options: [
			"$10$ chromosomes and $1C$ DNA",
			"$20$ chromosomes and $2C$ DNA",
			"$10$ chromosomes and $4C$ DNA",
			"$10$ chromosomes and $2C$ DNA",
		],
		correctOption: 3,
		explanation:
			"After $S$ phase: $2n = 20$, $4C$ DNA. After Meiosis I (reductional division): each daughter cell receives half the chromosomes ($n = 10$), and since sister chromatids have not yet separated, DNA content is halved from $4C$ to $2C$.",
	},
	{
		id: 42,
		text: "Continuing from the same meiocyte ($2n = 20$, $2C$ DNA at $G_1$), what will be the chromosome number and DNA content of each of the four haploid cells at the end of Meiosis II?",
		options: [
			"$10$ chromosomes and $1C$ DNA",
			"$10$ chromosomes and $2C$ DNA",
			"$5$ chromosomes and $1C$ DNA",
			"$20$ chromosomes and $1C$ DNA",
		],
		correctOption: 0,
		explanation:
			"Because there is no DNA replication in interkinesis, Meiosis II separates sister chromatids, keeping chromosome number at $n = 10$ while halving DNA content from $2C$ to $1C$.",
	},
	{
		id: 43,
		text: "If a pollen grain (haploid) of a flowering plant has $15\\text{ pg}$ of DNA, what was the DNA content of the pollen mother cell (meiocyte) at the $G_2$ phase?",
		options: [
			"$15\\text{ pg}$",
			"$60\\text{ pg}$",
			"$30\\text{ pg}$",
			"$120\\text{ pg}$",
		],
		correctOption: 1,
		explanation:
			"A pollen grain is haploid ($1C = 15\\text{ pg}$). Therefore, the diploid meiocyte at $G_1$ has $2C = 30\\text{ pg}$. After DNA replication in S phase, at $G_2$ it contains $4C = 60\\text{ pg}$ of DNA.",
	},
	{
		id: 44,
		text: "How many meiotic divisions are required to produce $100$ functional pollen grains in a typical angiosperm?",
		options: ["$100$", "$50$", "$25$", "$125$"],
		correctOption: 2,
		explanation:
			"One meiotic division of a microspore mother cell produces $4$ functional microspores (pollen grains). Thus, $100 / 4 = 25$ meiotic divisions are required.",
	},
	{
		id: 45,
		text: "How many total meiotic divisions are required to produce $100$ seeds (assuming typical Polygonum-type embryo sac) in an angiosperm?",
		options: ["$25$", "$100$", "$125$", "$200$"],
		correctOption: 2,
		explanation:
			"Each seed requires $1$ pollen grain ($100$ pollen grains need $100/4 = 25$ meiotic divisions) and $1$ functional egg cell. Since $3$ of the $4$ megaspores degenerate per meiosis, $100$ eggs need $100$ meiotic divisions. Total = $25 + 100 = 125$ meiotic divisions.",
	},
	{
		id: 46,
		text: "Meiosis II resembles mitosis primarily because:",
		options: [
			"It is preceded by DNA replication.",
			"Homologous chromosomes pair to form bivalents.",
			"Crossing over occurs during Prophase II.",
			"Sister chromatids separate during Anaphase II by simultaneous splitting of centromeres.",
		],
		correctOption: 3,
		explanation:
			"Meiosis II is initiated immediately after cytokinesis I (usually before chromosomes fully elongate) and resembles normal mitosis in that centromeres split simultaneously during Anaphase II, pulling sister chromatids toward opposite poles.",
	},
	{
		id: 47,
		text: "Statement I: Meiosis involves two sequential cycles of nuclear and cell division called meiosis I and meiosis II, but only a single cycle of DNA replication.\nStatement II: Meiosis results in four haploid cells from a single parent cell.",
		options: [
			"Both Statement I and Statement II are correct",
			"Both Statement I and Statement II are incorrect",
			"Statement I is correct but Statement II is incorrect",
			"Statement I is incorrect but Statement II is correct",
		],
		correctOption: 0,
		explanation:
			"Both statements are exact NCERT definitions of meiosis: two rounds of division, one round of DNA replication (before Meiosis I), yielding four haploid daughter cells.",
	},
	{
		id: 48,
		text: "Assertion (A): Meiosis increases genetic variability in the population of organisms from one generation to the next.\nReason (R): Crossing over during pachytene and independent assortment of chromosomes during meiosis generate new genetic combinations.",
		options: [
			"Both (A) and (R) are true and (R) is the correct explanation of (A)",
			"Both (A) and (R) are true but (R) is not the correct explanation of (A)",
			"(A) is true but (R) is false",
			"(A) is false but (R) is true",
		],
		correctOption: 0,
		explanation:
			"Variations are very important for the process of evolution. Meiosis introduces genetic variability via crossing over between non-sister chromatids of homologous chromosomes and random segregation/independent assortment of homologues.",
	},
	{
		id: 49,
		text: "During which substage of Prophase I do chromosomes gradually become visible under the light microscope as thin threads undergoing compaction?",
		options: ["Diplotene", "Zygotene", "Leptotene", "Diakinesis"],
		correctOption: 2,
		explanation:
			"During leptotene, chromosomes become gradually visible under the light microscope. The compaction of chromosomes continues throughout leptotene.",
	},
	{
		id: 50,
		text: "Match Column I (Prophase I substage) with Column II (Characteristic feature):\nA. Zygotene  —  i. Terminalisation of chiasmata\nB. Pachytene — ii. Synapsis and synaptonemal complex\nC. Diplotene — iii. Crossing over catalysed by recombinase\nD. Diakinesis — iv. Appearance of X-shaped chiasmata",
		options: [
			"A-i, B-iii, C-iv, D-ii",
			"A-iii, B-ii, C-iv, D-i",
			"A-ii, B-iv, C-iii, D-i",
			"A-ii, B-iii, C-iv, D-i",
		],
		correctOption: 3,
		explanation:
			"Zygotene = synapsis/synaptonemal complex (ii); Pachytene = crossing over/recombinase (iii); Diplotene = chiasmata (iv); Diakinesis = terminalisation (i).",
	},
	{
		id: 51,
		text: "When are recombination nodules clearly visible during Prophase I of meiosis?",
		options: ["Leptotene", "Zygotene", "Diakinesis", "Pachytene"],
		correctOption: 3,
		explanation:
			"Pachytene is characterised by the appearance of recombination nodules—the sites at which crossing over occurs between non-sister chromatids of the homologous chromosomes.",
	},
	{
		id: 52,
		text: "Which of the following is NOT true about Meiosis I?",
		options: [
			"Sister chromatids separate at Anaphase I.",
			"Chromosome number is reduced from $2n$ to $n$.",
			"Homologous chromosomes pair and exchange genetic segments.",
			"Prophase I is longer and more complex than prophase of mitosis.",
		],
		correctOption: 0,
		explanation:
			"Sister chromatids do NOT separate during Anaphase I; they remain attached at the centromere while homologous chromosomes separate. Sister chromatid separation happens in Anaphase II.",
	},
	{
		id: 53,
		text: "In an organism with $2n = 46$ (human), a primary spermatocyte in Metaphase I has how many chromosomes and how many chromatids?",
		options: [
			"$23$ chromosomes and $46$ chromatids",
			"$46$ chromosomes and $92$ chromatids",
			"$46$ chromosomes and $46$ chromatids",
			"$92$ chromosomes and $92$ chromatids",
		],
		correctOption: 1,
		explanation:
			"A primary spermatocyte is diploid ($2n = 46$) and has already completed S phase. Therefore, it contains $23$ bivalents = $46$ chromosomes = $92$ chromatids during Metaphase I.",
	},
	{
		id: 54,
		text: "A dyad of cells is observed immediately after which stage of meiosis?",
		options: [
			"Telophase I (with cytokinesis)",
			"Metaphase I",
			"Pachytene",
			"Telophase II",
		],
		correctOption: 0,
		explanation:
			"Following Telophase I and cytokinesis, two haploid cells are formed; this pair of cells is referred to as a dyad of cells. After Meiosis II, a tetrad of four haploid cells is formed.",
	},
	{
		id: 55,
		text: "Non-disjunction during Anaphase I of human oogenesis involving chromosome 21 leads to gametes with chromosome counts of:",
		options: [
			"$23$ and $23$",
			"$24$ and $22$",
			"$24$ and $23$",
			"$46$ and $0$",
		],
		correctOption: 1,
		explanation:
			"If homologous chromosomes fail to separate in Anaphase I (meiosis I non-disjunction), both copies go to one daughter cell ($n + 1 = 24$) and none to the other ($n - 1 = 22$), resulting in abnormal gametes ($24$ and $22$ chromosomes).",
	},
	{
		id: 56,
		text: "Which comparison between Mitosis and Meiosis is INCORRECT?",
		options: [
			"DNA replication occurs once in mitosis and once in meiosis.",
			"Synapsis occurs in mitotic prophase and meiotic prophase I.",
			"One parent cell yields 2 daughter cells in mitosis and 4 in meiosis.",
			"Crossing over occurs in meiosis but normally not in mitosis.",
		],
		correctOption: 1,
		explanation:
			"Synapsis (pairing of homologous chromosomes with synaptonemal complex formation) is unique to Prophase I (zygotene) of meiosis and does NOT occur in mitosis.",
	},
	{
		id: 57,
		text: "How many of the following events take place during S phase and NOT during M phase?\n(a) DNA synthesis\n(b) Centriole duplication in animal cells\n(c) Disintegration of nuclear envelope\n(d) Splitting of centromeres\n(e) Histone synthesis",
		options: ["Two", "Three", "Four", "All five"],
		correctOption: 1,
		explanation:
			"DNA synthesis (a), centriole duplication (b), and histone synthesis (e) occur during S phase. Nuclear envelope disintegration (c) and centromere splitting (d) occur during M phase. Hence, three events occur exclusively in S phase.",
	},
	{
		id: 58,
		text: "If crossing over occurs between two loci on a homologous pair in $40\\%$ of all meiocytes, what percentage of the resulting gametes will be recombinant?",
		options: ["$10\\%$", "$40\\%$", "$20\\%$", "$80\\%$"],
		correctOption: 2,
		explanation:
			"When a single crossover occurs in a meiocyte, only 2 of the 4 chromatids (non-sister chromatids) participate, so $50\\%$ of gametes from that meiocyte are recombinant. Thus, $0.40 \\times 50\\% = 20\\%$ recombinant gametes overall.",
	},
	{
		id: 59,
		text: "At the end of Telophase I in meiosis, the nuclear membrane and nucleolus reappear, and the chromosomes:",
		options: [
			"Undergo some dispersion, though they do not reach the extremely extended state of interphase",
			"Reach the extremely extended state of the interphase nucleus",
			"Replicate their DNA immediately before Prophase II",
			"Immediately form new synaptonemal complexes",
		],
		correctOption: 0,
		explanation:
			"NCERT notes specifically that in Telophase I, although the chromosomes undergo some dispersion, they do not reach the extremely extended state of the interphase nucleus.",
	},
	{
		id: 60,
		text: "Which of the following statements best explains why meiosis is essential for sexually reproducing organisms?",
		options: [
			"It doubles the chromosome number in every generation.",
			"It conserves the specific chromosome number of each species across generations by halving it in gametes before fertilisation.",
			"It ensures that all offspring are genetically identical to parents.",
			"It eliminates the need for interphase before gametogenesis.",
		],
		correctOption: 1,
		explanation:
			"Meiosis is the mechanism by which conservation of specific chromosome number of each species is achieved across generations in sexually reproducing organisms, paradoxically by reducing chromosome number by half during gametogenesis prior to fertilisation.",
	},
];
