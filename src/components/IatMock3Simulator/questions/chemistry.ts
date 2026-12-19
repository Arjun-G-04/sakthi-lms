import type { Question } from "#/components/CbtSimulator/types";

export const iat3ChemistryQuestions: Question[] = [
	{
		id: 16,
		text: "An aqueous solution containing $0.1\\text{ molal}$ $\\text{K}_4[\\text{Fe(CN)}_6]$ is $50\\%$ dissociated in water. If the molal freezing-point depression constant of water is $K_f = 1.86\\text{ K}\\cdot\\text{kg}\\cdot\\text{mol}^{-1}$, what is the freezing point of the solution?",
		options: [
			"$-0.186^\\circ\\text{C}$",
			"$-0.558^\\circ\\text{C}$",
			"$-0.930^\\circ\\text{C}$",
			"$-0.372^\\circ\\text{C}$",
		],
		correctOption: 1,
		explanation:
			"$\\text{K}_4[\\text{Fe(CN)}_6]$ dissociates into $n = 5$ ions ($4\\text{K}^+ + [\\text{Fe(CN)}_6]^{4-}$). With degree of dissociation $\\alpha = 0.5$, the van 't Hoff factor is $i = 1 + (n - 1)\\alpha = 1 + 4(0.5) = 3$. Then $\\Delta T_f = i K_f m = 3 \\times 1.86 \\times 0.1 = 0.558\\text{ K}$. Thus the freezing point is $-0.558^\\circ\\text{C}$.",
	},
	{
		id: 17,
		text: "Two volatile liquids $A$ and $B$ form a non-ideal solution with vapour pressures of pure components $P_A^\\circ = 400\\text{ mmHg}$ and $P_B^\\circ = 600\\text{ mmHg}$ at $298\\text{ K}$. An equimolar mixture of $A$ and $B$ shows a total vapour pressure of $460\\text{ mmHg}$ at $298\\text{ K}$. Which statement is true for this mixture?",
		options: [
			"It shows positive deviation from Raoult's law and $\\Delta H_{\\text{mix}} > 0$",
			"It behaves ideally and $\\Delta V_{\\text{mix}} = 0$",
			"It shows negative deviation from Raoult's law and $\\Delta H_{\\text{mix}} < 0$",
			"It forms a minimum-boiling azeotrope",
		],
		correctOption: 2,
		explanation:
			"For an ideal equimolar mixture ($x_A = x_B = 0.5$), the expected total vapour pressure is $P_{\\text{ideal}} = 0.5(400) + 0.5(600) = 500\\text{ mmHg}$. Since the observed pressure ($460\\text{ mmHg}$) is lower than $500\\text{ mmHg}$, the solution exhibits negative deviation from Raoult's law, implying stronger $A$–$B$ interactions, $\\Delta H_{\\text{mix}} < 0$, and $\\Delta V_{\\text{mix}} < 0$.",
	},
	{
		id: 18,
		text: "For the galvanic cell $\\text{Zn(s)} \\mid \\text{Zn}^{2+}(0.01\\text{ M}) \\parallel \\text{Cu}^{2+}(1.0\\text{ M}) \\mid \\text{Cu(s)}$, the standard cell potential is $E^\\circ_{\\text{cell}} = 1.10\\text{ V}$ at $298\\text{ K}$. Taking $\\frac{2.303RT}{F} = 0.06\\text{ V}$, what is the cell emf $E_{\\text{cell}}$?",
		options: [
			"$1.04\\text{ V}$",
			"$1.10\\text{ V}$",
			"$1.16\\text{ V}$",
			"$1.22\\text{ V}$",
		],
		correctOption: 2,
		explanation:
			"The cell reaction is $\\text{Zn} + \\text{Cu}^{2+} \\to \\text{Zn}^{2+} + \\text{Cu}$ with $n = 2$. By the Nernst equation, $E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{0.06}{2}\\log_{10}\\frac{[\\text{Zn}^{2+}]}{[\\text{Cu}^{2+}]} = 1.10 - 0.03\\log_{10}\\left(\\frac{0.01}{1.0}\\right) = 1.10 - 0.03(-2) = 1.16\\text{ V}$.",
	},
	{
		id: 19,
		text: "The limiting molar conductivities $\\Lambda_m^\\circ$ of $\\text{NaCl}$, $\\text{HCl}$, and $\\text{CH}_3\\text{COONa}$ at $298\\text{ K}$ are $126.4$, $425.9$, and $91.0\\text{ S}\\cdot\\text{cm}^2\\cdot\\text{mol}^{-1}$, respectively. What is $\\Lambda_m^\\circ$ for acetic acid ($\\text{CH}_3\\text{COOH}$)?",
		options: [
			"$390.5\\text{ S}\\cdot\\text{cm}^2\\cdot\\text{mol}^{-1}$",
			"$551.3\\text{ S}\\cdot\\text{cm}^2\\cdot\\text{mol}^{-1}$",
			"$208.5\\text{ S}\\cdot\\text{cm}^2\\cdot\\text{mol}^{-1}$",
			"$461.3\\text{ S}\\cdot\\text{cm}^2\\cdot\\text{mol}^{-1}$",
		],
		correctOption: 0,
		explanation:
			"By Kohlrausch's law of independent migration of ions: $\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH}) = \\Lambda_m^\\circ(\\text{CH}_3\\text{COONa}) + \\Lambda_m^\\circ(\\text{HCl}) - \\Lambda_m^\\circ(\\text{NaCl}) = 91.0 + 425.9 - 126.4 = 390.5\\text{ S}\\cdot\\text{cm}^2\\cdot\\text{mol}^{-1}$.",
	},
	{
		id: 20,
		text: "A first-order gas-phase decomposition $A(g) \\to B(g) + C(g)$ starts with pure $A$ at initial pressure $P_0 = 200\\text{ mmHg}$. After $20\\text{ min}$, the total pressure of the system reaches $350\\text{ mmHg}$. What is the half-life of the reaction?",
		options: [
			"$5\\text{ min}$",
			"$20\\text{ min}$",
			"$15\\text{ min}$",
			"$10\\text{ min}$",
		],
		correctOption: 3,
		explanation:
			"Let the decrease in pressure of $A$ be $x$. Then $P_A = P_0 - x$, $P_B = x$, $P_C = x$, so $P_{\\text{total}} = P_0 + x = 350\\text{ mmHg} \\implies x = 150\\text{ mmHg}$. Thus $P_A = 200 - 150 = 50\\text{ mmHg} = \\frac{P_0}{4}$. Since $A$ drops to one-fourth of its initial amount in $2$ half-lives, $2t_{1/2} = 20\\text{ min} \\implies t_{1/2} = 10\\text{ min}$.",
	},
	{
		id: 21,
		text: "Which of the following statements about lanthanoids and transition elements is INCORRECT?",
		options: [
			"$\\text{Zr}$ and $\\text{Hf}$ have nearly identical atomic radii due to lanthanoid contraction.",
			"The spin-only magnetic moment of $\\text{Mn}^{2+}$ ($Z = 25$) is higher than that of $\\text{Fe}^{2+}$ ($Z = 26$).",
			"$\\text{Cu}^+$ ions are diamagnetic and colourless in aqueous solution, though unstable against disproportionation.",
			"The most common stable oxidation state of actinoids is strictly $+3$, identical in range to lanthanoids.",
		],
		correctOption: 3,
		explanation:
			"Unlike lanthanoids (which predominantly exhibit $+3$ with occasional $+2/+4$), actinoids show a much wider range of oxidation states (up to $+7$ in $\\text{Np}$ and $\\text{Pu}$) because the $5f$, $6d$, and $7s$ subshells have comparable energies. Statements A, B ($5$ vs $4$ unpaired electrons), and C are all correct.",
	},
	{
		id: 22,
		text: "The spin-only magnetic moment of a complex $[\\text{FeF}_6]^{3-}$ is approximately $5.92\\text{ BM}$, whereas that of $[\\text{Fe(CN)}_6]^{3-}$ is approximately $1.73\\text{ BM}$. Which statement correctly describes the hybridization and crystal field stabilization energy (CFSE, ignoring pairing energy) of $[\\text{Fe(CN)}_6]^{3-}$?",
		options: [
			"$d^2sp^3$, $\\text{CFSE} = -2.0\\,\\Delta_o$",
			"$sp^3d^2$, $\\text{CFSE} = 0$",
			"$d^2sp^3$, $\\text{CFSE} = -2.4\\,\\Delta_o$",
			"$sp^3d^2$, $\\text{CFSE} = -0.4\\,\\Delta_o$",
		],
		correctOption: 0,
		explanation:
			"$\\text{Fe}^{3+}$ is a $d^5$ ion. With strong-field ligand $\\text{CN}^-$, it forms a low-spin inner-orbital complex ($d^2sp^3$ hybridization) with configuration $t_{2g}^5 e_g^0$ ($1$ unpaired electron, $\\mu = \\sqrt{3} \\approx 1.73\\text{ BM}$). Ignoring pairing energy, $\\text{CFSE} = 5(-0.4\\,\\Delta_o) + 0(0.6\\,\\Delta_o) = -2.0\\,\\Delta_o$.",
	},
	{
		id: 23,
		text: "How many geometrical isomers are possible for the square planar complex $[\\text{Pt(NH}_3)(\\text{py})(\\text{Cl})(\\text{Br})]$ (where $\\text{py} =$ pyridine), and is it optically active?",
		options: [
			"$2$ geometrical isomers; optically active",
			"$3$ geometrical isomers; optically active",
			"$3$ geometrical isomers; optically inactive",
			"$4$ geometrical isomers; optically inactive",
		],
		correctOption: 2,
		explanation:
			"An $[Mabcd]$ square planar complex has $3$ geometrical isomers (fix one ligand $a$, and any one of $b$, $c$, or $d$ can be placed trans to it). Because the molecular plane itself is a plane of symmetry, all three square planar isomers are optically inactive.",
	},
	{
		id: 24,
		text: "Arrange the following alkyl halides in INCREASING order of their reactivity towards an $S_N2$ reaction: (I) $\\text{CH}_3\\text{Br}$, (II) $(\\text{CH}_3)_2\\text{CHBr}$, (III) $(\\text{CH}_3)_3\\text{CBr}$, (IV) $\\text{CH}_3\\text{CH}_2\\text{Br}$.",
		options: [
			"III $<$ II $<$ IV $<$ I",
			"I $<$ IV $<$ II $<$ III",
			"III $<$ IV $<$ II $<$ I",
			"II $<$ III $<$ IV $<$ I",
		],
		correctOption: 0,
		explanation:
			"$S_N2$ reactivity is governed by steric hindrance at the electrophilic carbon undergoing backside attack. Reactivity decreases in the order: methyl $>$ $1^\\circ$ $>$ $2^\\circ$ $>$ $3^\\circ$. Thus the increasing order is III ($3^\\circ$) $<$ II ($2^\\circ$) $<$ IV ($1^\\circ$) $<$ I (methyl).",
	},
	{
		id: 25,
		text: "When phenol is treated with chloroform ($\\text{CHCl}_3$) and aqueous $\\text{NaOH}$ at $340\\text{ K}$ followed by acidification, the major organic product is salicylaldehyde (Reimer–Tiemann reaction). What is the active electrophile in this reaction?",
		options: [
			"$\\text{CCl}_3^-$",
			"$\\text{HCOO}^-$",
			"$\\text{CHCl}_2^+$",
			"$:\\text{CCl}_2$ (dichlorocarbene)",
		],
		correctOption: 3,
		explanation:
			"In the Reimer–Tiemann reaction, $\\text{OH}^-$ deprotonates $\\text{CHCl}_3$ to form $\\text{CCl}_3^-$, which loses a $\\text{Cl}^-$ ion to generate the neutral, electron-deficient electrophile dichlorocarbene ($:\\text{CCl}_2$). This attacks the ortho position of the phenoxide ion.",
	},
	{
		id: 26,
		text: "Which of the following aldehydes will NOT undergo an aldol condensation reaction in the presence of dilute $\\text{NaOH}$, and will instead undergo the Cannizzaro reaction with concentrated $\\text{NaOH}$?",
		options: [
			"Ethanal ($\\text{CH}_3\\text{CHO}$)",
			"Propanal ($\\text{CH}_3\\text{CH}_2\\text{CHO}$)",
			"2,2-Dimethylpropanal ($(\\text{CH}_3)_3\\text{CCHO}$)",
			"Butanal ($\\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CHO}$)",
		],
		correctOption: 2,
		explanation:
			"Aldol condensation requires at least one $\\alpha$-hydrogen atom. 2,2-Dimethylpropanal (pivalaldehyde, $(\\text{CH}_3)_3\\text{CCHO}$) has no $\\alpha$-hydrogen atom, so it cannot form an enolate for aldol condensation and instead undergoes disproportionation (Cannizzaro reaction) in concentrated $\\text{NaOH}$.",
	},
	{
		id: 27,
		text: "Arrange the following carboxylic acids in DECREASING order of their acid strength ($K_a$): (I) $\\text{CH}_3\\text{COOH}$, (II) $\\text{FCH}_2\\text{COOH}$, (III) $\\text{ClCH}_2\\text{COOH}$, (IV) $\\text{NO}_2\\text{CH}_2\\text{COOH}$.",
		options: [
			"IV $>$ II $>$ III $>$ I",
			"II $>$ IV $>$ III $>$ I",
			"IV $>$ III $>$ II $>$ I",
			"III $>$ II $>$ IV $>$ I",
		],
		correctOption: 0,
		explanation:
			"Electron-withdrawing groups ($-I$ effect) stabilize the conjugate carboxylate anion and increase acidity. The $-I$ strength follows $\\text{-NO}_2 > \\text{-F} > \\text{-Cl} > \\text{-H}$. Therefore, acid strength decreases as IV $>$ II $>$ III $>$ I.",
	},
	{
		id: 28,
		text: "Which of the following statements regarding the basicity of amines in AQUEOUS solution is correct?",
		options: [
			"$(\\text{CH}_3)_3\\text{N} > (\\text{CH}_3)_2\\text{NH} > \\text{CH}_3\\text{NH}_2 > \\text{NH}_3$",
			"$(\\text{CH}_3)_2\\text{NH} > \\text{CH}_3\\text{NH}_2 > (\\text{CH}_3)_3\\text{N} > \\text{NH}_3$",
			"$\\text{CH}_3\\text{NH}_2 > (\\text{CH}_3)_2\\text{NH} > (\\text{CH}_3)_3\\text{N} > \\text{NH}_3$",
			"$(\\text{C}_2\\text{H}_5)_2\\text{NH} > \\text{C}_2\\text{H}_5\\text{NH}_2 > (\\text{C}_2\\text{H}_5)_3\\text{N} > \\text{NH}_3$",
		],
		correctOption: 1,
		explanation:
			"In aqueous solution, amine basicity depends on a balance of inductive ($+I$), solvation (H-bonding), and steric effects. For methyl amines, the order is $(\\text{CH}_3)_2\\text{NH} > \\text{CH}_3\\text{NH}_2 > (\\text{CH}_3)_3\\text{N} > \\text{NH}_3$. (For ethyl amines, $(\\text{C}_2\\text{H}_5)_2\\text{NH} > (\\text{C}_2\\text{H}_5)_3\\text{N} > \\text{C}_2\\text{H}_5\\text{NH}_2 > \\text{NH}_3$.)",
	},
	{
		id: 29,
		text: "Aniline is first treated with $\\text{NaNO}_2 + \\text{HCl}$ at $0\\text{–}5^\\circ\\text{C}$ to form product $P$. Product $P$ is then treated with $\\text{CuCN/KCN}$ to give $Q$, which upon complete acid hydrolysis gives $R$. What is $R$?",
		options: ["Benzamide", "Benzoic acid", "Phenylacetic acid", "Phenol"],
		correctOption: 1,
		explanation:
			"Diazotization of aniline gives benzenediazonium chloride ($P = \\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-$). Sandmeyer reaction with $\\text{CuCN/KCN}$ yields benzonitrile ($Q = \\text{C}_6\\text{H}_5\\text{CN}$). Complete acidic hydrolysis of the nitrile converts $-\\text{CN}$ to $-\\text{COOH}$, yielding benzoic acid ($R = \\text{C}_6\\text{H}_5\\text{COOH}$).",
	},
	{
		id: 30,
		text: "Which of the following statements about carbohydrates and nucleic acids is FALSE?",
		options: [
			"Sucrose is a non-reducing sugar because both anomeric carbons (C1 of $\\alpha$-D-glucose and C2 of $\\beta$-D-fructose) are involved in the glycosidic linkage.",
			"Mutarotation occurs in D-glucose due to equilibration between $\\alpha$- and $\\beta$-anomers through the open-chain aldehyde form.",
			"In DNA, the two strands are held together by hydrogen bonds: two between A and T, and three between G and C.",
			"Cellulose is a branched polymer of $\\alpha$-D-glucose joined by $\\alpha(1\\to 4)$ and $\\alpha(1\\to 6)$ glycosidic linkages.",
		],
		correctOption: 3,
		explanation:
			"Cellulose is a linear, unbranched polysaccharide of $\\beta$-D-glucose units linked by $\\beta(1\\to 4)$ glycosidic bonds. It is amylopectin (in starch) and glycogen that are branched polymers of $\\alpha$-D-glucose with $\\alpha(1\\to 4)$ and $\\alpha(1\\to 6)$ linkages.",
	},
];
