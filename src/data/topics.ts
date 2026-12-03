// All chapter content for the Biomolecules unit lives here so lessons, quiz
// filters and games share one source of truth.

export const TOPIC_IDS = [
  'carbohydrates',
  'proteins',
  'enzymes',
  'vitamins',
  'nucleic-acids',
  'hormones',
] as const

export type TopicId = (typeof TOPIC_IDS)[number]

export function isTopicId(value: unknown): value is TopicId {
  return typeof value === 'string' && (TOPIC_IDS as readonly string[]).includes(value)
}

export interface Topic {
  id: TopicId
  number: string
  title: string
  tagline: string
  /** CSS colour variable for this topic */
  color: string
  formulaHint: string
  summary: string
  keyIdeas: string[]
  examTips: string[]
}

export const TOPICS: Record<TopicId, Topic> = {
  carbohydrates: {
    id: 'carbohydrates',
    number: '01',
    title: 'Carbohydrates',
    tagline: 'Sugars, starch and the glucose detective story',
    color: 'var(--t-carb)',
    formulaHint: 'Cₓ(H₂O)ᵧ',
    summary:
      'Carbohydrates are optically active polyhydroxy aldehydes or ketones, or compounds that give these units on hydrolysis. Most fit the general formula Cₓ(H₂O)ᵧ, which is why they were once called “hydrates of carbon” — but formaldehyde fits the formula and is not a carbohydrate, while rhamnose (C₆H₁₂O₅) does not fit and is one.',
    keyIdeas: [
      'Monosaccharides cannot be hydrolysed further (glucose, fructose, ribose).',
      'Oligosaccharides give 2–10 monosaccharide units on hydrolysis; disaccharides such as sucrose, maltose and lactose are the most common.',
      'Polysaccharides give a large number of monosaccharide units: starch, cellulose and glycogen.',
      'Sugars that reduce Fehling’s solution and Tollens’ reagent are reducing sugars. All monosaccharides are reducing; sucrose is non-reducing.',
      'Glucose forms a six-membered pyranose ring when the –OH at C5 adds to the –CHO group. The two cyclic forms, α and β, differ only at C1 and are called anomers.',
      'Fructose is a ketohexose and forms a five-membered furanose ring.',
    ],
    examTips: [
      'Sucrose is non-reducing because both reducing groups (C1 of glucose and C2 of fructose) are tied up in the glycosidic bond.',
      'Hydrolysis of sucrose changes the sign of rotation from dextro (+) to laevo (–): the product is called invert sugar.',
      'Amylose is water soluble and unbranched (C1–C4). Amylopectin is insoluble and branched (C1–C4 chain, C1–C6 branches).',
      'Cellulose is made of β-D-glucose units — that is why humans cannot digest it.',
    ],
  },
  proteins: {
    id: 'proteins',
    number: '02',
    title: 'Proteins',
    tagline: 'Amino acids, peptide bonds and four levels of shape',
    color: 'var(--t-protein)',
    formulaHint: '–CO–NH–',
    summary:
      'Proteins are polymers of α-amino acids joined by peptide bonds (–CO–NH–). They are the most abundant biomolecules of the living system and are found in milk, cheese, pulses, fish and meat. A polypeptide with more than a hundred amino acid residues and molecular mass above 10,000 u is called a protein.',
    keyIdeas: [
      'About 20 α-amino acids build proteins. Ten must come from the diet (essential); the body makes the rest (non-essential).',
      'Amino acids are neutral, acidic or basic depending on the relative number of –NH₂ and –COOH groups.',
      'In aqueous solution an amino acid exists as a zwitterion: the carboxyl group loses a proton and the amino group gains one.',
      'All naturally occurring α-amino acids except glycine are optically active, and most have the L-configuration.',
      'Fibrous proteins (keratin, myosin) are long, parallel chains — insoluble in water. Globular proteins (insulin, albumins) fold into spheres — usually water soluble.',
    ],
    examTips: [
      'Primary = sequence. Secondary = α-helix or β-pleated sheet (H-bonds between –CO– and –NH–). Tertiary = overall folding. Quaternary = arrangement of subunits.',
      'Denaturation destroys secondary and tertiary structure; the primary structure stays intact. Example: boiling an egg coagulates its albumin.',
      'Haemoglobin is the classic quaternary structure example: four subunits.',
    ],
  },
  enzymes: {
    id: 'enzymes',
    number: '03',
    title: 'Enzymes',
    tagline: 'Biological catalysts that lower the energy hill',
    color: 'var(--t-enzyme)',
    formulaHint: 'E + S ⇌ ES → E + P',
    summary:
      'Enzymes are biological catalysts. Almost all of them are globular proteins, and each is highly specific for a particular reaction and substrate. They are usually named after the compound or class of compounds they act upon, ending in “-ase”.',
    keyIdeas: [
      'Enzymes reduce the magnitude of the activation energy, so reactions run quickly at body temperature.',
      'Example: the activation energy for acid hydrolysis of sucrose is 6.22 kJ mol⁻¹, but only 2.15 kJ mol⁻¹ when hydrolysed by the enzyme sucrase.',
      'Maltase converts maltose into glucose; invertase converts sucrose into glucose and fructose.',
      'Oxidoreductase enzymes catalyse the oxidation of one substrate with simultaneous reduction of another.',
    ],
    examTips: [
      'An enzyme is not consumed in the reaction — it is regenerated at the end.',
      'Enzymes do not change the equilibrium; they only help it to be reached faster.',
    ],
  },
  vitamins: {
    id: 'vitamins',
    number: '04',
    title: 'Vitamins',
    tagline: 'Tiny amounts, huge consequences',
    color: 'var(--t-vitamin)',
    formulaHint: 'A · B · C · D · E · K',
    summary:
      'Vitamins are organic compounds required in small amounts in the diet. Their deficiency causes specific diseases. Most cannot be synthesised by our body (plants can make almost all of them), so they must be supplied through food.',
    keyIdeas: [
      'Fat-soluble vitamins — A, D, E and K — dissolve in fats and oils and are stored in the liver and adipose (fat-storing) tissues.',
      'Water-soluble vitamins — the B group and C — must be supplied regularly in the diet because they are readily excreted in urine. Vitamin B₁₂ is the exception: it can be stored.',
      'Each vitamin has a characteristic deficiency disease, which is a favourite exam question.',
    ],
    examTips: [
      'Memory hook: “ADEK stays, B & C go away.”',
      'Vitamin C deficiency → scurvy (bleeding gums). Vitamin D deficiency → rickets in children, osteomalacia in adults.',
      'Vitamin K deficiency → increased blood clotting time.',
    ],
  },
  'nucleic-acids': {
    id: 'nucleic-acids',
    number: '05',
    title: 'Nucleic Acids',
    tagline: 'DNA, RNA and the rules of base pairing',
    color: 'var(--t-nucleic)',
    formulaHint: 'A=T  G≡C',
    summary:
      'Nucleic acids — DNA and RNA — are long-chain polymers of nucleotides, present in the nucleus of the cell. They are responsible for heredity, and they direct the synthesis of proteins. A nucleotide contains three parts: a nitrogenous base, a pentose sugar and a phosphate group.',
    keyIdeas: [
      'Nucleoside = base + sugar. Nucleotide = base + sugar + phosphate.',
      'DNA contains β-D-2-deoxyribose; RNA contains β-D-ribose.',
      'DNA bases: adenine (A), guanine (G), cytosine (C), thymine (T). RNA has uracil (U) instead of thymine.',
      'Nucleotides join through phosphodiester linkages between the 5′ and 3′ carbons of the pentose sugars.',
      'DNA is a double helix (Watson & Crick, 1953). A pairs with T, and G pairs with C. RNA is usually single-stranded.',
    ],
    examTips: [
      'Purines (two rings): adenine and guanine. Pyrimidines (one ring): cytosine, thymine and uracil.',
      'A=T is held by two hydrogen bonds; G≡C by three.',
      'Three types of RNA: messenger (mRNA), ribosomal (rRNA) and transfer (tRNA).',
    ],
  },
  hormones: {
    id: 'hormones',
    number: '06',
    title: 'Hormones',
    tagline: 'The body’s chemical messengers',
    color: 'var(--t-hormone)',
    formulaHint: 'gland → blood → target',
    summary:
      'Hormones are molecules that act as intercellular messengers. They are produced by endocrine glands, poured directly into the bloodstream and carried to their site of action. Chemically they may be steroids, polypeptides or amino acid derivatives.',
    keyIdeas: [
      'Steroids: oestrogens, androgens. Polypeptides: insulin, endorphins. Amino acid derivatives: epinephrine, norepinephrine, thyroxine.',
      'Insulin and glucagon together keep blood glucose within a narrow range.',
      'Epinephrine and norepinephrine mediate the “fight or flight” response.',
      'Thyroxine (thyroid gland) is an iodinated derivative of tyrosine; low levels cause hypothyroidism, and iodine deficiency causes goitre.',
    ],
    examTips: [
      'Glucocorticoids control carbohydrate metabolism; mineralocorticoids control water and salt balance. Malfunction of the adrenal cortex causes Addison’s disease.',
      'Testosterone is the major male sex hormone; estradiol and progesterone are female sex hormones.',
    ],
  },
}

export const TOPIC_LIST: Topic[] = TOPIC_IDS.map((id) => TOPICS[id])
