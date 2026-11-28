import type { Question } from "#/components/CbtSimulator/types";

export const structuralOrganisationQuestionsPart1: Question[] = [
	{
		id: 1,
		text: "Which of the following simple epithelia is composed of a single thin layer of flattened cells with irregular boundaries and is involved in forming a diffusion boundary?",
		options: [
			"Simple cuboidal epithelium",
			"Simple squamous epithelium",
			"Simple columnar epithelium",
			"Pseudostratified epithelium",
		],
		correctOption: 1,
		explanation:
			"Simple squamous epithelium consists of a single thin layer of flattened cells with irregular boundaries. It is found in the walls of blood vessels and air sacs (alveoli) of lungs, where it forms a diffusion boundary.",
	},
	{
		id: 2,
		text: "The epithelium lining the proximal convoluted tubule (PCT) of the nephron in the kidney is:",
		options: [
			"Squamous epithelium with cilia",
			"Columnar epithelium with goblet cells",
			"Cuboidal epithelium with microvilli",
			"Compound epithelium without basement membrane",
		],
		correctOption: 2,
		explanation:
			"The epithelium of the proximal convoluted tubule (PCT) of nephron in the kidney has microvilli (brush border) on simple cuboidal cells to increase the surface area for reabsorption.",
	},
	{
		id: 3,
		text: "Read the following statements regarding simple columnar epithelium:\nStatement I: It is composed of a single layer of tall and slender cells whose nuclei are located at the base.\nStatement II: Its free surface may have microvilli, and it lines the inner surface of the stomach and intestine.",
		options: [
			"Both Statement I and Statement II are correct",
			"Both Statement I and Statement II are incorrect",
			"Statement I is correct but Statement II is incorrect",
			"Statement I is incorrect but Statement II is correct",
		],
		correctOption: 0,
		explanation:
			"Simple columnar epithelium consists of tall, slender cells with basal nuclei. Their free surfaces may bear microvilli, and they line the stomach and intestine to aid in secretion and absorption.",
	},
	{
		id: 4,
		text: "Ciliated epithelium is mainly present in the inner surface of hollow organs like:",
		options: [
			"Stomach and intestine",
			"Alveoli and blood vessels",
			"Bronchioles and fallopian tubes",
			"PCT and salivary gland ducts",
		],
		correctOption: 2,
		explanation:
			"If columnar or cuboidal cells bear cilia on their free surface, they are called ciliated epithelium. Their function is to move particles or mucus in a specific direction, mainly in bronchioles and fallopian tubes.",
	},
	{
		id: 5,
		text: "Goblet cells of the alimentary canal are modified from:",
		options: [
			"Compound epithelial cells",
			"Squamous epithelial cells",
			"Columnar epithelial cells",
			"Chondrocytes",
		],
		correctOption: 2,
		explanation:
			"Goblet cells are unicellular glandular epithelium derived from modified columnar cells that secrete mucus in the alimentary canal.",
	},
	{
		id: 6,
		text: "Which of the following is an example of a multicellular exocrine gland?",
		options: [
			"Goblet cell",
			"Salivary gland",
			"Pituitary gland",
			"Thyroid gland",
		],
		correctOption: 1,
		explanation:
			"Salivary gland consists of a cluster of cells (multicellular) and pours its secretion through ducts, making it a multicellular exocrine gland. Goblet cells are unicellular.",
	},
	{
		id: 7,
		text: "The main function of compound epithelium is to:",
		options: [
			"Facilitate rapid diffusion of gases",
			"Provide protection against chemical and mechanical stresses",
			"Secrete digestive enzymes into the gut lumen",
			"Absorb nutrients in the small intestine",
		],
		correctOption: 1,
		explanation:
			"Compound epithelium is made of more than one layer of cells and thus has a limited role in secretion and absorption. Its main function is to provide protection against chemical and mechanical stresses (e.g., dry skin surface, buccal cavity, pharynx).",
	},
	{
		id: 8,
		text: "Match List I (Cell Junction) with List II (Function):\nA. Tight junctions — 1. Perform cementing to keep neighbouring cells together\nB. Adhering junctions — 2. Facilitate cells to communicate by connecting cytoplasm\nC. Gap junctions — 3. Help to stop substances from leaking across a tissue",
		options: [
			"A-3, B-1, C-2",
			"A-1, B-3, C-2",
			"A-2, B-1, C-3",
			"A-3, B-2, C-1",
		],
		correctOption: 0,
		explanation:
			"Tight junctions prevent leakage across a tissue; adhering junctions perform cementing between neighbouring cells; gap junctions connect cytoplasm of adjoining cells for rapid transfer of ions and small molecules.",
	},
	{
		id: 9,
		text: "Which of the following connective tissues does NOT secrete fibres of structural proteins called collagen or elastin?",
		options: ["Areolar tissue", "Adipose tissue", "Cartilage", "Blood"],
		correctOption: 3,
		explanation:
			"In all connective tissues except blood, the cells secrete fibres of structural proteins called collagen or elastin, which provide strength, elasticity, and flexibility to the tissue.",
	},
	{
		id: 10,
		text: "Which type of tissue serves as a support framework for epithelium and contains fibroblasts, macrophages, and mast cells?",
		options: [
			"Dense regular connective tissue",
			"Areolar tissue",
			"Adipose tissue",
			"Dense irregular connective tissue",
		],
		correctOption: 1,
		explanation:
			"Areolar tissue is a loose connective tissue present beneath the skin. It often serves as a support framework for epithelium and contains fibroblasts, macrophages, and mast cells.",
	},
	{
		id: 11,
		text: "In dense regular connective tissue, collagen fibres are present in rows between many parallel bundles of fibres. Examples of this tissue include:",
		options: [
			"Skin and cartilage",
			"Tendons and ligaments",
			"Areolar and adipose tissues",
			"Bone and blood",
		],
		correctOption: 1,
		explanation:
			"Tendons (attach skeletal muscles to bones) and ligaments (attach one bone to another) are classic examples of dense regular connective tissue.",
	},
	{
		id: 12,
		text: "Assertion (A): Dense irregular connective tissue has fibroblasts and many fibres (mostly collagen) that are oriented differently.\nReason (R): This tissue is present in the skin.",
		options: [
			"Both A and R are true and R is the correct explanation of A",
			"Both A and R are true but R is NOT the correct explanation of A",
			"A is true but R is false",
			"A is false but R is true",
		],
		correctOption: 1,
		explanation:
			"Both Assertion and Reason are factually true according to NCERT, but the presence of dense irregular connective tissue in the skin is an example/location, not the reason why its fibres are oriented differently.",
	},
	{
		id: 13,
		text: "The intercellular material of cartilage is:",
		options: [
			"Hard and non-pliable, rich in calcium salts",
			"Solid and pliable, and resists compression",
			"Fluid matrix containing plasma and formed elements",
			"Semi-fluid ground substance lacking collagen fibres",
		],
		correctOption: 1,
		explanation:
			"The intercellular material of cartilage is solid and pliable and resists compression. Cells of this tissue (chondrocytes) are enclosed in small cavities within the matrix secreted by them.",
	},
	{
		id: 14,
		text: "Identify the incorrect statement regarding bone tissue:",
		options: [
			"Bones have a hard and non-pliable ground substance rich in calcium salts and collagen fibres.",
			"Bone cells (osteocytes) are present in the spaces called lacunae.",
			"Limb bones such as the long bones of the legs serve weight-bearing functions.",
			"Most of the cartilage in vertebrate embryos is replaced by adipose tissue in adults.",
		],
		correctOption: 3,
		explanation:
			"Most of the cartilages in vertebrate embryos are replaced by bones (not adipose tissue) in adults. All other statements accurately describe bone tissue.",
	},
	{
		id: 15,
		text: "Cartilage is present in all of the following sites in adult humans EXCEPT:",
		options: [
			"Tip of nose and outer ear joints",
			"Between adjacent bones of the vertebral column",
			"Walls of blood vessels",
			"Limbs and hands in adults",
		],
		correctOption: 2,
		explanation:
			"In adults, cartilage is present in the tip of nose, outer ear joints, between adjacent bones of the vertebral column, limbs, and hands. Walls of blood vessels are lined by simple squamous epithelium and smooth muscle.",
	},
	{
		id: 16,
		text: "Which of the following features is characteristic of smooth muscle fibres?",
		options: [
			"Cylindrical, unbranched, and multinucleated",
			"Fusiform (taper at both ends), unbranched, and uninucleate",
			"Branched, striated, and connected by intercalated discs",
			"Voluntary control and attached to skeletal bones",
		],
		correctOption: 1,
		explanation:
			"Smooth muscle fibres taper at both ends (fusiform) and do not show striations. They are unbranched, uninucleate, and involuntary, found in walls of internal organs like blood vessels, stomach, and intestine.",
	},
	{
		id: 17,
		text: "Communication junctions (intercalated discs) at some fusion points allow the cells to contract as a unit in:",
		options: [
			"Skeletal muscle tissue",
			"Smooth muscle tissue",
			"Cardiac muscle tissue",
			"Dense regular connective tissue",
		],
		correctOption: 2,
		explanation:
			"Cardiac muscle tissue is a contractile tissue present only in the heart. Cell junctions fuse the plasma membranes of cardiac muscle cells and make them stick together. Intercalated discs allow cells to contract as a unit.",
	},
	{
		id: 18,
		text: "In neural tissue, which cells make up more than one-half the volume of neural tissue in our body and protect and support neurons?",
		options: ["Schwann cells only", "Neuroglia", "Myocytes", "Fibroblasts"],
		correctOption: 1,
		explanation:
			"Neuroglial cells make up more than one-half the volume of neural tissue in our body. They protect and support the excitable neurons.",
	},
	{
		id: 19,
		text: "How many of the following structures are lined by compound epithelium?\n(i) Dry surface of skin\n(ii) Moist surface of buccal cavity\n(iii) Pharynx\n(iv) Inner lining of ducts of salivary glands\n(v) Inner lining of pancreatic ducts",
		options: ["Two", "Three", "Four", "Five"],
		correctOption: 3,
		explanation:
			"All five listed structures — dry surface of skin, moist surface of buccal cavity, pharynx, inner lining of ducts of salivary glands, and pancreatic ducts — are lined by compound epithelium.",
	},
	{
		id: 20,
		text: "Which of the following statements about Rana tigrina (the most common species of frog found in India) is INCORRECT?",
		options: [
			"Frogs are poikilotherms, meaning their body temperature varies with the temperature of the environment.",
			"They have the ability to change the colour to hide them from their enemies (camouflage), a protective coloration called mimicry.",
			"During peak summer and winter, they take shelter in deep burrows to protect them from extreme heat and cold.",
			"Frogs are ureotelic and excrete nitrogenous wastes mainly in the form of uric acid.",
		],
		correctOption: 3,
		explanation:
			"Frogs excrete urea and thus are ureotelic animals, NOT uricotelic (they do not excrete uric acid as the main nitrogenous waste).",
	},
	{
		id: 21,
		text: "The skin of a frog is smooth and slippery due to the presence of:",
		options: [
			"Scales",
			"Mucus",
			"Chitinous cuticle",
			"Keratinised stratum corneum",
		],
		correctOption: 1,
		explanation:
			"The skin of a frog is smooth and slippery due to the presence of mucus. It is always maintained in a moist condition and lacks scales.",
	},
	{
		id: 22,
		text: "Which of the following correctly distinguishes a male frog from a female frog?",
		options: [
			"Presence of tympanum and nictitating membrane",
			"Presence of sound-producing vocal sacs and a copulatory pad on the first digit of the forelimbs",
			"Presence of five digits in forelimbs and four digits in hindlimbs",
			"Presence of webbed digits in forelimbs",
		],
		correctOption: 1,
		explanation:
			"Male frogs can be distinguished by the presence of sound-producing vocal sacs and a copulatory pad on the first digit of the forelimbs, which are absent in female frogs. Forelimbs have 4 digits and hindlimbs have 5 webbed digits in both sexes.",
	},
	{
		id: 23,
		text: "In frogs, the alimentary canal is short because:",
		options: [
			"They lack a stomach and duodenum",
			"They are carnivores and hence the length of intestine is reduced",
			"Digestion occurs entirely outside the body",
			"They absorb nutrients directly through the skin",
		],
		correctOption: 1,
		explanation:
			"Frogs are carnivores; meat/animal food is easier to digest than plant cellulose, hence the length of the intestine and overall alimentary canal is short.",
	},
	{
		id: 24,
		text: "Trace the correct sequence of passage of food in the alimentary canal of a frog:",
		options: [
			"Mouth -> Buccal cavity -> Pharynx -> Oesophagus -> Stomach -> Intestine -> Rectum -> Cloaca",
			"Mouth -> Pharynx -> Buccal cavity -> Oesophagus -> Gizzard -> Stomach -> Intestine -> Cloaca",
			"Mouth -> Buccal cavity -> Oesophagus -> Crop -> Stomach -> Intestine -> Anus",
			"Mouth -> Pharynx -> Oesophagus -> Stomach -> Rectum -> Intestine -> Cloaca",
		],
		correctOption: 0,
		explanation:
			"In frogs, the mouth opens into the buccal cavity that leads to the oesophagus through pharynx. Oesophagus opens into stomach, followed by intestine, rectum, and finally opens outside by the cloaca.",
	},
	{
		id: 25,
		text: "In a frog, bile stored in the gall bladder is released into the duodenum through the:",
		options: [
			"Hepatic duct directly",
			"Common bile duct",
			"Pancreatic duct alone",
			"Cystic duct opening into stomach",
		],
		correctOption: 1,
		explanation:
			"Liver secretes bile that is stored in the gall bladder. Pancreas produces pancreatic juice. Bile and pancreatic juices are carried to the duodenum through a common bile duct.",
	},
	{
		id: 26,
		text: "During aestivation and hibernation, gaseous exchange in frogs takes place through:",
		options: [
			"Lungs only",
			"Buccal cavity only",
			"Skin (cutaneous respiration)",
			"Gills",
		],
		correctOption: 2,
		explanation:
			"During aestivation (summer sleep) and hibernation (winter sleep), frogs remain buried in deep burrows and respire exclusively through their moist skin (cutaneous respiration).",
	},
	{
		id: 27,
		text: "Which of the following statements about the heart of a frog is CORRECT?",
		options: [
			"It is a four-chambered muscular structure covered by pericardium.",
			"A triangular structure called sinus venosus joins the left atrium.",
			"The ventricle opens into a sac-like conus arteriosus on the ventral side of the heart.",
			"It receives only oxygenated blood from the vena cava.",
		],
		correctOption: 2,
		explanation:
			"Frog heart is three-chambered (two atria and one ventricle). Sinus venosus (triangular) joins the right atrium and receives blood from vena cava. Ventricle opens into a sac-like conus arteriosus on the ventral side.",
	},
	{
		id: 28,
		text: "In frogs, the special venous connection between the kidney and lower parts of the body is called:",
		options: [
			"Hepatic portal system",
			"Renal portal system",
			"Pulmonary circulation",
			"Coronary system",
		],
		correctOption: 1,
		explanation:
			"Frogs have two special venous connections: the hepatic portal system (between liver and intestine) and the renal portal system (between kidney and lower parts of the body).",
	},
	{
		id: 29,
		text: "Which of the following correctly describes the RBCs (erythrocytes) of a frog?",
		options: [
			"Enucleated and biconcave",
			"Nucleated and contain haemoglobin",
			"Enucleated and lack haemoglobin",
			"Nucleated and lack haemoglobin",
		],
		correctOption: 1,
		explanation:
			"Unlike mature mammalian RBCs, the RBCs of frogs are nucleated and contain the red-coloured respiratory pigment haemoglobin.",
	},
	{
		id: 30,
		text: "In a male frog, the ureters act as urinogenital ducts because:",
		options: [
			"They carry both urine and ova to the cloaca",
			"They carry both sperms and urine, opening into the cloaca",
			"They open directly into the Bidder's canal without joining kidneys",
			"They secrete seminal fluid and bile",
		],
		correctOption: 1,
		explanation:
			"In male frogs, vasa efferentia (10–12 in number) arise from testes, enter the kidneys, and open into Bidder's canal, which communicates with the urinogenital duct (ureter) that comes out of the kidneys and opens into the cloaca.",
	},
];
