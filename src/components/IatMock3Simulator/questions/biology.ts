import type { Question } from "#/components/CbtSimulator/types";

export const iat3BiologyQuestions: Question[] = [
	{
		id: 46,
		text: "In a flowering plant species, a tetraploid ($4n$) female plant is crossed with a diploid ($2n$) male plant. What will be the ploidy levels of the embryo and the primary endosperm nucleus (PEN), respectively, following double fertilization?",
		options: [
			"Embryo: $3n$; PEN: $5n$",
			"Embryo: $3n$; PEN: $4n$",
			"Embryo: $2n$; PEN: $5n$",
			"Embryo: $4n$; PEN: $6n$",
		],
		correctOption: 0,
		explanation:
			"The tetraploid ($4n$) female produces diploid ($2n$) gametes (egg cell and two polar nuclei, each $2n$). The diploid ($2n$) male produces haploid ($n$) male gametes. Syngamy (egg $2n$ + male gamete $n$) yields a triploid ($3n$) embryo. Triple fusion (two polar nuclei $2n + 2n$ + male gamete $n$) yields a pentaploid ($5n$) primary endosperm nucleus.",
	},
	{
		id: 47,
		text: "Which of the following statements about the human menstrual cycle and gametogenesis is correct?",
		options: [
			"The surge in progesterone immediately triggers ovulation on day 14 of a 28-day cycle.",
			"The corpus luteum secretes large amounts of progesterone, which is essential for maintaining the endometrium.",
			"Spermiogenesis refers to the release of mature sperms from the seminiferous tubules into the lumen.",
			"During oogenesis, the second meiotic division is completed inside the Graafian follicle just before ovulation.",
		],
		correctOption: 1,
		explanation:
			"Following ovulation, the ruptured Graafian follicle transforms into the corpus luteum, which secretes progesterone to maintain the secretory phase of the endometrium. Ovulation is triggered by the LH surge (not progesterone); release of sperms from seminiferous tubules is spermiation; and meiosis II of the secondary oocyte completes only upon entry of a sperm.",
	},
	{
		id: 48,
		text: "Which contraceptive method works primarily by releasing copper ions that suppress sperm motility and fertilizing capacity, without suppressing ovulation?",
		options: [
			"Combined oral contraceptive pills (estrogen + progestogen)",
			"Saheli (centchroman)",
			"Multiload 375 (copper-releasing IUD)",
			"Progestogen-only implants",
		],
		correctOption: 2,
		explanation:
			"Copper-releasing intrauterine devices (IUDs) such as CuT, Cu7, and Multiload 375 increase phagocytosis of sperms within the uterus and release $\\text{Cu}^{2+}$ ions that suppress sperm motility and fertilizing capacity.",
	},
	{
		id: 49,
		text: "A diploid organism is heterozygous for two linked genes ($A$ and $B$) in cis configuration ($AB/ab$). When test-crossed with a homozygous recessive individual ($ab/ab$), the progeny obtained are: $AB/ab = 415$, $ab/ab = 405$, $Ab/ab = 92$, $aB/ab = 88$. What is the genetic map distance between genes $A$ and $B$?",
		options: [
			"$9\\text{ cM}$",
			"$41\\text{ cM}$",
			"$22\\text{ cM}$",
			"$18\\text{ cM}$",
		],
		correctOption: 3,
		explanation:
			"Total progeny = $415 + 405 + 92 + 88 = 1000$. The recombinant phenotypes are $Ab/ab$ and $aB/ab$, totaling $92 + 88 = 180$. Recombination frequency $= \\frac{180}{1000} \\times 100\\% = 18\\%$, which corresponds to a map distance of $18\\text{ cM}$ (map units).",
	},
	{
		id: 50,
		text: "A phenotypically normal couple has a colour-blind son. Given that red–green colour blindness is an X-linked recessive trait, what is the probability that their NEXT child will be a colour-blind daughter?",
		options: ["$0$", "$\\frac{1}{4}$", "$\\frac{1}{2}$", "$\\frac{1}{8}$"],
		correctOption: 0,
		explanation:
			"Since the father is phenotypically normal ($X^C Y$) and the mother must be a carrier ($X^C X^c$) to have a colour-blind son ($X^c Y$), every daughter receives a normal $X^C$ allele from her father. Therefore, no daughter can be colour-blind; the probability is $0$.",
	},
	{
		id: 51,
		text: "In a double-stranded DNA molecule, $22\\%$ of the nitrogenous bases are cytosine ($C$). According to Chargaff's rules, what percentage of the bases are adenine ($A$)?",
		options: ["$22\\%$", "$28\\%$", "$44\\%$", "$56\\%$"],
		correctOption: 1,
		explanation:
			"By Chargaff's rules for dsDNA, $[C] = [G] = 22\\%$, so $[C] + [G] = 44\\%$. The remaining $100\\% - 44\\% = 56\\%$ consists equally of adenine and thymine ($[A] = [T]$), giving $[A] = 28\\%$.",
	},
	{
		id: 52,
		text: "In the lac operon of Escherichia coli, what happens when a mutation renders the lacI gene unable to produce a functional repressor protein, and the bacterium is grown in a medium completely lacking lactose?",
		options: [
			"Transcription of lacZ, lacY, and lacA is permanently blocked.",
			"Only lacZ is transcribed while lacY and lacA remain silent.",
			"Structural genes lacZ, lacY, and lacA are transcribed constitutively (continuously).",
			"Allolactose binds to the operator directly to turn off transcription.",
		],
		correctOption: 2,
		explanation:
			"The lacI gene encodes the repressor protein that normally binds the operator in the absence of lactose to block RNA polymerase. If the repressor is non-functional, the operator remains unoccupied even without lactose, causing constitutive transcription of the structural genes (lacZ, lacY, lacA).",
	},
	{
		id: 53,
		text: "A large, randomly mating population is in Hardy–Weinberg equilibrium for a single locus with two alleles ($A$ and $a$). If $16\\%$ of the population exhibits the homozygous recessive phenotype ($aa$), what percentage of the population is heterozygous ($Aa$)?",
		options: ["$24\\%$", "$36\\%$", "$60\\%$", "$48\\%$"],
		correctOption: 3,
		explanation:
			"Given $q^2 = 0.16$, the recessive allele frequency is $q = \\sqrt{0.16} = 0.4$. Thus the dominant allele frequency is $p = 1 - q = 0.6$. The frequency of heterozygotes ($Aa$) is $2pq = 2(0.6)(0.4) = 0.48$, or $48\\%$.",
	},
	{
		id: 54,
		text: "Which class of immunoglobulins is predominantly found in colostrum (the yellowish milk secreted during the initial days of lactation) and provides passive immunity to the newborn?",
		options: [
			"$\\text{IgG}$",
			"$\\text{IgA}$",
			"$\\text{IgE}$",
			"$\\text{IgM}$",
		],
		correctOption: 1,
		explanation:
			"Colostrum is rich in $\\text{IgA}$ antibodies, which protect the infant's mucosal surfaces and confer naturally acquired passive immunity. ($\\text{IgG}$ crosses the placenta; $\\text{IgE}$ mediates allergic reactions; $\\text{IgM}$ is the first antibody produced in a primary response.)",
	},
	{
		id: 55,
		text: "During secondary (biological) treatment of municipal sewage, vigorous aeration of effluent leads to the formation of microbial flocs and a substantial reduction in Biochemical Oxygen Demand (BOD). What does a low BOD value indicate about the treated water?",
		options: [
			"High concentration of dissolved organic matter and high polluting potential",
			"High rate of oxygen consumption by aerobic microbes",
			"Complete absence of anaerobic methanogens in the sludge digester",
			"Low concentration of organic matter and low polluting potential",
		],
		correctOption: 3,
		explanation:
			"BOD measures the amount of oxygen required by aerobic bacteria to oxidize organic matter present in one litre of water. As microbial flocs consume organic matter, BOD drops, indicating reduced organic pollution.",
	},
	{
		id: 56,
		text: "In molecular cloning using the plasmid vector pBR322, a foreign DNA fragment is inserted into the BamHI restriction site located within the tetracycline resistance gene ($\\text{tet}^R$). Recombinant colonies containing the insert will display which antibiotic-resistance phenotype?",
		options: [
			"Ampicillin-resistant, tetracycline-resistant",
			"Ampicillin-sensitive, tetracycline-resistant",
			"Ampicillin-resistant, tetracycline-sensitive",
			"Ampicillin-sensitive, tetracycline-sensitive",
		],
		correctOption: 2,
		explanation:
			"Insertion of foreign DNA into the BamHI site causes insertional inactivation of the $\\text{tet}^R$ gene while leaving the ampicillin resistance gene ($\\text{amp}^R$) intact. Therefore, recombinants grow on ampicillin-containing media but fail to grow on tetracycline-containing media.",
	},
	{
		id: 57,
		text: "The cry protein encoded by the genes cryIAc and cryIIAb protects transgenic cotton (Bt cotton) specifically against which pest, and why is the protoxin harmless to the plant?",
		options: [
			"Corn borer; activated only by acidic pH in the insect midgut",
			"Cotton bollworms; activated only by alkaline pH in the insect midgut",
			"Meloidogyne incognita; silenced by RNA interference in the roots",
			"Aphids; degraded by plant proteases in the phloem sap",
		],
		correctOption: 1,
		explanation:
			"cryIAc and cryIIAb control cotton bollworms (while cryIAb controls corn borer). The Bt toxin exists as an inactive protoxin and is converted into its active form by the alkaline pH of the insect midgut, creating pores in epithelial cells.",
	},
	{
		id: 58,
		text: "In the Verhulst–Pearl logistic growth model described by $\\frac{dN}{dt} = rN\\left(\\frac{K - N}{K}\\right)$, at what population size $N$ is the absolute growth rate $\\frac{dN}{dt}$ maximized?",
		options: ["$N = 0$", "$N = \\frac{K}{4}$", "$N = K$", "$N = \\frac{K}{2}$"],
		correctOption: 3,
		explanation:
			"$f(N) = rN\\left(1 - \\frac{N}{K}\\right)$ is a downward-opening parabola with roots at $N = 0$ and $N = K$. Differentiating with respect to $N$ and setting to zero gives $r\\left(1 - \\frac{2N}{K}\\right) = 0 \\implies N = \\frac{K}{2}$, the inflection point of the sigmoid curve.",
	},
	{
		id: 59,
		text: "If $20{,}000\\text{ J}$ of solar energy is captured by the primary producers (grasses) as gross chemical energy transferred into the grazing food chain (assuming $20{,}000\\text{ J}$ is stored in producers), how much energy is available to the tertiary consumers (fourth trophic level) according to Lindeman's $10\\%$ law?",
		options: [
			"$2000\\text{ J}$",
			"$200\\text{ J}$",
			"$20\\text{ J}$",
			"$2\\text{ J}$",
		],
		correctOption: 2,
		explanation:
			"Applying the $10\\%$ energy transfer law across trophic levels: Producers ($T_1$) $= 20{,}000\\text{ J}$ $\\to$ Primary consumers ($T_2$) $= 2000\\text{ J}$ $\\to$ Secondary consumers ($T_3$) $= 200\\text{ J}$ $\\to$ Tertiary consumers ($T_4$) $= 20\\text{ J}$.",
	},
	{
		id: 60,
		text: "In Alexander von Humboldt's species–area relationship $\\log S = \\log C + Z\\log A$, what is the typical range of the regression coefficient (slope) $Z$ for most taxonomic groups across small-to-regional areas, and how does it change for frugivorous birds and mammals in tropical forests of different continents?",
		options: [
			"Typically $0.1$–$0.2$; rises to about $1.15$ across entire continents",
			"Typically $0.6$–$1.2$; drops to about $0.15$ across entire continents",
			"Typically $1.0$–$1.5$; remains unchanged across entire continents",
			"Typically $0.01$–$0.05$; rises to about $0.5$ across entire continents",
		],
		correctOption: 0,
		explanation:
			"Ecologists observe that $Z$ generally lies in the range $0.1$ to $0.2$ regardless of taxonomic group or region when sampling smaller areas. However, when analyzing very large areas like entire continents (e.g. frugivorous birds and mammals in tropical forests), the slope is much steeper, around $1.15$ (range $0.6$–$1.2$).",
	},
];
