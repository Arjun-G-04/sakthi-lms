import type { Question } from "#/components/CbtSimulator/types";

export const iat2BiologyQuestions: Question[] = [
	{
		id: 46,
		text: "In an angiosperm, if the diploid chromosome number in a leaf cell is $2n = 24$, what will be the chromosome numbers in the synergid, primary endosperm nucleus (PEN), and nucellus cells, respectively?",
		options: ["$12, 36, 24$", "$12, 24, 24$", "$24, 36, 12$", "$12, 36, 12$"],
		correctOption: 0,
		explanation:
			"A leaf cell is diploid ($2n = 24$), so $n = 12$. The synergid is part of the haploid female gametophyte ($n = 12$). The primary endosperm nucleus (PEN) is formed by triple fusion of a haploid male gamete ($n$) with two haploid polar nuclei ($n + n$), making it triploid ($3n = 36$). Nucellus is maternal sporophytic tissue, hence diploid ($2n = 24$).",
	},
	{
		id: 47,
		text: "Which outbreeding device in flowering plants prevents BOTH autogamy and geitonogamy?",
		options: [
			"Monoecious condition, as seen in castor and maize",
			"Dioecious condition, as seen in papaya",
			"Dichogamy (protandry or protogyny) in bisexual flowers",
			"Herkogamy in bisexual flowers",
		],
		correctOption: 1,
		explanation:
			"In monoecious plants (castor, maize), male and female flowers are on the same plant, so autogamy is prevented but geitonogamy still occurs. In dioecious plants (papaya), male and female flowers are borne on separate plants, preventing both autogamy and geitonogamy.",
	},
	{
		id: 48,
		text: "During microsporogenesis in a typical angiosperm anther, how many meiotic divisions and subsequent mitotic divisions are required to produce $100$ mature $3$-celled pollen grains?",
		options: [
			"$25$ meiotic and $200$ mitotic divisions",
			"$25$ meiotic and $100$ mitotic divisions",
			"$100$ meiotic and $200$ mitotic divisions",
			"$50$ meiotic and $100$ mitotic divisions",
		],
		correctOption: 0,
		explanation:
			"Each microspore mother cell undergoes $1$ meiotic division to form $4$ haploid microspores, so $100$ microspores require $100/4 = 25$ meiotic divisions. To form a $3$-celled pollen grain, each microspore undergoes $1$ asymmetric mitosis (forming vegetative and generative cells) and the generative cell undergoes $1$ mitosis (forming $2$ male gametes)—i.e., $2$ mitotic divisions per pollen grain, totaling $200$ mitotic divisions.",
	},
	{
		id: 49,
		text: "In human males, which hormone acts directly on Sertoli cells to stimulate the secretion of factors required for spermiogenesis?",
		options: [
			"Luteinizing hormone (LH)",
			"Follicle stimulating hormone (FSH)",
			"Inhibin",
			"Human chorionic gonadotropin (hCG)",
		],
		correctOption: 1,
		explanation:
			"FSH acts on Sertoli cells and stimulates secretion of factors (such as androgen-binding protein) that aid in spermiogenesis. LH acts on Leydig (interstitial) cells to stimulate synthesis and secretion of androgens (testosterone).",
	},
	{
		id: 50,
		text: "During the human menstrual cycle, the rapid surge in Luteinizing Hormone (LH) around day $14$ is directly triggered by:",
		options: [
			"High levels of progesterone secreted by the corpus luteum",
			"Positive feedback from peak estrogen levels secreted by the growing Graafian follicle",
			"A sudden drop in GnRH secretion from the hypothalamus",
			"Release of hCG by the trophoblast",
		],
		correctOption: 1,
		explanation:
			"During the late follicular phase, the maturing Graafian follicle secretes high levels of estrogen, which exerts a positive feedback effect on the anterior pituitary and hypothalamus, triggering the LH surge that induces ovulation.",
	},
	{
		id: 51,
		text: "Which of the following statements about human embryonic development and parturition is INCORRECT?",
		options: [
			"The morula is an $8$- to $16$-celled solid ball of blastomeres formed by mitotic cleavage",
			"The inner cell mass of the blastocyst contains stem cells that differentiate into the embryo proper",
			"Oxytocin from the maternal posterior pituitary induces strong uterine contractions during parturition",
			"Relaxin is secreted exclusively by the fetal adrenal cortex to initiate labor",
		],
		correctOption: 3,
		explanation:
			"Relaxin is secreted by the ovary (corpus luteum) and placenta during later pregnancy, not by the fetal adrenal cortex. The fetal ejection reflex originates from the fully developed fetus and placenta, triggering maternal oxytocin release.",
	},
	{
		id: 52,
		text: "In a dihybrid cross in *Drosophila* involving two X-linked genes (yellow body $y$ and white eye $w$), Morgan observed only $1.3\\%$ recombinant progeny, whereas for white eye ($w$) and miniature wing ($m$), he observed $37.2\\%$ recombinant progeny. This difference occurs because:",
		options: [
			"Genes $y$ and $w$ are more tightly linked on the X chromosome than genes $w$ and $m$",
			"Genes $w$ and $m$ are located on different autosomes and assort independently",
			"Crossing over occurs more frequently in male *Drosophila* than in females",
			"The $y$ allele is epistatic over the $m$ allele",
		],
		correctOption: 0,
		explanation:
			"Both pairs of genes are on the X chromosome, but the physical distance between $y$ and $w$ is much smaller than between $w$ and $m$. Tighter linkage reduces the frequency of crossing over and recombination.",
	},
	{
		id: 53,
		text: "A colour-blind man marries a woman who has normal vision, but her father was colour-blind. What is the probability that their first child will be a colour-blind son?",
		options: ["$50\\%$", "$25\\%$", "$12.5\\%$", "$0\\%$"],
		correctOption: 1,
		explanation:
			"Colour blindness is X-linked recessive. The man is $X^c Y$. The woman has normal vision but her father was $X^c Y$, so she must be a carrier ($X^C X^c$). The cross $X^C X^c \\times X^c Y$ yields $4$ equally likely outcomes: $X^C X^c$ (carrier daughter), $X^c X^c$ (colour-blind daughter), $X^C Y$ (normal son), and $X^c Y$ (colour-blind son). Thus the probability of a colour-blind son among all children is $1/4 = 25\\%$.",
	},
	{
		id: 54,
		text: "Which genetic disorder is characterized by a $47, \\text{XXY}$ karyotype, tall stature, gynecomastia, and sterile male phenotype?",
		options: [
			"Turner's syndrome",
			"Klinefelter's syndrome",
			"Down's syndrome",
			"Edwards' syndrome",
		],
		correctOption: 1,
		explanation:
			"Klinefelter's syndrome is caused by an additional copy of the X chromosome ($44 + \\text{XXY} = 47$), resulting in a sterile male with overall masculine development along with feminine features such as gynecomastia.",
	},
	{
		id: 55,
		text: "In the *lac* operon of *Escherichia coli*, what happens when lactose is present in the growth medium?",
		options: [
			"Allolactose binds to the repressor protein, inactivating it so that RNA polymerase can transcribe the structural genes *lacZ*, *lacY*, and *lacA*",
			"Lactose binds directly to the operator region, displacing RNA polymerase",
			"The *lacI* gene stops producing mRNA, permanently halting repressor synthesis",
			"cAMP-CAP complex degrades $\\beta$-galactosidase to prevent glucose accumulation",
		],
		correctOption: 0,
		explanation:
			"Allolactose (an isomer of lactose) acts as the inducer. It binds to the *lac* repressor protein, inducing a conformational change that prevents the repressor from binding the operator, thereby allowing RNA polymerase to transcribe *lacZ*, *lacY*, and *lacA*.",
	},
	{
		id: 56,
		text: "In the Meselson-Stahl experiment using $^{15}\\text{N}$ and $^{14}\\text{N}$ isotopes in *E. coli*, after TWO generations of growth in $^{14}\\text{N}$ medium (starting from fully heavy $^{15}\\text{N}$-DNA), what proportions of DNA bands are observed upon CsCl density-gradient centrifugation?",
		options: [
			"$100\\%$ hybrid ($^{15}\\text{N}-^{14}\\text{N}$) DNA",
			"$50\\%$ hybrid ($^{15}\\text{N}-^{14}\\text{N}$) and $50\\%$ light ($^{14}\\text{N}-^{14}\\text{N}$) DNA",
			"$25\\%$ heavy ($^{15}\\text{N}-^{15}\\text{N}$), $50\\%$ hybrid, and $25\\%$ light DNA",
			"$25\\%$ hybrid and $75\\%$ light DNA",
		],
		correctOption: 1,
		explanation:
			"In semiconservative replication: Generation 0 = $100\\%$ heavy ($^{15}\\text{N}-^{15}\\text{N}$). Generation 1 in $^{14}\\text{N}$ = $100\\%$ hybrid ($^{15}\\text{N}-^{14}\\text{N}$). Generation 2 in $^{14}\\text{N}$ = $50\\%$ hybrid ($^{15}\\text{N}-^{14}\\text{N}$) and $50\\%$ light ($^{14}\\text{N}-^{14}\\text{N}$).",
	},
	{
		id: 57,
		text: "Which of the following Assisted Reproductive Technologies (ART) involves transferring an ovum collected from a donor into the fallopian tube of another female who cannot produce one, but can provide a suitable environment for fertilization and further development?",
		options: [
			"ZIFT (Zygote Intra Fallopian Transfer)",
			"GIFT (Gamete Intra Fallopian Transfer)",
			"ICSI (Intracytoplasmic Sperm Injection)",
			"IUT (Intra Uterine Transfer)",
		],
		correctOption: 1,
		explanation:
			"GIFT (Gamete Intra Fallopian Transfer) transfers an unfertilized ovum from a donor into the fallopian tube of a recipient female where in vivo fertilization occurs. ZIFT transfers a zygote or early embryo (up to 8 blastomeres) formed in vitro.",
	},
	{
		id: 58,
		text: "How do copper-releasing intrauterine devices (IUDs) such as CuT and Multiload 375 primarily prevent pregnancy?",
		options: [
			"By suppressing ovulation via continuous release of progestogens",
			"By releasing $\\text{Cu}^{2+}$ ions that suppress sperm motility and fertilizing capacity, alongside increasing phagocytosis of sperms within the uterus",
			"By forming a physical barrier over the cervix that blocks menstrual flow",
			"By inducing luteolysis of the corpus luteum immediately after ovulation",
		],
		correctOption: 1,
		explanation:
			"Copper-releasing IUDs increase phagocytosis of spermatozoa within the uterus and release $\\text{Cu}^{2+}$ ions that suppress sperm motility and their fertilizing capacity. Hormone-releasing IUDs (e.g., LNG-20) make the uterus unsuitable for implantation and the cervix hostile to sperms.",
	},
	{
		id: 59,
		text: "In a large, randomly mating population in Hardy-Weinberg equilibrium, the frequency of a recessive autosomal phenotype ($aa$) is $0.09$. What is the expected frequency of heterozygous carriers ($Aa$) in this population?",
		options: ["$0.21$", "$0.42$", "$0.49$", "$0.70$"],
		correctOption: 1,
		explanation:
			"Given $q^2 = 0.09$, the recessive allele frequency is $q = \\sqrt{0.09} = 0.3$. Since $p + q = 1$, $p = 0.7$. The frequency of heterozygotes ($Aa$) is $2pq = 2 \\times 0.7 \\times 0.3 = 0.42$.",
	},
	{
		id: 60,
		text: "Which pair of structures represents analogous organs resulting from convergent evolution?",
		options: [
			"Forelimbs of whale, bat, cheetah, and human",
			"Thorn of *Bougainvillea* and tendril of *Cucurbita*",
			"Wings of butterfly and wings of bird",
			"Vertebrate hearts and vertebrate brains",
		],
		correctOption: 2,
		explanation:
			"Wings of a butterfly (chitinous exoskeleton extension) and wings of a bird (modified pentadactyl forelimb) have different anatomical origins and structures but perform the same function (flight), illustrating analogous structures and convergent evolution. The other three pairs are homologous.",
	},
];
