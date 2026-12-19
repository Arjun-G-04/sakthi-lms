import type { Question } from "#/components/CbtSimulator/types";

export const iat3MathsQuestions: Question[] = [
	{
		id: 31,
		text: "Let $A = \\{1, 2, 3, 4\\}$ and $B = \\{a, b, c\\}$. How many surjective (onto) functions can be defined from $A$ to $B$?",
		options: ["$24$", "$36$", "$48$", "$81$"],
		correctOption: 1,
		explanation:
			"Total functions from $A$ to $B$ is $3^4 = 81$. By inclusion–exclusion, the number of onto functions is $3^4 - \\binom{3}{1}2^4 + \\binom{3}{2}1^4 = 81 - 48 + 3 = 36$.",
	},
	{
		id: 32,
		text: "What is the exact value of $\\cos^{-1}\\!\\left(\\cos\\frac{7\\pi}{6}\\right) + \\sin^{-1}\\!\\left(\\sin\\frac{5\\pi}{6}\\right)$?",
		options: ["$2\\pi$", "$\\frac{5\\pi}{6}$", "$\\pi$", "$\\frac{2\\pi}{3}$"],
		correctOption: 2,
		explanation:
			"The principal range of $\\cos^{-1}$ is $[0, \\pi]$, so $\\cos^{-1}\\!\\left(\\cos\\frac{7\\pi}{6}\\right) = \\cos^{-1}\\!\\left(\\cos\\left(2\\pi - \\frac{7\\pi}{6}\\right)\\right) = \\frac{5\\pi}{6}$. The principal range of $\\sin^{-1}$ is $[-\\pi/2, \\pi/2]$, so $\\sin^{-1}\\!\\left(\\sin\\frac{5\\pi}{6}\\right) = \\sin^{-1}\\!\\left(\\sin\\left(\\pi - \\frac{5\\pi}{6}\\right)\\right) = \\frac{\\pi}{6}$. Their sum is $\\frac{5\\pi}{6} + \\frac{\\pi}{6} = \\pi$.",
	},
	{
		id: 33,
		text: "Let $A$ be a $3 \\times 3$ real matrix such that $|A| = 3$. What is the value of $|\\operatorname{adj}(2A)|$?",
		options: ["$36$", "$144$", "$72$", "$576$"],
		correctOption: 3,
		explanation:
			"For an $n \\times n$ matrix $M$, $|\\operatorname{adj}(M)| = |M|^{n-1}$. Here $n = 3$ and $M = 2A$, so $|2A| = 2^3 |A| = 8 \\times 3 = 24$. Therefore, $|\\operatorname{adj}(2A)| = 24^{3-1} = 24^2 = 576$.",
	},
	{
		id: 34,
		text: "For what real values of $\\lambda$ and $\\mu$ does the system of linear equations\n$$x + y + z = 6, \\quad x + 2y + 3z = 10, \\quad x + 2y + \\lambda z = \\mu$$\nhave NO solution?",
		options: [
			"$\\lambda = 3$ and $\\mu = 10$",
			"$\\lambda = 3$ and $\\mu \\neq 10$",
			"$\\lambda \\neq 3$ and $\\mu = 10$",
			"$\\lambda = 2$ and $\\mu \\neq 6$",
		],
		correctOption: 1,
		explanation:
			"Subtracting the second equation from the third yields $(\\lambda - 3)z = \\mu - 10$. If $\\lambda = 3$ and $\\mu \\neq 10$, this reduces to $0 = \\mu - 10 \\neq 0$, which is inconsistent and has no solution.",
	},
	{
		id: 35,
		text: "Consider the function $f(x) = |x - 1| + |x - 2| + |x - 3|$ for $x \\in \\mathbb{R}$. What is the minimum value of $f(x)$, and at how many points is $f$ NOT differentiable?",
		options: [
			"Minimum $2$; not differentiable at $3$ points",
			"Minimum $3$; not differentiable at $3$ points",
			"Minimum $2$; not differentiable at $2$ points",
			"Minimum $1$; not differentiable at $3$ points",
		],
		correctOption: 0,
		explanation:
			"A sum of absolute deviations $\\sum |x - a_i|$ attains its minimum at the median of the points $\\{1, 2, 3\\}$, which is $x = 2$. At $x = 2$, $f(2) = |1| + |0| + |-1| = 2$. Because each absolute value term creates a sharp corner where the left and right derivatives differ, $f$ is non-differentiable at $x = 1, 2, 3$ ($3$ points).",
	},
	{
		id: 36,
		text: "A function $f(x) = x^3 - 6x^2 + 9x + 15$ is defined on $[0, 4]$. What is the absolute maximum value of $f(x)$ on this interval?",
		options: ["$15$", "$24$", "$20$", "$19$"],
		correctOption: 3,
		explanation:
			"$f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)$. The critical points in $[0, 4]$ are $x = 1$ and $x = 3$. Evaluating $f$ at critical points and endpoints: $f(0) = 15$, $f(1) = 1 - 6 + 9 + 15 = 19$, $f(3) = 27 - 54 + 27 + 15 = 15$, and $f(4) = 64 - 96 + 36 + 15 = 19$. Thus the absolute maximum value is $19$.",
	},
	{
		id: 37,
		text: "What is the value of the indefinite integral $\\int e^x\\left(\\frac{1 + x\\ln x}{x}\\right)dx$ (where $C$ is an arbitrary constant)?",
		options: [
			"$e^x \\ln x + C$",
			"$\\frac{e^x}{x} + C$",
			"$x e^x \\ln x + C$",
			"$e^x\\left(\\ln x + \\frac{1}{x}\\right) + C$",
		],
		correctOption: 0,
		explanation:
			"Rewrite the integrand as $e^x\\left(\\ln x + \\frac{1}{x}\\right)$. Using the standard identity $\\int e^x[g(x) + g'(x)]\\,dx = e^x g(x) + C$ with $g(x) = \\ln x$ and $g'(x) = \\frac{1}{x}$, we obtain $e^x \\ln x + C$.",
	},
	{
		id: 38,
		text: "Evaluate the definite integral $I = \\int_0^{\\pi/2} \\frac{\\sqrt{\\sin x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}}\\,dx$.",
		options: [
			"$\\frac{\\pi}{2}$",
			"$\\frac{\\pi}{4}$",
			"$\\frac{\\pi}{6}$",
			"$\\frac{\\pi}{3}$",
		],
		correctOption: 1,
		explanation:
			"Using the property $\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx$, we get $I = \\int_0^{\\pi/2} \\frac{\\sqrt{\\cos x}}{\\sqrt{\\cos x} + \\sqrt{\\sin x}}\\,dx$. Adding the two expressions gives $2I = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$.",
	},
	{
		id: 39,
		text: "What is the area of the region bounded by the parabola $y = x^2$ and the line $y = 2x + 3$?",
		options: [
			"$\\frac{16}{3}$",
			"$\\frac{28}{3}$",
			"$\\frac{32}{3}$",
			"$\\frac{20}{3}$",
		],
		correctOption: 2,
		explanation:
			"Find intersection points: $x^2 = 2x + 3 \\implies x^2 - 2x - 3 = 0 \\implies (x - 3)(x + 1) = 0$, so $x = -1, 3$. Since $2x + 3 \\ge x^2$ on $[-1, 3]$, the area is $A = \\int_{-1}^3 (2x + 3 - x^2)\\,dx = \\left[x^2 + 3x - \\frac{x^3}{3}\\right]_{-1}^3 = (9 + 9 - 9) - \\left(1 - 3 + \\frac{1}{3}\\right) = 9 - \\left(-\\frac{5}{3}\\right) = \\frac{32}{3}$.",
	},
	{
		id: 40,
		text: "If $y(x)$ satisfies the linear differential equation $\\frac{dy}{dx} + y\\tan x = \\sec x$ with $y(0) = 0$, what is $y\\!\\left(\\frac{\\pi}{4}\\right)$?",
		options: [
			"$\\frac{\\pi}{4}$",
			"$1$",
			"$\\sqrt{2}$",
			"$\\frac{1}{\\sqrt{2}}$",
		],
		correctOption: 3,
		explanation:
			"The integrating factor is $\\text{IF} = e^{\\int \\tan x\\,dx} = e^{\\ln|\\sec x|} = \\sec x$. Multiplying through gives $\\frac{d}{dx}(y\\sec x) = \\sec^2 x$. Integrating yields $y\\sec x = \\tan x + C$. Since $y(0) = 0$, we get $C = 0$, so $y = \\sin x$. Therefore, $y(\\pi/4) = \\sin(\\pi/4) = \\frac{1}{\\sqrt{2}}$.",
	},
	{
		id: 41,
		text: "What are the order and degree, respectively, of the differential equation $\\left(\\frac{d^2y}{dx^2}\\right)^2 + \\left(\\frac{dy}{dx}\\right)^3 = x\\sin\\!\\left(\\frac{dy}{dx}\\right)$?",
		options: [
			"Order $2$, degree $2$",
			"Order $2$, degree not defined",
			"Order $3$, degree $2$",
			"Order $2$, degree $3$",
		],
		correctOption: 1,
		explanation:
			"The highest-order derivative present is $\\frac{d^2y}{dx^2}$, so the order is $2$. Because the equation contains $\\sin(dy/dx)$, it cannot be written as a polynomial in the derivatives; hence the degree is not defined.",
	},
	{
		id: 42,
		text: "Let $\\vec{a}$, $\\vec{b}$, $\\vec{c}$ be three unit vectors such that $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$. What is the value of $\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}$?",
		options: ["$-\\frac{3}{2}$", "$\\frac{3}{2}$", "$-3$", "$0$"],
		correctOption: 0,
		explanation:
			"Taking the squared magnitude of $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$ gives $|\\vec{a}|^2 + |\\vec{b}|^2 + |\\vec{c}|^2 + 2(\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}) = 0$. Since each is a unit vector, $3 + 2(\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}) = 0 \\implies \\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a} = -\\frac{3}{2}$.",
	},
	{
		id: 43,
		text: "What is the shortest distance between the two skew lines\n$$L_1: \\frac{x - 1}{2} = \\frac{y - 2}{3} = \\frac{z - 3}{4} \\quad\\text{and}\\quad L_2: \\frac{x - 2}{3} = \\frac{y - 4}{4} = \\frac{z - 5}{5}?$$",
		options: [
			"$\\sqrt{6}$",
			"$\\frac{2}{\\sqrt{6}}$",
			"$\\frac{1}{\\sqrt{3}}$",
			"$\\frac{1}{\\sqrt{6}}$",
		],
		correctOption: 3,
		explanation:
			"Here $\\vec{a}_2 - \\vec{a}_1 = (1, 2, 2)$, $\\vec{b}_1 = (2, 3, 4)$, and $\\vec{b}_2 = (3, 4, 5)$. Their cross product is $\\vec{b}_1 \\times \\vec{b}_2 = (15 - 16, -(10 - 12), 8 - 9) = (-1, 2, -1)$, so $|\\vec{b}_1 \\times \\vec{b}_2| = \\sqrt{1 + 4 + 1} = \\sqrt{6}$. The scalar triple product is $(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{b}_1 \\times \\vec{b}_2) = -1 + 4 - 2 = 1$. Thus the shortest distance is $\\frac{1}{\\sqrt{6}}$.",
	},
	{
		id: 44,
		text: "In a linear programming problem, maximize $Z = 3x + 4y$ subject to the constraints $x + y \\le 4$, $x \\ge 0$, $y \\ge 0$, and $2x + y \\le 6$. What is the maximum value of $Z$?",
		options: ["$9$", "$12$", "$16$", "$14$"],
		correctOption: 2,
		explanation:
			"The corner points of the bounded feasible region are $(0, 0)$, $(3, 0)$, $(2, 2)$ (intersection of $x+y=4$ and $2x+y=6$), and $(0, 4)$. Evaluating $Z = 3x + 4y$: $Z(0,0)=0$, $Z(3,0)=9$, $Z(2,2)=14$, and $Z(0,4)=16$. Thus the maximum value of $Z$ is $16$ at $(0, 4)$.",
	},
	{
		id: 45,
		text: "Bag I contains $3$ red and $4$ black balls, while Bag II contains $5$ red and $6$ black balls. One bag is chosen at random and a ball drawn from it is found to be red. What is the probability that it was drawn from Bag II?",
		options: [
			"$\\frac{35}{68}$",
			"$\\frac{33}{68}$",
			"$\\frac{5}{11}$",
			"$\\frac{1}{2}$",
		],
		correctOption: 0,
		explanation:
			"Let $E_1, E_2$ be selecting Bag I and Bag II, with $P(E_1) = P(E_2) = \\frac{1}{2}$. Then $P(R \\mid E_1) = \\frac{3}{7}$ and $P(R \\mid E_2) = \\frac{5}{11}$. By Bayes' theorem, $P(E_2 \\mid R) = \\frac{5/11}{3/7 + 5/11} = \\frac{35/77}{(33 + 35)/77} = \\frac{35}{68}$.",
	},
];
