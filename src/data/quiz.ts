import type { TopicId } from './topics'

export interface QuizQuestion {
  id: string
  topic: TopicId
  question: string
  options: [string, string, string, string]
  /** index into options */
  answer: 0 | 1 | 2 | 3
  explanation: string
}

export const QUIZ_BANK: QuizQuestion[] = [
  // ——— Carbohydrates ———
  {
    id: 'c1',
    topic: 'carbohydrates',
    question: 'Which of the following is a non-reducing sugar?',
    options: ['Maltose', 'Lactose', 'Sucrose', 'Glucose'],
    answer: 2,
    explanation:
      'In sucrose the glycosidic bond joins C1 of α-glucose and C2 of β-fructose, so neither free aldehyde nor ketone group is available to reduce Fehling’s or Tollens’ reagent.',
  },
  {
    id: 'c2',
    topic: 'carbohydrates',
    question: 'Glucose on prolonged heating with HI gives:',
    options: ['n-Hexane', 'Gluconic acid', 'Saccharic acid', 'Sorbitol'],
    answer: 0,
    explanation:
      'Formation of n-hexane shows that the six carbon atoms of glucose are linked in a straight chain.',
  },
  {
    id: 'c3',
    topic: 'carbohydrates',
    question: 'Oxidation of glucose with bromine water gives:',
    options: ['Saccharic acid', 'Gluconic acid', 'Glucose pentaacetate', 'n-Hexane'],
    answer: 1,
    explanation:
      'Bromine water is a mild oxidising agent that converts the –CHO group to –COOH, forming gluconic acid. This proves the carbonyl group is an aldehyde.',
  },
  {
    id: 'c4',
    topic: 'carbohydrates',
    question: 'Acetylation of glucose with acetic anhydride gives glucose pentaacetate. This confirms the presence of:',
    options: [
      'One aldehyde group',
      'Five –OH groups',
      'A straight carbon chain',
      'A primary alcohol group',
    ],
    answer: 1,
    explanation:
      'Pentaacetate means five acetyl groups were added, so glucose has five –OH groups. Since it is stable, they are on different carbon atoms.',
  },
  {
    id: 'c5',
    topic: 'carbohydrates',
    question: 'Glucose and nitric acid give saccharic acid. This shows glucose contains:',
    options: [
      'A ketone group',
      'A secondary alcohol group',
      'A primary alcohol group',
      'A six-membered ring',
    ],
    answer: 2,
    explanation:
      'Both the –CHO and the terminal –CH₂OH are oxidised to –COOH, giving a dicarboxylic acid. Oxidation of –CH₂OH to –COOH points to a primary alcohol group.',
  },
  {
    id: 'c6',
    topic: 'carbohydrates',
    question: 'α-D-glucose and β-D-glucose differ in configuration at:',
    options: ['C1', 'C2', 'C4', 'C5'],
    answer: 0,
    explanation:
      'The two cyclic hemiacetal forms differ only in the orientation of –OH at C1, the anomeric carbon. Such isomers are called anomers.',
  },
  {
    id: 'c7',
    topic: 'carbohydrates',
    question: 'Which observation does NOT fit the open-chain structure of glucose?',
    options: [
      'Glucose reduces Tollens’ reagent',
      'Glucose does not give the Schiff’s test',
      'Glucose forms an oxime with hydroxylamine',
      'Glucose reacts with HCN',
    ],
    answer: 1,
    explanation:
      'Despite having an aldehyde group, glucose does not give Schiff’s test or the 2,4-DNP test and does not form the hydrogensulphite addition product. These facts led to the cyclic structure.',
  },
  {
    id: 'c8',
    topic: 'carbohydrates',
    question: 'Cellulose is a straight-chain polysaccharide made of:',
    options: [
      'α-D-glucose units',
      'β-D-glucose units',
      'β-D-fructose units',
      'α-D-galactose units',
    ],
    answer: 1,
    explanation:
      'Cellulose is built from β-D-glucose units joined by C1–C4 glycosidic linkages. Humans lack the enzyme to break β-linkages.',
  },
  {
    id: 'c9',
    topic: 'carbohydrates',
    question: 'Lactose on hydrolysis gives:',
    options: [
      'Glucose and fructose',
      'Two units of glucose',
      'β-D-galactose and β-D-glucose',
      'Galactose and fructose',
    ],
    answer: 2,
    explanation:
      'Lactose (milk sugar) is formed from β-D-galactose and β-D-glucose, linked between C1 of galactose and C4 of glucose.',
  },
  {
    id: 'c10',
    topic: 'carbohydrates',
    question: 'The storage polysaccharide in animals, sometimes called “animal starch”, is:',
    options: ['Amylose', 'Cellulose', 'Glycogen', 'Amylopectin'],
    answer: 2,
    explanation:
      'Glycogen is stored in the liver, muscles and brain. Its structure is similar to amylopectin but even more highly branched.',
  },
  {
    id: 'c11',
    topic: 'carbohydrates',
    question: 'Hydrolysis of sucrose is called inversion because:',
    options: [
      'The sugar changes from solid to liquid',
      'Sign of optical rotation changes from (+) to (–)',
      'Glucose turns into fructose',
      'The glycosidic bond is reversed',
    ],
    answer: 1,
    explanation:
      'Sucrose is dextrorotatory, but the mixture formed (glucose +52.5°, fructose –92.4°) is laevorotatory overall. The product is called invert sugar.',
  },
  {
    id: 'c12',
    topic: 'carbohydrates',
    question: 'Amylopectin differs from amylose because amylopectin:',
    options: [
      'Is water soluble',
      'Has only C1–C4 linkages',
      'Is branched, with C1–C6 linkages at branch points',
      'Is made of β-D-glucose',
    ],
    answer: 2,
    explanation:
      'Amylopectin (80–85% of starch) is insoluble and branched: C1–C4 links in the chain and C1–C6 links at the branches. Amylose is unbranched and water soluble.',
  },
  {
    id: 'c13',
    topic: 'carbohydrates',
    question: 'Fructose exists in a cyclic form called:',
    options: [
      'Pyranose (six-membered)',
      'Furanose (five-membered)',
      'Pentose (five carbons)',
      'Hexagonal ring with C1–C5 link',
    ],
    answer: 1,
    explanation:
      'The –OH at C5 adds to the C2 ketone group, giving a five-membered ring named furanose by analogy with furan.',
  },
  {
    id: 'c14',
    topic: 'carbohydrates',
    question: 'Maltose is composed of:',
    options: [
      'Two α-D-glucose units linked C1–C4',
      'Two β-D-glucose units linked C1–C6',
      'α-D-glucose and β-D-fructose',
      'Galactose and glucose',
    ],
    answer: 0,
    explanation:
      'Maltose has two α-D-glucose units: C1 of one is linked to C4 of the other. The free aldehyde can form at C1 of the second unit, so maltose is reducing.',
  },
  // ——— Proteins ———
  {
    id: 'p1',
    topic: 'proteins',
    question: 'The only naturally occurring α-amino acid that is optically inactive is:',
    options: ['Alanine', 'Glycine', 'Valine', 'Lysine'],
    answer: 1,
    explanation:
      'In glycine the side chain R is H, so the α-carbon carries two hydrogens and is not chiral.',
  },
  {
    id: 'p2',
    topic: 'proteins',
    question: 'The bond that links amino acids in a protein is:',
    options: ['Glycosidic bond', 'Phosphodiester bond', 'Peptide bond', 'Hydrogen bond'],
    answer: 2,
    explanation:
      'A peptide bond (–CO–NH–) forms between the –COOH of one amino acid and the –NH₂ of the next, with loss of water.',
  },
  {
    id: 'p3',
    topic: 'proteins',
    question: 'α-Helix and β-pleated sheet are examples of which level of protein structure?',
    options: ['Primary', 'Secondary', 'Tertiary', 'Quaternary'],
    answer: 1,
    explanation:
      'Secondary structure is the shape a polypeptide chain takes because of regular hydrogen bonding between –CO– and –NH– groups of the backbone.',
  },
  {
    id: 'p4',
    topic: 'proteins',
    question: 'During denaturation of a protein, which structure remains intact?',
    options: ['Primary', 'Secondary', 'Tertiary', 'Quaternary'],
    answer: 0,
    explanation:
      'Heat or pH changes unfold the globules and uncoil helices, but peptide bonds are not broken, so the amino acid sequence (primary structure) survives.',
  },
  {
    id: 'p5',
    topic: 'proteins',
    question: 'Which of these is an essential amino acid?',
    options: ['Glycine', 'Alanine', 'Lysine', 'Glutamic acid'],
    answer: 2,
    explanation:
      'Lysine cannot be synthesised in the body and must come from the diet. Glycine, alanine and glutamic acid are non-essential.',
  },
  {
    id: 'p6',
    topic: 'proteins',
    question: 'In aqueous solution, an amino acid exists mainly as:',
    options: ['A free radical', 'A zwitterion', 'An anhydride', 'A neutral molecule only'],
    answer: 1,
    explanation:
      'The –COOH loses a proton and the –NH₂ accepts it, giving a dipolar ion (zwitterion). This is why amino acids behave like salts with high melting points.',
  },
  {
    id: 'p7',
    topic: 'proteins',
    question: 'Keratin in hair and wool is an example of:',
    options: ['Globular protein', 'Fibrous protein', 'Enzyme', 'Hormone'],
    answer: 1,
    explanation:
      'Fibrous proteins have long parallel chains held by hydrogen and disulphide bonds; they are generally insoluble. Keratin and myosin are examples.',
  },
  {
    id: 'p8',
    topic: 'proteins',
    question: 'Haemoglobin, made of four polypeptide subunits, illustrates:',
    options: ['Primary structure', 'Secondary structure', 'Tertiary structure', 'Quaternary structure'],
    answer: 3,
    explanation:
      'Quaternary structure is the spatial arrangement of two or more polypeptide subunits with respect to each other.',
  },
  {
    id: 'p9',
    topic: 'proteins',
    question: 'Coagulation of egg white on boiling is an example of:',
    options: ['Hydrolysis', 'Denaturation', 'Inversion', 'Mutarotation'],
    answer: 1,
    explanation:
      'Heat disrupts the hydrogen bonds that hold globular albumin in shape, so the protein unfolds and coagulates. Curdling of milk is another example.',
  },
  // ——— Enzymes ———
  {
    id: 'e1',
    topic: 'enzymes',
    question: 'Enzymes speed up reactions by:',
    options: [
      'Increasing the activation energy',
      'Decreasing the activation energy',
      'Shifting the equilibrium',
      'Raising the temperature of the cell',
    ],
    answer: 1,
    explanation:
      'Enzymes provide an alternative path with lower activation energy. For sucrose hydrolysis, Ea falls from 6.22 kJ mol⁻¹ (acid) to 2.15 kJ mol⁻¹ (sucrase).',
  },
  {
    id: 'e2',
    topic: 'enzymes',
    question: 'The enzyme that converts maltose into glucose is:',
    options: ['Invertase', 'Maltase', 'Zymase', 'Pepsin'],
    answer: 1,
    explanation: 'Maltase hydrolyses maltose into two molecules of glucose.',
  },
  {
    id: 'e3',
    topic: 'enzymes',
    question: 'Chemically, most enzymes are:',
    options: ['Fibrous proteins', 'Globular proteins', 'Lipids', 'Polysaccharides'],
    answer: 1,
    explanation:
      'Almost all enzymes are globular proteins, and their folded 3D shape creates the active site that makes them specific.',
  },
  {
    id: 'e4',
    topic: 'enzymes',
    question: 'Invertase catalyses the conversion of:',
    options: [
      'Starch → maltose',
      'Sucrose → glucose + fructose',
      'Glucose → ethanol',
      'Protein → amino acids',
    ],
    answer: 1,
    explanation: 'Invertase hydrolyses sucrose into an equimolar mixture of glucose and fructose.',
  },
  // ——— Vitamins ———
  {
    id: 'v1',
    topic: 'vitamins',
    question: 'Deficiency of vitamin C causes:',
    options: ['Rickets', 'Scurvy', 'Beriberi', 'Night blindness'],
    answer: 1,
    explanation: 'Vitamin C (ascorbic acid) deficiency causes scurvy, marked by bleeding gums.',
  },
  {
    id: 'v2',
    topic: 'vitamins',
    question: 'Which group contains only fat-soluble vitamins?',
    options: ['A, D, E, K', 'B₁, B₂, C', 'A, B, C, D', 'C, D, E, K'],
    answer: 0,
    explanation:
      'Vitamins A, D, E and K are fat soluble and are stored in the liver and adipose tissue.',
  },
  {
    id: 'v3',
    topic: 'vitamins',
    question: 'Which water-soluble vitamin can be stored in the body?',
    options: ['Vitamin C', 'Vitamin B₁', 'Vitamin B₁₂', 'Vitamin B₆'],
    answer: 2,
    explanation:
      'Water-soluble vitamins are generally excreted in urine and must be supplied regularly — vitamin B₁₂ is the exception.',
  },
  {
    id: 'v4',
    topic: 'vitamins',
    question: 'Beriberi is caused by deficiency of:',
    options: ['Riboflavin (B₂)', 'Thiamine (B₁)', 'Pyridoxine (B₆)', 'Vitamin K'],
    answer: 1,
    explanation: 'Thiamine (vitamin B₁) deficiency causes beriberi, a loss of appetite and retarded growth.',
  },
  {
    id: 'v5',
    topic: 'vitamins',
    question: 'Increased blood clotting time is a symptom of deficiency of:',
    options: ['Vitamin A', 'Vitamin E', 'Vitamin K', 'Vitamin D'],
    answer: 2,
    explanation: 'Vitamin K is needed for blood clotting; green leafy vegetables are a good source.',
  },
  {
    id: 'v6',
    topic: 'vitamins',
    question: 'Pernicious anaemia results from a deficiency of:',
    options: ['Vitamin B₁₂', 'Vitamin B₆', 'Vitamin C', 'Vitamin A'],
    answer: 0,
    explanation:
      'Vitamin B₁₂ deficiency causes pernicious anaemia (RBCs deficient in haemoglobin). Sources include meat, fish, egg and curd.',
  },
  // ——— Nucleic acids ———
  {
    id: 'n1',
    topic: 'nucleic-acids',
    question: 'Which base is present in RNA but not in DNA?',
    options: ['Adenine', 'Thymine', 'Uracil', 'Cytosine'],
    answer: 2,
    explanation: 'RNA contains uracil in place of thymine.',
  },
  {
    id: 'n2',
    topic: 'nucleic-acids',
    question: 'The sugar present in DNA is:',
    options: ['β-D-ribose', 'β-D-2-deoxyribose', 'α-D-glucose', 'β-D-fructose'],
    answer: 1,
    explanation:
      '2-Deoxyribose lacks an oxygen at C2′ compared with ribose — hence “deoxyribo” nucleic acid.',
  },
  {
    id: 'n3',
    topic: 'nucleic-acids',
    question: 'A nucleoside is made up of:',
    options: [
      'Base + sugar + phosphate',
      'Base + sugar',
      'Sugar + phosphate',
      'Base + phosphate',
    ],
    answer: 1,
    explanation:
      'A nucleoside is a base attached to the 1′ carbon of the sugar. Adding a phosphate at 5′ makes it a nucleotide.',
  },
  {
    id: 'n4',
    topic: 'nucleic-acids',
    question: 'Guanine pairs with cytosine through how many hydrogen bonds?',
    options: ['One', 'Two', 'Three', 'Four'],
    answer: 2,
    explanation: 'G≡C pairs have three hydrogen bonds, while A=T pairs have two.',
  },
  {
    id: 'n5',
    topic: 'nucleic-acids',
    question: 'Nucleotides in a nucleic acid chain are joined by:',
    options: ['Peptide linkages', 'Glycosidic linkages', 'Phosphodiester linkages', 'Disulphide bonds'],
    answer: 2,
    explanation:
      'A phosphate group links the 5′ carbon of one sugar to the 3′ carbon of the next, forming a phosphodiester linkage.',
  },
  {
    id: 'n6',
    topic: 'nucleic-acids',
    question: 'Which of the following is a purine?',
    options: ['Cytosine', 'Thymine', 'Uracil', 'Adenine'],
    answer: 3,
    explanation: 'Adenine and guanine are purines (fused double ring). C, T and U are pyrimidines.',
  },
  {
    id: 'n7',
    topic: 'nucleic-acids',
    question: 'If one strand of DNA reads 5′–ATGCCA–3′, the complementary strand reads:',
    options: ['3′–TACGGT–5′', '3′–UACGGU–5′', '3′–ATGCCA–5′', '3′–GCATTG–5′'],
    answer: 0,
    explanation:
      'Pair A↔T and G↔C base by base. The partner strand runs antiparallel, so it is written 3′→5′.',
  },
  // ——— Hormones ———
  {
    id: 'h1',
    topic: 'hormones',
    question: 'Insulin is chemically a:',
    options: ['Steroid', 'Polypeptide', 'Amino acid derivative', 'Carbohydrate'],
    answer: 1,
    explanation: 'Insulin and endorphins are polypeptide hormones.',
  },
  {
    id: 'h2',
    topic: 'hormones',
    question: 'Thyroxine is an iodinated derivative of the amino acid:',
    options: ['Tryptophan', 'Tyrosine', 'Glycine', 'Histidine'],
    answer: 1,
    explanation:
      'Thyroxine, from the thyroid gland, is an iodinated derivative of tyrosine. Iodine deficiency causes goitre.',
  },
  {
    id: 'h3',
    topic: 'hormones',
    question: 'The hormones responsible for the “fight or flight” response are:',
    options: [
      'Insulin and glucagon',
      'Epinephrine and norepinephrine',
      'Oestrogen and progesterone',
      'Glucocorticoids',
    ],
    answer: 1,
    explanation:
      'Epinephrine and norepinephrine (amino acid derivatives) prepare the body for sudden action.',
  },
  {
    id: 'h4',
    topic: 'hormones',
    question: 'Malfunction of the adrenal cortex results in:',
    options: ['Goitre', 'Addison’s disease', 'Scurvy', 'Diabetes insipidus'],
    answer: 1,
    explanation:
      'The adrenal cortex produces glucocorticoids and mineralocorticoids; its malfunction causes Addison’s disease.',
  },
]
