import type { Question } from "#/components/CbtSimulator/types";

export const iat3PhysicsQuestions: Question[] = [
	{
		id: 1,
		text: "A solid non-conducting sphere of radius $R$ has a non-uniform volume charge density $\\rho(r) = \\rho_0\\left(1 - \\frac{r}{R}\\right)$ for $0 \\le r \\le R$, where $\\rho_0$ is a positive constant. At what distance $r$ ($0 < r < R$) from the centre is the magnitude of the electric field maximum?",
		options: [
			"$\\frac{R}{2}$",
			"$\\frac{2R}{3}$",
			"$\\frac{3R}{4}$",
			"$\\frac{R}{3}$",
		],
		correctOption: 1,
		explanation:
			"By Gauss's law, the enclosed charge within radius $r$ is $q(r) = \\int_0^r \\rho_0\\left(1 - \\frac{r'}{R}\\right) 4\\pi r'^2\\,dr' = 4\\pi\\rho_0\\left(\\frac{r^3}{3} - \\frac{r^4}{4R}\\right)$. Thus $E(r) = \\frac{q(r)}{4\\pi\\varepsilon_0 r^2} = \\frac{\\rho_0}{\\varepsilon_0}\\left(\\frac{r}{3} - \\frac{r^2}{4R}\\right)$. Setting $\\frac{dE}{dr} = 0$ gives $\\frac{1}{3} - \\frac{r}{2R} = 0 \\implies r = \\frac{2R}{3}$. Since $\\frac{d^2E}{dr^2} = -\\frac{\\rho_0}{2\\varepsilon_0 R} < 0$, this is a maximum.",
	},
	{
		id: 2,
		text: "A parallel-plate capacitor of capacitance $C$ is charged to a potential difference $V$ and then disconnected from the battery. A dielectric slab of dielectric constant $K = 4$ and thickness equal to half the plate separation ($d/2$) is now inserted parallel to the plates. What is the ratio of the final electrostatic energy $U_f$ to the initial energy $U_i$?",
		options: [
			"$\\frac{5}{8}$",
			"$\\frac{8}{5}$",
			"$\\frac{1}{4}$",
			"$\\frac{3}{4}$",
		],
		correctOption: 0,
		explanation:
			"With the battery disconnected, charge $Q = CV$ remains constant. The new capacitance is $C_f = \\frac{\\varepsilon_0 A}{d - t + t/K} = \\frac{\\varepsilon_0 A}{d/2 + d/8} = \\frac{8}{5}\\frac{\\varepsilon_0 A}{d} = \\frac{8}{5}C$. Since $U = \\frac{Q^2}{2C}$, we have $\\frac{U_f}{U_i} = \\frac{C}{C_f} = \\frac{5}{8}$.",
	},
	{
		id: 3,
		text: "In a circuit, a battery of emf $\\varepsilon = 12\\text{ V}$ and internal resistance $r = 2\\,\\Omega$ is connected across a variable external resistor $R$. When $R$ is set to $R_1$, the power dissipated in $R$ is the same as when $R$ is set to $R_2 = 8\\,\\Omega$. What is the value of $R_1$ and the power dissipated in either case?",
		options: [
			"$R_1 = 0.5\\,\\Omega,\\; P = 14.4\\text{ W}$",
			"$R_1 = 1\\,\\Omega,\\; P = 16\\text{ W}$",
			"$R_1 = 2\\,\\Omega,\\; P = 18\\text{ W}$",
			"$R_1 = 0.5\\,\\Omega,\\; P = 11.52\\text{ W}$",
		],
		correctOption: 3,
		explanation:
			"For the same power $P$ dissipated at two load resistances $R_1$ and $R_2$, we have $\\frac{R_1}{(R_1+r)^2} = \\frac{R_2}{(R_2+r)^2}$, which simplifies to $R_1 R_2 = r^2$. Thus $R_1 = \\frac{r^2}{R_2} = \\frac{4}{8} = 0.5\\,\\Omega$. The power dissipated is $P = \\frac{\\varepsilon^2 R_2}{(R_2+r)^2} = \\frac{144 \\times 8}{10^2} = \\frac{1152}{100} = 11.52\\text{ W}$.",
	},
	{
		id: 4,
		text: "A particle of charge $q$ and mass $m$ is projected with velocity $\\vec{v} = v_0\\hat{i} + v_0\\hat{k}$ into a uniform magnetic field $\\vec{B} = B_0\\hat{k}$. Neglecting gravity, what is the pitch of the resulting helical path?",
		options: [
			"$\\frac{\\pi m v_0}{q B_0}$",
			"$\\frac{2\\sqrt{2}\\pi m v_0}{q B_0}$",
			"$\\frac{2\\pi m v_0}{q B_0}$",
			"$\\frac{4\\pi m v_0}{q B_0}$",
		],
		correctOption: 2,
		explanation:
			"The component of velocity parallel to $\\vec{B}$ is $v_{\\parallel} = v_0$ (along $\\hat{k}$), and the perpendicular component is $v_{\\perp} = v_0$ (along $\\hat{i}$). The cyclotron time period is $T = \\frac{2\\pi m}{q B_0}$. Therefore, the pitch is $p = v_{\\parallel} T = \\frac{2\\pi m v_0}{q B_0}$.",
	},
	{
		id: 5,
		text: "Which of the following correctly describes the magnetic susceptibility $\\chi$ of a diamagnetic material at temperature $T$?",
		options: [
			"$\\chi > 0$ and $\\chi \\propto \\frac{1}{T}$",
			"$\\chi \\gg 1$ and exhibits hysteresis",
			"$-1 \\le \\chi < 0$ and is practically independent of $T$",
			"$0 < \\chi \\ll 1$ and is independent of $T$",
		],
		correctOption: 2,
		explanation:
			"Diamagnetic substances are weakly repelled by magnetic fields, so their magnetic susceptibility is small and negative ($-1 \\le \\chi < 0$). Unlike paramagnetic substances (which obey Curie's law $\\chi \\propto 1/T$), diamagnetic susceptibility is nearly independent of temperature.",
	},
	{
		id: 6,
		text: "A square conducting loop of side $a$ and resistance $R$ moves with constant velocity $v$ perpendicular to one of its sides into a region of uniform magnetic field $B$ directed perpendicular to the plane of the loop. The boundary of the magnetic field region is parallel to the leading edge of the loop. While the loop is partially inside the field, what is the external mechanical power required to keep the loop moving at constant velocity $v$?",
		options: [
			"$\\frac{B^2 a^2 v}{R}$",
			"$\\frac{B^2 a^2 v^2}{2R}$",
			"$\\frac{B a v^2}{R}$",
			"$\\frac{B^2 a^2 v^2}{R}$",
		],
		correctOption: 3,
		explanation:
			"As the leading edge of length $a$ enters the field, the induced emf is $\\varepsilon = B a v$. The induced current is $I = \\frac{B a v}{R}$. The opposing magnetic force on the leading edge is $F = I a B = \\frac{B^2 a^2 v}{R}$. To maintain constant velocity $v$, the external power required is $P = F v = \\frac{B^2 a^2 v^2}{R}$, which equals the Joule heating rate $I^2 R$.",
	},
	{
		id: 7,
		text: "In a series LCR circuit driven by an AC source of rms voltage $220\\text{ V}$ and angular frequency $\\omega$, the inductive reactance is $X_L = 80\\,\\Omega$, the capacitive reactance is $X_C = 40\\,\\Omega$, and the resistance is $R = 30\\,\\Omega$. What is the average power dissipated in the circuit?",
		options: [
			"$580.8\\text{ W}$",
			"$968\\text{ W}$",
			"$774.4\\text{ W}$",
			"$484\\text{ W}$",
		],
		correctOption: 0,
		explanation:
			"The impedance is $Z = \\sqrt{R^2 + (X_L - X_C)^2} = \\sqrt{30^2 + (80-40)^2} = \\sqrt{900 + 1600} = 50\\,\\Omega$. The rms current is $I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{Z} = \\frac{220}{50} = 4.4\\text{ A}$. The average power dissipated is $P = I_{\\text{rms}}^2 R = (4.4)^2 \\times 30 = 19.36 \\times 30 = 580.8\\text{ W}$.",
	},
	{
		id: 8,
		text: "The electric field of a plane electromagnetic wave propagating in vacuum is given by $\\vec{E} = E_0\\sin(kx + \\omega t)\\,\\hat{j}$. What is the direction of propagation of the wave and the direction of the corresponding magnetic field $\\vec{B}$?",
		options: [
			"Propagates along $+x$; $\\vec{B}$ along $+z$",
			"Propagates along $-x$; $\\vec{B}$ along $-z$",
			"Propagates along $-x$; $\\vec{B}$ along $+z$",
			"Propagates along $+x$; $\\vec{B}$ along $-z$",
		],
		correctOption: 1,
		explanation:
			"The phase $(kx + \\omega t)$ stays constant when $x$ decreases as $t$ increases, so the wave propagates along $-\\hat{i}$ ($-x$ direction). For an EM wave, $\\vec{E} \\times \\vec{B}$ points along the propagation direction $-\\hat{i}$. Since $\\vec{E}$ is along $+\\hat{j}$, we need $\\hat{j} \\times \\hat{B} = -\\hat{i}$, which gives $\\hat{B} = -\\hat{k}$ ($-z$ direction).",
	},
	{
		id: 9,
		text: "A thin equi-convex lens made of glass ($\\mu = 1.5$) has a focal length of $20\\text{ cm}$ in air. One of its curved surfaces is silvered so that the system behaves as a concave mirror. What is the effective focal length of this silvered lens?",
		options: [
			"$-4\\text{ cm}$",
			"$-10\\text{ cm}$",
			"$-6.67\\text{ cm}$",
			"$-5\\text{ cm}$",
		],
		correctOption: 3,
		explanation:
			"For an equi-convex lens in air, $\\frac{1}{f_L} = (\\mu - 1)\\left(\\frac{1}{R} - \\frac{1}{-R}\\right) = 0.5\\left(\\frac{2}{R}\\right) = \\frac{1}{R}$. So $R = f_L = 20\\text{ cm}$. The silvered surface acts as a concave mirror of focal length $f_M = -\\frac{R}{2} = -10\\text{ cm}$. The effective power is $P_{\\text{eff}} = 2P_L + P_M = \\frac{2}{20} + \\frac{1}{10} = \\frac{1}{5}\\text{ cm}^{-1}$ (converging), so $f_{\\text{eff}} = -5\\text{ cm}$ by sign convention.",
	},
	{
		id: 10,
		text: "In Young's double-slit experiment using monochromatic light of wavelength $\\lambda = 600\\text{ nm}$, the interference pattern is observed on a screen at distance $D = 1.5\\text{ m}$ from the slits separated by $d = 0.5\\text{ mm}$. A thin transparent slab of refractive index $\\mu = 1.5$ and thickness $t = 6\\,\\mu\\text{m}$ is placed in front of one slit. How many fringes shift across the centre of the screen?",
		options: ["$10$", "$6$", "$5$", "$15$"],
		correctOption: 2,
		explanation:
			"The optical path difference introduced by the slab is $\\Delta x = (\\mu - 1)t = (1.5 - 1)(6\\,\\mu\\text{m}) = 3\\,\\mu\\text{m} = 3000\\text{ nm}$. The number of fringes shifted is $n = \\frac{\\Delta x}{\\lambda} = \\frac{3000\\text{ nm}}{600\\text{ nm}} = 5$.",
	},
	{
		id: 11,
		text: "In a photoelectric effect experiment, light of wavelength $300\\text{ nm}$ ejects electrons with a stopping potential of $2.13\\text{ V}$. When light of wavelength $400\\text{ nm}$ is used on the same metal surface, the stopping potential is approximately (take $hc = 1240\\text{ eV}\\cdot\\text{nm}$):",
		options: [
			"$1.10\\text{ V}$",
			"$1.55\\text{ V}$",
			"$0.90\\text{ V}$",
			"$0.53\\text{ V}$",
		],
		correctOption: 0,
		explanation:
			"Energy of $300\\text{ nm}$ photon is $E_1 = \\frac{1240}{300} \\approx 4.13\\text{ eV}$. Thus the work function is $\\phi = E_1 - eV_{s1} = 4.13 - 2.13 = 2.00\\text{ eV}$. For $400\\text{ nm}$, photon energy is $E_2 = \\frac{1240}{400} = 3.10\\text{ eV}$. The new stopping potential is $eV_{s2} = 3.10 - 2.00 = 1.10\\text{ eV}$, so $V_{s2} = 1.10\\text{ V}$.",
	},
	{
		id: 12,
		text: "In a hydrogen atom, an electron transitions from the $n = 4$ state to the $n = 2$ state, emitting a photon. What is the ratio of the wavelength of this emitted photon to the wavelength of the shortest wavelength line in the Lyman series?",
		options: [
			"$\\frac{4}{3}$",
			"$\\frac{16}{3}$",
			"$\\frac{16}{9}$",
			"$\\frac{3}{16}$",
		],
		correctOption: 1,
		explanation:
			"By the Rydberg formula, $\\frac{1}{\\lambda_{4\\to 2}} = R\\left(\\frac{1}{2^2} - \\frac{1}{4^2}\\right) = R\\left(\\frac{1}{4} - \\frac{1}{16}\\right) = \\frac{3R}{16}$, so $\\lambda_{4\\to 2} = \\frac{16}{3R}$. The shortest wavelength in the Lyman series corresponds to $\\infty \\to 1$, giving $\\frac{1}{\\lambda_{\\min,L}} = R \\implies \\lambda_{\\min,L} = \\frac{1}{R}$. The required ratio is $\\frac{16}{3}$.",
	},
	{
		id: 13,
		text: "The binding energy per nucleon of deuteron ($^2_1\\text{H}$) is $1.1\\text{ MeV}$ and that of an alpha particle ($^4_2\\text{He}$) is $7.0\\text{ MeV}$. What is the energy released in the nuclear fusion reaction $^2_1\\text{H} + {}^2_1\\text{H} \\to {}^4_2\\text{He}$?",
		options: [
			"$5.9\\text{ MeV}$",
			"$11.8\\text{ MeV}$",
			"$23.6\\text{ MeV}$",
			"$28.0\\text{ MeV}$",
		],
		correctOption: 2,
		explanation:
			"Total binding energy of reactants (two deuterons) is $2 \\times (2 \\times 1.1) = 4.4\\text{ MeV}$. Total binding energy of the product ($^4_2\\text{He}$) is $4 \\times 7.0 = 28.0\\text{ MeV}$. Energy released $Q = 28.0 - 4.4 = 23.6\\text{ MeV}$.",
	},
	{
		id: 14,
		text: "A silicon p-n junction diode has a forward knee voltage of $0.7\\text{ V}$ and negligible dynamic resistance in forward bias. It is connected forward-biased in series with a $500\\,\\Omega$ resistor across a $5.7\\text{ V}$ DC supply, with a second identical silicon diode connected in parallel with the resistor (oppositely oriented to the first). What is the current drawn from the source?",
		options: [
			"$10\\text{ mA}$",
			"$11.4\\text{ mA}$",
			"$8.6\\text{ mA}$",
			"$0\\text{ mA}$",
		],
		correctOption: 0,
		explanation:
			"The first diode in series is forward-biased and drops $0.7\\text{ V}$, leaving $5.7 - 0.7 = 5.0\\text{ V}$ across the parallel combination. The second diode is oriented oppositely to the first, so it is reverse-biased and acts as an open circuit. Thus all current flows through the $500\\,\\Omega$ resistor: $I = \\frac{5.0\\text{ V}}{500\\,\\Omega} = 0.01\\text{ A} = 10\\text{ mA}$.",
	},
	{
		id: 15,
		text: "A capacitor of capacitance $C = 2\\,\\mu\\text{F}$ initially charged to $V_0 = 10\\text{ V}$ is discharged through a resistor $R = 5\\text{ k}\\Omega$ starting at $t = 0$. At what time $t$ will the electrostatic energy stored in the capacitor drop to $\\frac{1}{e^2}$ of its initial value?",
		options: [
			"$5\\text{ ms}$",
			"$10\\text{ ms}$",
			"$20\\text{ ms}$",
			"$10\\ln 2\\text{ ms}$",
		],
		correctOption: 1,
		explanation:
			"During discharging, charge decays as $q(t) = q_0 e^{-t/(RC)}$. The stored energy is $U(t) = \\frac{q(t)^2}{2C} = U_0 e^{-2t/(RC)}$. For $U(t) = U_0 e^{-2}$, we need $\\frac{2t}{RC} = 2 \\implies t = RC = (5\\times 10^3\\,\\Omega)(2\\times 10^{-6}\\text{ F}) = 10\\times 10^{-3}\\text{ s} = 10\\text{ ms}$.",
	},
];
