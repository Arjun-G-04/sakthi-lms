import type { Question } from "#/components/CbtSimulator/types";

export const iat2PhysicsQuestions: Question[] = [
	{
		id: 1,
		text: "A conducting sphere of radius $R$ carries a charge $Q$. It is surrounded by a concentric thin conducting spherical shell of radius $2R$ carrying a charge $-2Q$. Taking the electric potential at infinity to be zero, what is the electrostatic potential at a radial distance $r = 1.5R$ from the center?",
		options: [
			"$-\\frac{Q}{6\\pi\\varepsilon_0 R}$",
			"$-\\frac{Q}{12\\pi\\varepsilon_0 R}$",
			"$\\frac{Q}{12\\pi\\varepsilon_0 R}$",
			"$-\\frac{Q}{4\\pi\\varepsilon_0 R}$",
		],
		correctOption: 1,
		explanation:
			"For a point at $r = 1.5R$, it lies outside the inner sphere ($r > R$) and inside the outer shell ($r < 2R$). By superposition, the potential is $V(r) = \\frac{Q}{4\\pi\\varepsilon_0 (1.5R)} + \\frac{-2Q}{4\\pi\\varepsilon_0 (2R)} = \\frac{Q}{4\\pi\\varepsilon_0 R}\\left(\\frac{2}{3} - 1\\right) = -\\frac{Q}{12\\pi\\varepsilon_0 R}$.",
	},
	{
		id: 2,
		text: "Three identical parallel-plate capacitors, each of capacitance $C$, are connected in series across a DC source of emf $V$. If the space between the plates of one of the capacitors is completely filled with a dielectric slab of dielectric constant $K = 3$ while the battery remains connected, the ratio of the new total electrostatic energy stored in the system to the initial energy stored is:",
		options: ["$9:5$", "$5:3$", "$3:2$", "$9:7$"],
		correctOption: 3,
		explanation:
			"Initially, three identical capacitors in series have $C_{\\text{eq,i}} = \\frac{C}{3}$, so $U_i = \\frac{1}{2}C_{\\text{eq,i}}V^2 = \\frac{1}{6}CV^2$. After inserting $K = 3$ into one capacitor, its capacitance becomes $3C$. The new equivalent capacitance satisfies $\\frac{1}{C_{\\text{eq,f}}} = \\frac{1}{C} + \\frac{1}{C} + \\frac{1}{3C} = \\frac{7}{3C} \\implies C_{\\text{eq,f}} = \\frac{3C}{7}$. With the battery connected, $V$ is constant, so $\\frac{U_f}{U_i} = \\frac{C_{\\text{eq,f}}}{C_{\\text{eq,i}}} = \\frac{3C/7}{C/3} = \\frac{9}{7}$.",
	},
	{
		id: 3,
		text: "An electric dipole of dipole moment $\\vec{p}$ is placed in a uniform electric field $\\vec{E}$ such that the angle between $\\vec{p}$ and $\\vec{E}$ is $60^\\circ$. The work done by an external agent in slowly rotating the dipole from this position to an orientation where $\\vec{p}$ is anti-parallel to $\\vec{E}$ ($180^\\circ$) is:",
		options: ["$\\frac{1}{2}pE$", "$\\frac{3}{2}pE$", "$pE$", "$2pE$"],
		correctOption: 1,
		explanation:
			"The potential energy of an electric dipole in a uniform electric field is $U(\\theta) = -pE\\cos\\theta$. For slow rotation, $W_{\\text{ext}} = U(\\theta_f) - U(\\theta_i) = -pE\\cos 180^\\circ - (-pE\\cos 60^\\circ) = pE + \\frac{1}{2}pE = \\frac{3}{2}pE$.",
	},
	{
		id: 4,
		text: "A wire of uniform cross-section has resistance $R$. It is stretched uniformly so that its length increases by $25\\%$ while its volume remains constant. The percentage increase in its electrical resistance is:",
		options: ["$25\\%$", "$50\\%$", "$56.25\\%$", "$62.5\\%$"],
		correctOption: 2,
		explanation:
			"Since volume $V = A l$ is constant, $R = \\rho\\frac{l}{A} = \\rho\\frac{l^2}{V} \\propto l^2$. When length becomes $l' = 1.25l$, the new resistance is $R' = (1.25)^2 R = 1.5625 R$. Thus the percentage increase is $(1.5625 - 1) \\times 100\\% = 56.25\\%$.",
	},
	{
		id: 5,
		text: "Two cells of emfs $E_1 = 2\\text{ V}$, $E_2 = 4\\text{ V}$ and internal resistances $r_1 = 1\\,\\Omega$, $r_2 = 2\\,\\Omega$ respectively are connected in parallel with their positive terminals joined together and negative terminals joined together. This parallel combination is connected across an external resistor $R = 4\\,\\Omega$. The current flowing through the $4\\,\\Omega$ resistor is:",
		options: [
			"$\\frac{4}{7}\\text{ A}$",
			"$\\frac{8}{11}\\text{ A}$",
			"$\\frac{4}{5}\\text{ A}$",
			"$\\frac{2}{3}\\text{ A}$",
		],
		correctOption: 0,
		explanation:
			"For parallel cells, the equivalent emf is $E_{\\text{eq}} = \\frac{E_1 r_2 + E_2 r_1}{r_1 + r_2} = \\frac{2(2) + 4(1)}{1 + 2} = \\frac{8}{3}\\text{ V}$, and the equivalent internal resistance is $r_{\\text{eq}} = \\frac{r_1 r_2}{r_1 + r_2} = \\frac{1 \\times 2}{1 + 2} = \\frac{2}{3}\\,\\Omega$. Current through $R = 4\\,\\Omega$ is $I = \\frac{E_{\\text{eq}}}{R + r_{\\text{eq}}} = \\frac{8/3}{4 + 2/3} = \\frac{8/3}{14/3} = \\frac{4}{7}\\text{ A}$.",
	},
	{
		id: 6,
		text: "In a meter bridge experiment, a null point is obtained at a distance of $40\\text{ cm}$ from the left end when a standard resistor of $6\\,\\Omega$ is in the right gap and an unknown resistor $X$ is in the left gap. If $X$ is now shunted with a $4\\,\\Omega$ resistor, the new null point from the left end shifts by:",
		options: [
			"$15\\text{ cm}$ to the left",
			"$15\\text{ cm}$ to the right",
			"$10\\text{ cm}$ to the left",
			"$12\\text{ cm}$ to the left",
		],
		correctOption: 0,
		explanation:
			"Initially, $\\frac{X}{6} = \\frac{40}{100 - 40} = \\frac{2}{3} \\implies X = 4\\,\\Omega$. When $X$ is shunted with $4\\,\\Omega$, $X' = \\frac{4 \\times 4}{4 + 4} = 2\\,\\Omega$. The new balance length $l'$ satisfies $\\frac{2}{6} = \\frac{l'}{100 - l'} \\implies l' = 25\\text{ cm}$. Hence the null point shifts by $40 - 25 = 15\\text{ cm}$ to the left.",
	},
	{
		id: 7,
		text: "A proton, a deuteron, and an $\\alpha$-particle, all accelerated through the same potential difference $V$, enter a region of uniform magnetic field $\\vec{B}$ directed perpendicular to their velocities. The ratio of the radii of their circular paths $r_p : r_d : r_\\alpha$ is:",
		options: [
			"$1 : \\sqrt{2} : \\sqrt{2}$",
			"$1 : 2 : 2$",
			"$1 : \\sqrt{2} : 2$",
			"$\\sqrt{2} : 1 : 1$",
		],
		correctOption: 0,
		explanation:
			"When accelerated through potential $V$, kinetic energy $K = qV$, and the radius in a perpendicular magnetic field is $r = \\frac{\\sqrt{2mK}}{qB} = \\frac{1}{B}\\sqrt{\\frac{2mV}{q}} \\propto \\sqrt{\\frac{m}{q}}$. For proton: $m/q = 1/1 = 1$. For deuteron: $m/q = 2/1 = 2$. For $\\alpha$-particle: $m/q = 4/2 = 2$. Hence $r_p : r_d : r_\\alpha = 1 : \\sqrt{2} : \\sqrt{2}$.",
	},
	{
		id: 8,
		text: "Two long, straight, parallel wires separated by a distance $d$ carry steady currents $I$ and $3I$ in opposite directions. At what perpendicular distance from the wire carrying current $I$ is the net magnetic field zero?",
		options: [
			"$\\frac{d}{2}$ on the side away from the $3I$ wire",
			"$\\frac{d}{4}$ between the two wires",
			"$\\frac{d}{2}$ between the two wires",
			"$\\frac{3d}{2}$ on the side away from the $3I$ wire",
		],
		correctOption: 0,
		explanation:
			"Since the currents are in opposite directions, their magnetic fields add in the region between the wires and oppose outside. The null point must lie outside, closer to the smaller current $I$. Let its distance from the wire carrying $I$ be $x$: $\\frac{\\mu_0 I}{2\\pi x} = \\frac{\\mu_0 (3I)}{2\\pi (x + d)} \\implies x + d = 3x \\implies x = \\frac{d}{2}$ on the side away from the $3I$ wire.",
	},
	{
		id: 9,
		text: "A circular coil of $N$ turns and radius $R$ carries a current $I$. The ratio of the magnetic field at the center of the coil to the magnetic field at an axial point at a distance $x = \\sqrt{3}R$ from the center is:",
		options: ["$4 : 1$", "$8 : 1$", "$2\\sqrt{2} : 1$", "$16 : 1$"],
		correctOption: 1,
		explanation:
			"Magnetic field at the center is $B_0 = \\frac{\\mu_0 N I}{2R}$. On the axis at distance $x$, $B(x) = \\frac{\\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}$. For $x = \\sqrt{3}R$, $(R^2 + 3R^2)^{3/2} = (4R^2)^{3/2} = 8R^3$, so $B(x) = \\frac{\\mu_0 N I}{16 R} = \\frac{B_0}{8}$. Thus $B_0 : B(x) = 8 : 1$.",
	},
	{
		id: 10,
		text: "A bar magnet of magnetic dipole moment $\\vec{M}$ is cut into two equal halves along its axial length (parallel to $\\vec{M}$), and then one of these halves is cut into two equal halves perpendicular to its length. What is the magnetic moment of one of the resulting smallest pieces?",
		options: [
			"$\\frac{M}{2}$",
			"$\\frac{M}{4}$",
			"$\\frac{M}{8}$",
			"$\\frac{M}{\\sqrt{2}}$",
		],
		correctOption: 1,
		explanation:
			"Cutting a bar magnet along its length into two equal halves halves its cross-sectional area (pole strength becomes $m/2$) while keeping length $l$ unchanged, so magnetic moment becomes $M/2$. Cutting one half perpendicular to its length halves its length ($l/2$) while keeping pole strength $m/2$ unchanged, giving a final magnetic moment of $\\frac{M}{4}$.",
	},
	{
		id: 11,
		text: "Which of the following statements correctly distinguishes diamagnetic, paramagnetic, and ferromagnetic materials?",
		options: [
			"Diamagnetic materials have small negative susceptibility that is independent of temperature, whereas paramagnetic susceptibility varies inversely with absolute temperature",
			"Paramagnetic materials have large positive susceptibility and retain magnetization after the external field is removed",
			"Diamagnetic materials move from weaker to stronger regions of a non-uniform magnetic field",
			"Ferromagnetic materials obey Curie's law at all temperatures below the Curie temperature",
		],
		correctOption: 0,
		explanation:
			"Diamagnetic materials have small negative $\\chi$ ($-10^{-5}$ to $-10^{-9}$) independent of temperature and move from stronger to weaker magnetic fields. Paramagnetic materials have small positive $\\chi$ obeying Curie's law $\\chi \\propto 1/T$. Ferromagnetic materials obey Curie-Weiss law only above the Curie temperature $T_c$.",
	},
	{
		id: 12,
		text: "At a certain location on Earth, the horizontal component of Earth's magnetic field is $B_H = 0.3\\text{ G}$ and the angle of dip is $\\delta = 60^\\circ$. The magnitude of the total magnetic field of the Earth at this location is:",
		options: [
			"$0.15\\text{ G}$",
			"$0.3\\sqrt{3}\\text{ G}$",
			"$0.6\\text{ G}$",
			"$0.2\\sqrt{3}\\text{ G}$",
		],
		correctOption: 2,
		explanation:
			"The horizontal component is $B_H = B\\cos\\delta$, where $B$ is the total magnetic field. Given $B_H = 0.3\\text{ G}$ and $\\delta = 60^\\circ$, $B = \\frac{B_H}{\\cos 60^\\circ} = \\frac{0.3}{1/2} = 0.6\\text{ G}$.",
	},
	{
		id: 13,
		text: "A square conducting loop of side $a$ and resistance $R$ lies in the $xy$-plane. A spatially uniform, time-varying magnetic field $\\vec{B}(t) = B_0 e^{-\\alpha t}\\hat{k}$ (where $B_0, \\alpha > 0$) is switched on at $t = 0$. The total charge that flows through any cross-section of the loop from $t = 0$ to $t \\to \\infty$ is:",
		options: [
			"$\\frac{B_0 a^2}{R}$",
			"$\\frac{\\alpha B_0 a^2}{R}$",
			"$\\frac{B_0 a^2}{\\alpha R}$",
			"$\\frac{B_0 a^2}{2R}$",
		],
		correctOption: 0,
		explanation:
			"The total induced charge depends only on the net change in magnetic flux: $q = \\frac{|\\Delta \\Phi_B|}{R}$. At $t = 0$, $\\Phi_i = B_0 a^2$; as $t \\to \\infty$, $\\Phi_f = 0$. Therefore $q = \\frac{B_0 a^2}{R}$.",
	},
	{
		id: 14,
		text: "A conducting rod of length $L$ rotates with a constant angular velocity $\\omega$ in a plane perpendicular to a uniform magnetic field $\\vec{B}$ about an axis passing through a point at a distance $L/3$ from one of its ends. The magnitude of the induced emf between the two ends of the rod is:",
		options: [
			"$\\frac{1}{2}B\\omega L^2$",
			"$\\frac{1}{6}B\\omega L^2$",
			"$\\frac{5}{18}B\\omega L^2$",
			"$\\frac{1}{3}B\\omega L^2$",
		],
		correctOption: 1,
		explanation:
			"The pivot divides the rod into two segments of lengths $L_1 = L/3$ and $L_2 = 2L/3$. The emf induced between the pivot and each end has the same polarity relative to the pivot, so the potential difference between the two ends is $|e_2 - e_1| = \\frac{1}{2}B\\omega (L_2^2 - L_1^2) = \\frac{1}{2}B\\omega\\left(\\frac{4L^2}{9} - \\frac{L^2}{9}\\right) = \\frac{1}{2}B\\omega\\left(\\frac{3L^2}{9}\\right) = \\frac{1}{6}B\\omega L^2$.",
	},
	{
		id: 15,
		text: "Two coaxial solenoids are wound on the same cylindrical core of cross-sectional area $A$ and length $l$. If the inner solenoid has $N_1$ turns and the outer solenoid has $N_2$ turns (with $l \\gg \\sqrt{A}$), the mutual inductance $M$ of the pair is:",
		options: [
			"$\\frac{\\mu_0 N_1 N_2 A}{l}$",
			"$\\frac{\\mu_0 N_1 N_2 A}{2l}$",
			"$\\frac{\\mu_0 (N_1 + N_2) A}{l}$",
			"$\\frac{\\mu_0 N_1^2 N_2^2 A}{l}$",
		],
		correctOption: 0,
		explanation:
			"When a current $I$ flows through the outer solenoid, the uniform magnetic field inside is $B_2 = \\frac{\\mu_0 N_2 I}{l}$. The flux linked with all $N_1$ turns of the inner solenoid is $\\Phi_{12} = N_1 B_2 A = \\frac{\\mu_0 N_1 N_2 A}{l} I$. Hence $M = \\frac{\\Phi_{12}}{I} = \\frac{\\mu_0 N_1 N_2 A}{l}$.",
	},
];
