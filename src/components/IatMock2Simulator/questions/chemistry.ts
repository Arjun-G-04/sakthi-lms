import type { Question } from "#/components/CbtSimulator/types";

export const iat2ChemistryQuestions: Question[] = [
	{
		id: 16,
		text: "At $300\\text{ K}$, the vapor pressures of pure liquids $A$ and $B$ are $400\\text{ mmHg}$ and $600\\text{ mmHg}$, respectively. An ideal binary solution is prepared by mixing $A$ and $B$ such that the mole fraction of $A$ in the liquid phase is $0.40$. What is the mole fraction of $A$ in the vapor phase in equilibrium with this solution?",
		options: ["$0.308$", "$0.400$", "$0.462$", "$0.538$"],
		correctOption: 0,
		explanation:
			"By Raoult's law, $p_A = x_A p_A^\\circ = 0.40 \\times 400 = 160\\text{ mmHg}$ and $p_B = x_B p_B^\\circ = 0.60 \\times 600 = 360\\text{ mmHg}$. Total pressure $P_{\\text{total}} = 160 + 360 = 520\\text{ mmHg}$. By Dalton's law, $y_A = \\frac{p_A}{P_{\\text{total}}} = \\frac{160}{520} = \\frac{4}{13} \\approx 0.308$.",
	},
	{
		id: 17,
		text: "An aqueous solution of a weak monobasic acid $\\text{HA}$ ($0.10\\text{ m}$) freezes at $-0.2232^\\circ\\text{C}$. Given $K_f$ for water is $1.86\\text{ K}\\cdot\\text{kg}\\cdot\\text{mol}^{-1}$, the percentage ionization of $\\text{HA}$ in this solution is:",
		options: ["$10\\%$", "$15\\%$", "$20\\%$", "$25\\%$"],
		correctOption: 2,
		explanation:
			"$\\Delta T_f = i K_f m \\implies 0.2232 = i \\times 1.86 \\times 0.10 \\implies i = \\frac{0.2232}{0.186} = 1.20$. For a monobasic acid $\\text{HA} \\rightleftharpoons \\text{H}^+ + \\text{A}^-$, $i = 1 + \\alpha \\implies \\alpha = 0.20 = 20\\%$.",
	},
	{
		id: 18,
		text: "According to Henry's law, at a constant temperature, the solubility of a gas in a liquid is directly proportional to its partial pressure above the liquid. If Henry's law constant $K_H$ for $\\text{N}_2$ in water at $293\\text{ K}$ is $76.48\\text{ kbar}$, and at $303\\text{ K}$ is $88.84\\text{ kbar}$, which statement is correct?",
		options: [
			"Solubility of $\\text{N}_2$ decreases with increasing temperature because $K_H$ increases",
			"Solubility of $\\text{N}_2$ increases with increasing temperature because $K_H$ increases",
			"Dissolution of $\\text{N}_2$ in water is an endothermic process",
			"Aquatic species are more comfortable in warm water than in cold water",
		],
		correctOption: 0,
		explanation:
			"By Henry's law, $p = K_H x$, so $x = p/K_H$. Since $K_H$ increases with temperature, the mole fraction (solubility) $x$ at a given pressure decreases as temperature rises, consistent with gas dissolution being exothermic.",
	},
	{
		id: 19,
		text: "For the Daniell cell $\\text{Zn}(s) | \\text{Zn}^{2+}(0.01\\text{ M}) \\parallel \\text{Cu}^{2+}(1.0\\text{ M}) | \\text{Cu}(s)$ at $298\\text{ K}$, given $E^\\circ_{\\text{cell}} = 1.10\\text{ V}$ and $\\frac{2.303RT}{F} = 0.059\\text{ V}$, the cell potential $E_{\\text{cell}}$ is:",
		options: [
			"$1.041\\text{ V}$",
			"$1.159\\text{ V}$",
			"$1.1295\\text{ V}$",
			"$1.0705\\text{ V}$",
		],
		correctOption: 1,
		explanation:
			"The net cell reaction is $\\text{Zn}(s) + \\text{Cu}^{2+}(aq) \\to \\text{Zn}^{2+}(aq) + \\text{Cu}(s)$ with $n = 2$. By the Nernst equation, $E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{0.059}{2}\\log\\frac{[\\text{Zn}^{2+}]}{[\\text{Cu}^{2+}]} = 1.10 - 0.0295\\log(10^{-2}) = 1.10 + 0.059 = 1.159\\text{ V}$.",
	},
	{
		id: 20,
		text: "The molar conductivities at infinite dilution ($\\Lambda_m^\\circ$) of $\\text{HCl}$, $\\text{NaCl}$, and $\\text{CH}_3\\text{COONa}$ at $298\\text{ K}$ are $426.1$, $126.5$, and $91.0\\text{ S}\\cdot\\text{cm}^2\\cdot\\text{mol}^{-1}$, respectively. What is $\\Lambda_m^\\circ$ for acetic acid ($\\text{CH}_3\\text{COOH}$)?",
		options: [
			"$390.6\\text{ S}\\cdot\\text{cm}^2\\cdot\\text{mol}^{-1}$",
			"$461.6\\text{ S}\\cdot\\text{cm}^2\\cdot\\text{mol}^{-1}$",
			"$208.6\\text{ S}\\cdot\\text{cm}^2\\cdot\\text{mol}^{-1}$",
			"$643.6\\text{ S}\\cdot\\text{cm}^2\\cdot\\text{mol}^{-1}$",
		],
		correctOption: 0,
		explanation:
			"By Kohlrausch's law of independent migration of ions, $\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH}) = \\Lambda_m^\\circ(\\text{CH}_3\\text{COONa}) + \\Lambda_m^\\circ(\\text{HCl}) - \\Lambda_m^\\circ(\\text{NaCl}) = 91.0 + 426.1 - 126.5 = 390.6\\text{ S}\\cdot\\text{cm}^2\\cdot\\text{mol}^{-1}$.",
	},
	{
		id: 21,
		text: "A steady current of $2.0\\text{ A}$ is passed through an aqueous solution of $\\text{CuSO}_4$ for $965\\text{ s}$ using inert platinum electrodes. What mass of copper ($M = 63.5\\text{ g/mol}$) is deposited at the cathode? ($F = 96500\\text{ C/mol}$)",
		options: [
			"$0.3175\\text{ g}$",
			"$0.635\\text{ g}$",
			"$1.270\\text{ g}$",
			"$0.1588\\text{ g}$",
		],
		correctOption: 1,
		explanation:
			"Total charge passed is $Q = I \\cdot t = 2.0 \\times 965 = 1930\\text{ C} = 0.02\\text{ F}$. Since $\\text{Cu}^{2+} + 2e^- \\to \\text{Cu}$, $2\\text{ F}$ deposits $1\\text{ mol}$ ($63.5\\text{ g}$) of $\\text{Cu}$. Thus $0.02\\text{ F}$ deposits $0.01\\text{ mol} = 0.635\\text{ g}$.",
	},
	{
		id: 22,
		text: "For a first-order reaction $A \\to \\text{Products}$, the time required for $75\\%$ completion of the reaction is $40\\text{ min}$. How much time is required for $93.75\\%$ completion of the same reaction?",
		options: [
			"$60\\text{ min}$",
			"$80\\text{ min}$",
			"$100\\text{ min}$",
			"$120\\text{ min}$",
		],
		correctOption: 1,
		explanation:
			"For a first-order reaction, $75\\%$ completion corresponds to $2$ half-lives ($1 \\to 1/2 \\to 1/4$), so $2t_{1/2} = 40\\text{ min} \\implies t_{1/2} = 20\\text{ min}$. $93.75\\%$ completion leaves $6.25\\% = 1/16 = (1/2)^4$ of reactant, which takes $4t_{1/2} = 4 \\times 20 = 80\\text{ min}$.",
	},
	{
		id: 23,
		text: "For the reaction $2\\text{NO}(g) + \\text{Cl}_2(g) \\to 2\\text{NOCl}(g)$, doubling the concentration of $\\text{Cl}_2$ doubles the initial rate, whereas doubling the concentrations of both $\\text{NO}$ and $\\text{Cl}_2$ increases the initial rate by a factor of $8$. The rate law for this reaction is:",
		options: [
			"$\\text{Rate} = k[\\text{NO}][\\text{Cl}_2]$",
			"$\\text{Rate} = k[\\text{NO}]^2[\\text{Cl}_2]$",
			"$\\text{Rate} = k[\\text{NO}][\\text{Cl}_2]^2$",
			"$\\text{Rate} = k[\\text{NO}]^2[\\text{Cl}_2]^2$",
		],
		correctOption: 1,
		explanation:
			"Let $\\text{Rate} = k[\\text{NO}]^m[\\text{Cl}_2]^n$. Doubling $[\\text{Cl}_2]$ doubles the rate, so $2^n = 2 \\implies n = 1$. Doubling both increases rate by $2^m \\cdot 2^1 = 8 \\implies 2^m = 4 \\implies m = 2$. Hence $\\text{Rate} = k[\\text{NO}]^2[\\text{Cl}_2]$.",
	},
	{
		id: 24,
		text: "The rate constant $k$ of a reaction doubles when the temperature is raised from $300\\text{ K}$ to $310\\text{ K}$. Given $R = 8.314\\text{ J}\\cdot\\text{mol}^{-1}\\cdot\\text{K}^{-1}$ and $\\ln 2 = 0.693$, the activation energy $E_a$ of the reaction is approximately:",
		options: [
			"$26.8\\text{ kJ/mol}$",
			"$53.6\\text{ kJ/mol}$",
			"$107.2\\text{ kJ/mol}$",
			"$12.4\\text{ kJ/mol}$",
		],
		correctOption: 1,
		explanation:
			"Using the Arrhenius equation $\\ln\\frac{k_2}{k_1} = \\frac{E_a}{R}\\left(\\frac{T_2 - T_1}{T_1 T_2}\\right)$: $0.693 = \\frac{E_a}{8.314}\\left(\\frac{10}{300 \\times 310}\\right) \\implies E_a = 0.693 \\times 8.314 \\times 9300 \\approx 53,580\\text{ J/mol} \\approx 53.6\\text{ kJ/mol}$.",
	},
	{
		id: 25,
		text: "Which of the following $3d$-series ions exhibits the highest spin-only magnetic moment in aqueous solution?",
		options: [
			"$\\text{Cr}^{3+}$",
			"$\\text{Fe}^{2+}$",
			"$\\text{Mn}^{2+}$",
			"$\\text{Co}^{2+}$",
		],
		correctOption: 2,
		explanation:
			"Spin-only magnetic moment $\\mu = \\sqrt{n(n+2)}\\text{ BM}$ depends on the number of unpaired electrons $n$: $\\text{Cr}^{3+}$ ($3d^3, n=3$), $\\text{Fe}^{2+}$ ($3d^6, n=4$), $\\text{Mn}^{2+}$ ($3d^5, n=5$), $\\text{Co}^{2+}$ ($3d^7, n=3$). $\\text{Mn}^{2+}$ has $n=5$ unpaired electrons, giving $\\mu = \\sqrt{35} \\approx 5.92\\text{ BM}$, the highest among the four.",
	},
	{
		id: 26,
		text: "In an acidic medium, potassium permanganate ($\text{KMnO}_4$) oxidizes oxalate ions ($\\text{C}_2\\text{O}_4^{2-}$) to $\\text{CO}_2$ while itself being reduced to $\\text{Mn}^{2+}$. How many moles of $\\text{C}_2\\text{O}_4^{2-}$ are oxidized by $2\\text{ moles}$ of $\\text{MnO}_4^-$?",
		options: [
			"$2\\text{ mol}$",
			"$5\\text{ mol}$",
			"$4\\text{ mol}$",
			"$10\\text{ mol}$",
		],
		correctOption: 1,
		explanation:
			"The balanced ionic equation is $2\\text{MnO}_4^- + 5\\text{C}_2\\text{O}_4^{2-} + 16\\text{H}^+ \\to 2\\text{Mn}^{2+} + 10\\text{CO}_2 + 8\\text{H}_2\\text{O}$. Thus $2\\text{ moles}$ of $\\text{MnO}_4^-$ oxidize $5\\text{ moles}$ of $\\text{C}_2\\text{O}_4^{2-}$.",
	},
	{
		id: 27,
		text: "Which statement regarding lanthanoids ($4f$-block elements) is INCORRECT?",
		options: [
			"The steady decrease in atomic and ionic radii from $\\text{La}$ to $\\text{Lu}$ is called lanthanoid contraction",
			"$\text{Eu}^{2+}$ acts as a strong reducing agent because $\\text{Eu}$ tends to attain the $+3$ oxidation state",
			"$\text{Ce}^{4+}$ acts as a strong oxidizing agent in aqueous solution",
			"Lanthanoids predominantly exhibit $+2$ as their most stable oxidation state",
		],
		correctOption: 3,
		explanation:
			"The most common and stable oxidation state for all lanthanoids is $+3$, not $+2$. $\\text{Eu}^{2+}$ ($4f^7$) is a strong reducing agent (oxidizes to $+3$) and $\\text{Ce}^{4+}$ ($4f^0$) is a strong oxidizing agent (reduces to $+3$).",
	},
	{
		id: 28,
		text: "The complex $[\\text{Co}(\\text{NH}_3)_5(\\text{NO}_2)]\\text{Cl}_2$ exhibits which type of structural isomerism with $[\\text{Co}(\\text{NH}_3)_5(\\text{ONO})]\\text{Cl}_2$?",
		options: [
			"Ionization isomerism",
			"Coordination isomerism",
			"Linkage isomerism",
			"Hydrate isomerism",
		],
		correctOption: 2,
		explanation:
			"The $\\text{NO}_2^-$ ion is an ambidentate ligand that can coordinate either through the nitrogen atom (nitro, $-\\text{NO}_2$) or through the oxygen atom (nitrito, $-\\text{ONO}$), giving rise to linkage isomerism.",
	},
	{
		id: 29,
		text: "According to Crystal Field Theory, the number of unpaired electrons and the hybridization of the complex ion $[\\text{Ni}(\\text{CN})_4]^{2-}$ are, respectively:",
		options: [
			"$0$ and $dsp^2$ (square planar)",
			"$2$ and $sp^3$ (tetrahedral)",
			"$0$ and $sp^3$ (tetrahedral)",
			"$2$ and $dsp^2$ (square planar)",
		],
		correctOption: 0,
		explanation:
			"In $[\\text{Ni}(\\text{CN})_4]^{2-}$, nickel is in the $+2$ oxidation state ($3d^8$). Because $\\text{CN}^-$ is a strong-field ligand, all $8$ $d$-electrons pair up into four $3d$ orbitals, vacating one $3d$ orbital for $dsp^2$ hybridization (square planar geometry), leaving $0$ unpaired electrons.",
	},
	{
		id: 30,
		text: "What is the correct IUPAC name of the coordination compound $\\text{K}_3[\\text{Fe}(\\text{C}_2\\text{O}_4)_3]$?",
		options: [
			"Potassium trioxalatoferrate(III)",
			"Tripotassium trioxalatoiron(III)",
			"Potassium tris(oxalato)ferrate(II)",
			"Potassium trioxalatoferrate(II)",
		],
		correctOption: 0,
		explanation:
			"The cation is potassium ($3 \\times +1 = +3$), so the anionic complex $[\\text{Fe}(\\text{C}_2\\text{O}_4)_3]^{3-}$ has iron in the $+3$ oxidation state ($x + 3(-2) = -3 \\implies x = +3$). The anionic metal takes the '-ate' suffix (ferrate), giving Potassium trioxalatoferrate(III).",
	},
];
