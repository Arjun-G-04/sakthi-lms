import type { Question } from "#/components/CbtSimulator/types";

export const iat2MathsQuestions: Question[] = [
	{
		id: 31,
		text: "Let $A = \\{1, 2, 3, 4\\}$. How many equivalence relations can be defined on the set $A$?",
		options: ["$12$", "$15$", "$16$", "$24$"],
		correctOption: 1,
		explanation:
			"The number of equivalence relations on a set of $n$ elements equals the $n$-th Bell number $B_n$ (the number of partitions of the set). For $n = 4$: $B_0 = 1$, $B_1 = 1$, $B_2 = 2$, $B_3 = 5$, and $B_4 = 15$ (1 partition of size 4, 4 of $3+1$, 3 of $2+2$, 6 of $2+1+1$, 1 of $1+1+1+1$).",
	},
	{
		id: 32,
		text: "Let $f: [0, \\infty) \\to [0, \\infty)$ be defined by $f(x) = \\frac{x}{1 + x}$. Which of the following statements is true about $f$?",
		options: [
			"$f$ is one-one and onto",
			"$f$ is one-one but not onto",
			"$f$ is onto but not one-one",
			"$f$ is neither one-one nor onto",
		],
		correctOption: 1,
		explanation:
			"For $x_1, x_2 \\ge 0$, $f(x_1) = f(x_2) \\implies \\frac{x_1}{1+x_1} = \\frac{x_2}{1+x_2} \\implies x_1 = x_2$, so $f$ is one-one. However, for $x \\ge 0$, $0 \\le \\frac{x}{1+x} < 1$, so the range is $[0, 1)$, which is a proper subset of the codomain $[0, \\infty)$. Hence $f$ is not onto.",
	},
	{
		id: 33,
		text: "The principal value of $\\cos^{-1}\\left(\\cos\\frac{7\\pi}{6}\\right) + \\sin^{-1}\\left(\\sin\\frac{5\\pi}{6}\\right)$ is:",
		options: [
			"$\\pi$",
			"$\\frac{4\\pi}{3}$",
			"$\\frac{2\\pi}{3}$",
			"$\\frac{\\pi}{2}$",
		],
		correctOption: 0,
		explanation:
			"$\\cos\\frac{7\\pi}{6} = \\cos\\left(2\\pi - \\frac{5\\pi}{6}\\right) = \\cos\\frac{5\\pi}{6}$, and since $\\frac{5\\pi}{6} \\in [0, \\pi]$, $\\cos^{-1}\\left(\\cos\\frac{7\\pi}{6}\\right) = \\frac{5\\pi}{6}$. Also $\\sin\\frac{5\\pi}{6} = \\sin\\left(\\pi - \\frac{\\pi}{6}\\right) = \\sin\\frac{\\pi}{6}$, and since $\\frac{\\pi}{6} \\in [-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$, $\\sin^{-1}\\left(\\sin\\frac{5\\pi}{6}\\right) = \\frac{\\pi}{6}$. Their sum is $\\frac{5\\pi}{6} + \\frac{\\pi}{6} = \\pi$.",
	},
	{
		id: 34,
		text: "If $\\tan^{-1}(x - 1) + \\tan^{-1}(x) + \\tan^{-1}(x + 1) = \\tan^{-1}(3x)$, then the number of real values of $x$ satisfying this equation is:",
		options: ["$1$", "$2$", "$3$", "$0$"],
		correctOption: 2,
		explanation:
			"Clearly $x = 0$ is a solution. Combining $\\tan^{-1}(x-1) + \\tan^{-1}(x+1) = \\tan^{-1}(3x) - \\tan^{-1}(x)$ gives $\\frac{2x}{1 - (x^2 - 1)} = \\frac{2x}{1 + 3x^2} \\implies \\frac{2x}{2 - x^2} = \\frac{2x}{1 + 3x^2}$. For $x \\neq 0$, $2 - x^2 = 1 + 3x^2 \\implies 4x^2 = 1 \\implies x = \\pm\\frac{1}{2}$. Checking $x = \\pm\\frac{1}{2}$: $(x-1)(x+1) = -\\frac{3}{4} < 1$ and $3x \\cdot x = \\frac{3}{4} > -1$, so both satisfy the principal-branch identity. Total real solutions: $3$ ($0, \\frac{1}{2}, -\\frac{1}{2}$).",
	},
	{
		id: 35,
		text: "If $A = \\begin{pmatrix} 1 & \\tan\\theta \\\\ -\\tan\\theta & 1 \\end{pmatrix}$, then the matrix $A^T A^{-1}$ is equal to:",
		options: [
			"$\\begin{pmatrix} \\cos 2\\theta & -\\sin 2\\theta \\\\ \\sin 2\\theta & \\cos 2\\theta \\end{pmatrix}$",
			"$\\begin{pmatrix} \\cos 2\\theta & \\sin 2\\theta \\\\ -\\sin 2\\theta & \\cos 2\\theta \\end{pmatrix}$",
			"$\\begin{pmatrix} \\sec 2\\theta & -\\tan 2\\theta \\\\ \\tan 2\\theta & \\sec 2\\theta \\end{pmatrix}$",
			"$\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$",
		],
		correctOption: 0,
		explanation:
			"$\\det(A) = 1 + \\tan^2\\theta = \\sec^2\\theta$, so $A^{-1} = \\cos^2\\theta \\begin{pmatrix} 1 & -\\tan\\theta \\\\ \\tan\\theta & 1 \\end{pmatrix}$. Multiplying by $A^T = \\begin{pmatrix} 1 & -\\tan\\theta \\\\ \\tan\\theta & 1 \\end{pmatrix}$ gives $A^T A^{-1} = \\cos^2\\theta \\begin{pmatrix} 1 - \\tan^2\\theta & -2\\tan\\theta \\\\ 2\\tan\\theta & 1 - \\tan^2\\theta \\end{pmatrix} = \\begin{pmatrix} \\cos 2\\theta & -\\sin 2\\theta \\\\ \\sin 2\\theta & \\cos 2\\theta \\end{pmatrix}$.",
	},
	{
		id: 36,
		text: "Let $A$ be a $3 \\times 3$ skew-symmetric matrix. Which of the following statements is ALWAYS true?",
		options: [
			"$A$ is invertible",
			"$\\det(A) = 0$",
			"The eigenvalues of $A$ are all non-zero real numbers",
			"$A^2$ is also a skew-symmetric matrix",
		],
		correctOption: 1,
		explanation:
			"For a skew-symmetric matrix of order $n = 3$, $A^T = -A$. Taking determinants gives $\\det(A^T) = \\det(-A) = (-1)^3 \\det(A) = -\\det(A)$. Since $\\det(A^T) = \\det(A)$, we have $2\\det(A) = 0 \\implies \\det(A) = 0$. Note that $A^2$ is symmetric, not skew-symmetric.",
	},
	{
		id: 37,
		text: "If $A$ is a square matrix of order $3$ with $|A| = 4$, then the value of $|2\\,\\text{adj}(3A)|$ is:",
		options: [
			"$2^3 \\cdot 3^6 \\cdot 16$",
			"$2^3 \\cdot 3^3 \\cdot 16$",
			"$2 \\cdot 3^6 \\cdot 16$",
			"$2^3 \\cdot 3^6 \\cdot 4$",
		],
		correctOption: 0,
		explanation:
			"For an $n \\times n$ matrix ($n = 3$), $|kB| = k^n |B|$ and $|\\text{adj}(B)| = |B|^{n-1} = |B|^2$. Therefore $|2\\,\\text{adj}(3A)| = 2^3 |\\text{adj}(3A)| = 2^3 |3A|^2 = 2^3 (3^3 |A|)^2 = 2^3 \\cdot 3^6 \\cdot |A|^2 = 2^3 \\cdot 3^6 \\cdot 16$.",
	},
	{
		id: 38,
		text: "The system of linear equations $x + y + z = 2$, $2x + y - z = 3$, and $3x + 2y + kz = 4$ has a unique solution if and only if:",
		options: ["$k \\neq 0$", "$k = 0$", "$k \\neq 1$", "$k \\neq -1$"],
		correctOption: 0,
		explanation:
			"The determinant of the coefficient matrix is $\\Delta = \\begin{vmatrix} 1 & 1 & 1 \\\\ 2 & 1 & -1 \\\\ 3 & 2 & k \\end{vmatrix} = 1(k + 2) - 1(2k + 3) + 1(4 - 3) = k + 2 - 2k - 3 + 1 = -k$. For a unique solution, $\\Delta \\neq 0 \\iff k \\neq 0$.",
	},
	{
		id: 39,
		text: "Let $f(x) = \\begin{cases} \\frac{1 - \\cos 4x}{x^2}, & x < 0 \\\\ a, & x = 0 \\\\ \\frac{\\sqrt{x}}{\\sqrt{16 + \\sqrt{x}} - 4}, & x > 0 \\end{cases}$. If $f(x)$ is continuous at $x = 0$, the value of $a$ is:",
		options: ["$4$", "$8$", "$16$", "$2$"],
		correctOption: 1,
		explanation:
			"Left-hand limit: $\\lim_{x \\to 0^-} \\frac{1 - \\cos 4x}{x^2} = \\lim_{x \\to 0^-} \\frac{2\\sin^2 2x}{x^2} = 2(2)^2 = 8$. Right-hand limit: rationalizing the denominator gives $\\lim_{x \\to 0^+} \\frac{\\sqrt{x}(\\sqrt{16 + \\sqrt{x}} + 4)}{16 + \\sqrt{x} - 16} = \\lim_{x \\to 0^+} (\\sqrt{16 + \\sqrt{x}} + 4) = 4 + 4 = 8$. For continuity at $x = 0$, $a = 8$.",
	},
	{
		id: 40,
		text: "If $y = \\sin^{-1}\\left(\\frac{2x}{1 + x^2}\\right)$ for $|x| > 1$, then $\\frac{dy}{dx}$ is equal to:",
		options: [
			"$\\frac{2}{1 + x^2}$",
			"$-\\frac{2}{1 + x^2}$",
			"$\\frac{1}{1 + x^2}$",
			"$-\\frac{1}{1 + x^2}$",
		],
		correctOption: 1,
		explanation:
			"Substitute $x = \\tan\\theta$ with $\\theta \\in (-\\frac{\\pi}{2}, \\frac{\\pi}{2})$. For $x > 1$, $\\theta \\in (\\frac{\\pi}{4}, \\frac{\\pi}{2})$, so $2\\theta \\in (\\frac{\\pi}{2}, \\pi)$, giving $\\sin^{-1}(\\sin 2\\theta) = \\pi - 2\\theta = \\pi - 2\\tan^{-1}x$. Similarly for $x < -1$, $y = -\\pi - 2\\tan^{-1}x$. In both cases, $\\frac{dy}{dx} = -\\frac{2}{1 + x^2}$.",
	},
	{
		id: 41,
		text: "The interval in which the function $f(x) = x^2 e^{-x}$ is strictly increasing is:",
		options: [
			"$(-\\infty, \\infty)$",
			"$(-2, 0)$",
			"$(2, \\infty)$",
			"$(0, 2)$",
		],
		correctOption: 3,
		explanation:
			"Differentiating gives $f'(x) = 2x e^{-x} - x^2 e^{-x} = x(2 - x)e^{-x}$. Since $e^{-x} > 0$ for all $x \\in \\mathbb{R}$, $f'(x) > 0 \\iff x(2 - x) > 0 \\iff x \\in (0, 2)$.",
	},
	{
		id: 42,
		text: "The maximum volume of a right circular cylinder that can be inscribed in a sphere of radius $R$ is:",
		options: [
			"$\\frac{4\\pi R^3}{3\\sqrt{3}}$",
			"$\\frac{2\\pi R^3}{3\\sqrt{3}}$",
			"$\\frac{4\\pi R^3}{3}$",
			"$\\frac{\\pi R^3}{\\sqrt{3}}$",
		],
		correctOption: 0,
		explanation:
			"If the cylinder has radius $r$ and height $h$, then $r^2 + (h/2)^2 = R^2 \\implies r^2 = R^2 - \\frac{h^2}{4}$. Volume $V(h) = \\pi r^2 h = \\pi\\left(R^2 h - \\frac{h^3}{4}\\right)$. Setting $\\frac{dV}{dh} = \\pi\\left(R^2 - \\frac{3h^2}{4}\\right) = 0$ gives $h = \\frac{2R}{\\sqrt{3}}$ and $r^2 = \\frac{2R^2}{3}$. Thus $V_{\\max} = \\pi \\cdot \\frac{2R^2}{3} \\cdot \\frac{2R}{\\sqrt{3}} = \\frac{4\\pi R^3}{3\\sqrt{3}}$.",
	},
	{
		id: 43,
		text: "The value of the definite integral $\\int_{-\\pi/2}^{\\pi/2} \\frac{\\cos x}{1 + e^x}\\,dx$ is:",
		options: ["$0$", "$1$", "$2$", "$\\frac{\\pi}{2}$"],
		correctOption: 1,
		explanation:
			"Let $I = \\int_{-\\pi/2}^{\\pi/2} \\frac{\\cos x}{1 + e^x}\\,dx$. Using the property $\\int_{-a}^{a} f(x)\\,dx = \\int_{-a}^{a} f(-x)\\,dx$, we get $I = \\int_{-\\pi/2}^{\\pi/2} \\frac{\\cos x}{1 + e^{-x}}\\,dx = \\int_{-\\pi/2}^{\\pi/2} \\frac{e^x \\cos x}{1 + e^x}\\,dx$. Adding both expressions gives $2I = \\int_{-\\pi/2}^{\\pi/2} \\cos x\\,dx = [\\sin x]_{-\\pi/2}^{\\pi/2} = 2 \\implies I = 1$.",
	},
	{
		id: 44,
		text: "Evaluate the indefinite integral $\\int e^x \\left(\\frac{1 + \\sin x}{1 + \\cos x}\\right) dx$:",
		options: [
			"$e^x \\tan\\left(\\frac{x}{2}\\right) + C$",
			"$e^x \\cot\\left(\\frac{x}{2}\\right) + C$",
			"$e^x \\sec^2\\left(\\frac{x}{2}\\right) + C$",
			"$\\frac{1}{2} e^x \\tan\\left(\\frac{x}{2}\\right) + C$",
		],
		correctOption: 0,
		explanation:
			"Rewrite $\\frac{1 + \\sin x}{1 + \\cos x} = \\frac{1 + 2\\sin(x/2)\\cos(x/2)}{2\\cos^2(x/2)} = \\frac{1}{2}\\sec^2\\left(\\frac{x}{2}\\right) + \\tan\\left(\\frac{x}{2}\\right)$. Using $\\int e^x [f(x) + f'(x)]\\,dx = e^x f(x) + C$ with $f(x) = \\tan(x/2)$ and $f'(x) = \\frac{1}{2}\\sec^2(x/2)$, the integral equals $e^x \\tan\\left(\\frac{x}{2}\\right) + C$.",
	},
	{
		id: 45,
		text: "The area of the region bounded by the parabola $y^2 = 4ax$ and its latus rectum is:",
		options: [
			"$\\frac{4}{3}a^2$",
			"$\\frac{8}{3}a^2$",
			"$\\frac{16}{3}a^2$",
			"$\\frac{2}{3}a^2$",
		],
		correctOption: 1,
		explanation:
			"The latus rectum of $y^2 = 4ax$ is the line $x = a$. By symmetry about the $x$-axis, the enclosed area is $A = 2\\int_0^a \\sqrt{4ax}\\,dx = 4\\sqrt{a}\\left[\\frac{2}{3}x^{3/2}\\right]_0^a = \\frac{8}{3}a^2$.",
	},
];
