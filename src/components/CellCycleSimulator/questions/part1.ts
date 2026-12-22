import type { Question } from "#/components/CbtSimulator/types";

export const cellCycleQuestionsPart1: Question[] = [
	{
		id: 1,
		text: "A typical eukaryotic human cell divides once in approximately 24 hours. During this cell cycle, the M phase lasts for about:",
		options: [
			"More than 95% of the duration (~23 hours)",
			"About 50% of the duration (~12 hours)",
			"Exactly 25% of the duration (~6 hours)",
			"Less than 5% of the duration (about 1 hour)",
		],
		correctOption: 3,
		explanation:
			"In a typical 24-hour human cell cycle, interphase lasts more than 95% of the total duration (~23 hours), whereas the M phase (actual cell division) lasts for only about an hour (<5% of the cycle).",
	},
	{
		id: 2,
		text: "Yeast (Saccharomyces cerevisiae) progresses through one complete cell cycle in approximately:",
		options: ["20 minutes", "90 minutes", "24 hours", "6 hours"],
		correctOption: 1,
		explanation:
			"According to NCERT, yeast can progress through the cell cycle in only about 90 minutes, whereas a human cell in culture takes approximately 24 hours.",
	},
	{
		id: 3,
		text: "If a diploid cell has $2n = 16$ chromosomes and DNA content $2C$ at the $G_1$ phase, what will be the chromosome number and DNA content respectively at the end of the S phase?",
		options: [
			"$16$ chromosomes and $2C$ DNA",
			"$32$ chromosomes and $4C$ DNA",
			"$16$ chromosomes and $4C$ DNA",
			"$32$ chromosomes and $2C$ DNA",
		],
		correctOption: 2,
		explanation:
			"During the S (synthesis) phase, DNA content doubles from $2C$ to $4C$, but chromosome number remains unchanged ($2n = 16$). Each chromosome now consists of two sister chromatids attached at a single centromere.",
	},
	{
		id: 4,
		text: "In animal cells, DNA replication and centriole duplication during the S phase occur in which cellular compartments respectively?",
		options: [
			"Both in the nucleus",
			"DNA in the cytoplasm, centriole in the nucleus",
			"DNA in the nucleus, centriole in the cytoplasm",
			"Both in the cytoplasm",
		],
		correctOption: 2,
		explanation:
			"In animal cells, during S phase, DNA replication begins in the nucleus, while the centriole duplicates in the cytoplasm.",
	},
	{
		id: 5,
		text: "Which of the following statements about the quiescent stage ($G_0$) is INCORRECT?",
		options: [
			"Cells exit the $G_1$ phase to enter this inactive stage.",
			"Cells in $G_0$ remain metabolically active.",
			"Heart cells in adult animals exhibit this stage.",
			"Cells in $G_0$ continuously replicate their DNA without dividing.",
		],
		correctOption: 3,
		explanation:
			"Cells in the $G_0$ (quiescent) stage remain metabolically active but no longer proliferate unless called on to do so. They do not replicate their DNA while in $G_0$.",
	},
	{
		id: 6,
		text: "In plants, mitotic cell division is seen in:",
		options: [
			"Only diploid somatic cells",
			"Only haploid gametophytic cells",
			"Only triploid endosperm cells",
			"Both haploid and diploid cells",
		],
		correctOption: 3,
		explanation:
			"In animals, mitotic cell division is typically only seen in diploid somatic cells (with rare exceptions like male honeybees). In contrast, plants can show mitotic divisions in both haploid and diploid cells.",
	},
	{
		id: 7,
		text: "During which phase of the cell cycle are histone proteins primarily synthesised?",
		options: ["S phase", "$G_1$ phase", "$G_2$ phase", "M phase"],
		correctOption: 0,
		explanation:
			"Histone proteins are synthesised predominantly during the S phase, coordinated tightly with DNA replication so that newly formed DNA can be packaged into nucleosomes.",
	},
	{
		id: 8,
		text: "A cell is treated with an inhibitor that blocks tubulin polymerisation before mitosis begins. At which stage will the cell most likely arrest?",
		options: ["Metaphase", "S phase", "$G_1$ phase", "Telophase"],
		correctOption: 0,
		explanation:
			"Tubulin inhibitors such as colchicine prevent spindle fibre assembly. Chromosomes condense normally but cannot align properly or segregate, arresting cells at metaphase (colchicine-induced metaphase arrest / C-mitosis).",
	},
	{
		id: 9,
		text: "During the $G_2$ phase of interphase, a cell primarily:",
		options: [
			"Replicates its nuclear DNA and duplicates centrioles",
			"Synthesises proteins in preparation for mitosis while cell growth continues",
			"Aligns chromosomes at the equatorial plate",
			"Dissolves the synaptonemal complex",
		],
		correctOption: 1,
		explanation:
			"During the $G_2$ (Gap 2) phase, proteins required for mitosis (such as tubulin) are synthesised in preparation for M phase while cell growth continues. DNA content remains $4C$.",
	},
	{
		id: 10,
		text: "Statement I: The $G_1$ phase corresponds to the interval between mitosis and initiation of DNA replication.\nStatement II: During the $G_1$ phase, the cell is metabolically active and continuously grows, but does not replicate its DNA.",
		options: [
			"Both Statement I and Statement II are correct",
			"Both Statement I and Statement II are incorrect",
			"Statement I is correct but Statement II is incorrect",
			"Statement I is incorrect but Statement II is correct",
		],
		correctOption: 0,
		explanation:
			"Both statements are directly supported by NCERT. $G_1$ lies between the end of M phase and the start of S phase; the cell grows and remains metabolically active without replicating its DNA.",
	},
	{
		id: 11,
		text: "The major morphological landmark that signals the completion of prophase in mitosis is:",
		options: [
			"Initiation of chromosomal condensation",
			"Splitting of centromeres",
			"Complete disintegration of the nuclear envelope",
			"Formation of the cell plate",
		],
		correctOption: 2,
		explanation:
			"The complete disintegration of the nuclear envelope marks the start of the second phase of mitosis (metaphase), signifying the transition from prophase to metaphase. At this time, Golgi complexes, ER, and nucleolus are also no longer visible.",
	},
	{
		id: 12,
		text: "Which structure on a chromosome serves as the exact site of attachment for spindle fibres during metaphase?",
		options: ["Kinetochore", "Centriole", "Telomere", "Secondary constriction"],
		correctOption: 0,
		explanation:
			"Kinetochores are small disc-shaped proteinaceous structures at the surface of the centromeres. They serve as the sites of attachment of spindle fibres (kinetochore microtubules) to the chromosomes.",
	},
	{
		id: 13,
		text: "Which stage of mitosis is considered best for studying the morphology of chromosomes?",
		options: ["Prophase", "Metaphase", "Anaphase", "Telophase"],
		correctOption: 1,
		explanation:
			"At metaphase, condensation of chromosomes is completed and they can be observed clearly under the microscope. Therefore, metaphase is the best stage to study chromosome morphology.",
	},
	{
		id: 14,
		text: "If an onion root tip cell has $2n = 16$ chromosomes at $G_1$, how many total chromosomes and chromatids are present inside that single cell during metaphase of mitosis?",
		options: [
			"$16$ chromosomes and $16$ chromatids",
			"$32$ chromosomes and $32$ chromatids",
			"$16$ chromosomes and $32$ chromatids",
			"$8$ chromosomes and $16$ chromatids",
		],
		correctOption: 2,
		explanation:
			"At metaphase, each of the $16$ chromosomes is duplicated and consists of two sister chromatids held together by a single centromere. Hence, there are $16$ chromosomes and $32$ chromatids.",
	},
	{
		id: 15,
		text: "At mitotic anaphase, a human somatic cell ($2n = 46$) temporarily contains how many chromosomes moving toward the two opposite poles combined?",
		options: ["$23$", "$92$", "$46$", "$184$"],
		correctOption: 1,
		explanation:
			"During mitotic anaphase, centromeres split and sister chromatids separate to become independent daughter chromosomes. Thus, $46$ chromosomes move to one pole and $46$ to the other—a total of $92$ chromosomes in the single cell before cytokinesis.",
	},
	{
		id: 16,
		text: "Assertion (A): Mitotic anaphase is the best stage to study the shape of chromosomes (metacentric, submetacentric, acrocentric, telocentric).\nReason (R): During anaphase, centromeres split and the centromere leads while the arms trail behind toward opposite poles.",
		options: [
			"Both (A) and (R) are true and (R) is the correct explanation of (A)",
			"Both (A) and (R) are true but (R) is not the correct explanation of (A)",
			"(A) is true but (R) is false",
			"(A) is false but (R) is true",
		],
		correctOption: 0,
		explanation:
			"During anaphase, as each chromosome moves away from the equatorial plate, its centromere is directed toward the pole (leading edge) and the arms trail behind, giving characteristic V-, L-, J-, or I-shapes that reveal chromosome type.",
	},
	{
		id: 17,
		text: "The mitotic apparatus in a typical animal cell consists of:",
		options: [
			"Only centromeres and kinetochores",
			"Two asters together with spindle fibres",
			"Phragmoplast and Golgi vesicles",
			"Synaptonemal complex and chiasmata",
		],
		correctOption: 1,
		explanation:
			"Each centrosome radiates out microtubules called asters. The two asters together with the spindle fibres form the mitotic apparatus.",
	},
	{
		id: 18,
		text: "How does cytokinesis differ between a typical animal cell and a higher plant cell?",
		options: [
			"Animal cells grow a cell plate centrifugally; plant cells form a furrow centripetally.",
			"Animal cells form a furrow centripetally; plant cells form a cell plate centrifugally.",
			"Both form a cell plate, but plant cells lack middle lamella.",
			"Both divide by cleavage furrow driven by myosin II and actin.",
		],
		correctOption: 1,
		explanation:
			"In animal cells, cytokinesis occurs via a furrow in the plasma membrane that deepens centripetally (outside to inside). In plant cells (enclosed by an inextensible cell wall), wall formation starts in the centre as a cell plate (precursor of middle lamella) and grows outward (centrifugally) to meet the existing lateral walls.",
	},
	{
		id: 19,
		text: "In some organisms, karyokinesis is not followed by cytokinesis, resulting in a multinucleate condition called a syncytium. A classic example is:",
		options: [
			"Mature sieve tube elements",
			"Mature mammalian erythrocytes",
			"Meristematic cells of onion root tip",
			"Liquid endosperm in coconut",
		],
		correctOption: 3,
		explanation:
			"Liquid endosperm in coconut is a classic NCERT example of a syncytium—a multinucleate condition formed when karyokinesis occurs repeatedly without cytokinesis.",
	},
	{
		id: 20,
		text: "How many sequential mitotic divisions are required to produce $128$ cells from a single diploid somatic cell?",
		options: ["$7$", "$127$", "$64$", "$8$"],
		correctOption: 0,
		explanation:
			"Each round (generation) of mitotic division doubles the number of cells: $2^n = 128 \\implies n = 7$ sequential mitotic divisions. Note: $127$ ($N - 1$) is the total number of individual cell division events, not sequential generations.",
	},
	{
		id: 21,
		text: "What is the total number of individual mitotic cell divisions required for a single cell to give rise to $64$ cells?",
		options: ["$63$", "$7$", "$6$", "$32$"],
		correctOption: 0,
		explanation:
			"Each individual cell division increases the total cell count by $1$. Starting from $1$ cell, reaching $64$ cells requires $64 - 1 = 63$ individual mitotic divisions (over $6$ generations).",
	},
	{
		id: 22,
		text: "During which mitotic stage do the nucleolus, Golgi complex, and endoplasmic reticulum reform?",
		options: ["Prophase", "Metaphase", "Anaphase", "Telophase"],
		correctOption: 3,
		explanation:
			"Telophase is characterized by chromosomal decondensation at opposite poles, reformation of the nuclear envelope around chromosome clusters, and reappearance of the nucleolus, Golgi complex, and ER.",
	},
	{
		id: 23,
		text: "The cell plate formed during plant cytokinesis represents which layer between the walls of two adjacent cells?",
		options: [
			"Primary cell wall",
			"Secondary cell wall",
			"Middle lamella",
			"Plasma membrane",
		],
		correctOption: 2,
		explanation:
			"The cell plate represents the middle lamella (composed largely of calcium and magnesium pectate) between the walls of two adjacent plant cells.",
	},
	{
		id: 24,
		text: "Mitosis is known as equational division because:",
		options: [
			"DNA content becomes half in daughter cells",
			"Karyokinesis and cytokinesis take equal time",
			"The number of chromosomes in the parent and progeny cells is the same",
			"Organelles divide equally into four cells",
		],
		correctOption: 2,
		explanation:
			"Mitosis is termed equational division because the chromosome number in the parent cell and the resulting daughter cells remains identical.",
	},
	{
		id: 25,
		text: "A significant contribution of mitosis in multicellular organisms is restoring the disrupted:",
		options: [
			"Genetic variation through crossing over",
			"Chromosomal ploidy level",
			"Nucleo-cytoplasmic ratio",
			"Endosymbiont copy number",
		],
		correctOption: 2,
		explanation:
			"Cell growth disturbs the ratio between the nucleus and the cytoplasm (nucleo-cytoplasmic ratio). Mitotic division becomes essential to restore this optimal ratio.",
	},
	{
		id: 26,
		text: "Which transition represents the primary restriction/checkpoint in eukaryotic cells where the cell commits to DNA replication and division?",
		options: [
			"$G_1 \\to S$ transition",
			"$M \\to G_0$ transition",
			"Anaphase $\\to$ Telophase transition",
			"Cytokinesis $\\to$ Telophase transition",
		],
		correctOption: 0,
		explanation:
			"The $G_1 \\to S$ transition (restriction point in mammals / START in yeast) is the major regulatory checkpoint where cells assess growth signals, nutrients, and DNA integrity before committing to S phase DNA replication.",
	},
	{
		id: 27,
		text: "Match Column I (Stage) with Column II (Key Event):\nA. Prophase  —  i. Centromeres split; chromatids move to opposite poles\nB. Metaphase — ii. Nucleolus and ER reform\nC. Anaphase  — iii. Chromosomal material condenses to form compact mitotic chromosomes\nD. Telophase — iv. Chromosomes align at the equator; kinetochores attach to spindle",
		options: [
			"A-ii, B-iv, C-i, D-iii",
			"A-iii, B-i, C-iv, D-ii",
			"A-iv, B-iii, C-i, D-ii",
			"A-iii, B-iv, C-i, D-ii",
		],
		correctOption: 3,
		explanation:
			"Prophase involves condensation (iii); Metaphase shows alignment at the equator (iv); Anaphase involves centromere splitting and chromatid separation (i); Telophase involves reformation of nucleolus and ER (ii).",
	},
	{
		id: 28,
		text: "In an actively dividing cell population stained with a fluorescent DNA-binding dye and analysed by flow cytometry, the largest fraction of cells in a typical asynchronous population is found in which phase?",
		options: ["S phase", "$G_1$ phase", "$G_2$ phase", "M phase"],
		correctOption: 1,
		explanation:
			"Because interphase occupies >95% of the cell cycle and $G_1$ is typically the longest phase of interphase, the largest proportion of cells in an asynchronous population exhibits $2C$ DNA content corresponding to $G_1$.",
	},
	{
		id: 29,
		text: "How many of the following statements regarding M phase are correct?\n(a) Compaction of chromosomes begins during prophase.\n(b) Spindle fibres attach to the kinetochores of chromosomes.\n(c) During anaphase, chromatids move to opposite poles.\n(d) During telophase, chromosomes lose their individuality as discrete elements.",
		options: ["One", "Two", "Three", "All four"],
		correctOption: 3,
		explanation:
			"All four statements are exact NCERT descriptions of prophase (a), metaphase (b), anaphase (c), and telophase (d).",
	},
	{
		id: 30,
		text: "A cell fails the $G_2/M$ DNA damage checkpoint and cannot activate M-phase promoting factor (MPF, Cyclin B–Cdk1). What is the immediate consequence?",
		options: [
			"The cell prematurely splits its centromeres.",
			"The cell halts at $G_2$ with $4C$ DNA content to allow DNA repair.",
			"The cell immediately undergoes cytokinesis without karyokinesis.",
			"The cell reverts to $G_1$ with $2C$ DNA content.",
		],
		correctOption: 1,
		explanation:
			"MPF (Cyclin B–Cdk1) drives entry into mitosis. If DNA damage blocks MPF activation at the $G_2/M$ checkpoint, the cell arrests at $G_2$ with already replicated ($4C$) DNA until repair is completed.",
	},
];
