// Content for the learning games and the interactive tables in the lessons.

export interface Vitamin {
  name: string
  chemical?: string
  solubility: 'fat' | 'water'
  sources: string
  deficiency: string
}

export const VITAMINS: Vitamin[] = [
  {
    name: 'Vitamin A',
    solubility: 'fat',
    sources: 'Fish liver oil, carrots, butter, milk',
    deficiency: 'Xerophthalmia (hardening of cornea), night blindness',
  },
  {
    name: 'Vitamin B₁',
    chemical: 'Thiamine',
    solubility: 'water',
    sources: 'Yeast, milk, green vegetables, cereals',
    deficiency: 'Beriberi (loss of appetite, retarded growth)',
  },
  {
    name: 'Vitamin B₂',
    chemical: 'Riboflavin',
    solubility: 'water',
    sources: 'Milk, egg white, liver, kidney',
    deficiency: 'Cheilosis (fissuring at corners of mouth), digestive disorders, burning sensation of skin',
  },
  {
    name: 'Vitamin B₆',
    chemical: 'Pyridoxine',
    solubility: 'water',
    sources: 'Yeast, milk, egg yolk, cereals, grams',
    deficiency: 'Convulsions',
  },
  {
    name: 'Vitamin B₁₂',
    solubility: 'water',
    sources: 'Meat, fish, egg, curd',
    deficiency: 'Pernicious anaemia (RBCs deficient in haemoglobin)',
  },
  {
    name: 'Vitamin C',
    chemical: 'Ascorbic acid',
    solubility: 'water',
    sources: 'Citrus fruits, amla, green leafy vegetables',
    deficiency: 'Scurvy (bleeding gums)',
  },
  {
    name: 'Vitamin D',
    solubility: 'fat',
    sources: 'Exposure to sunlight, fish, egg yolk',
    deficiency: 'Rickets (bone deformities in children), osteomalacia (soft bones in adults)',
  },
  {
    name: 'Vitamin E',
    solubility: 'fat',
    sources: 'Vegetable oils such as wheat germ oil, sunflower oil',
    deficiency: 'Increased fragility of RBCs, muscular weakness',
  },
  {
    name: 'Vitamin K',
    solubility: 'fat',
    sources: 'Green leafy vegetables',
    deficiency: 'Increased blood clotting time',
  },
]

// ——— Memory match ———

export interface MatchDeck {
  id: string
  title: string
  blurb: string
  pairs: { a: string; b: string }[]
}

export const MATCH_DECKS: MatchDeck[] = [
  {
    id: 'vitamins',
    title: 'Vitamin ↔ Deficiency',
    blurb: 'Pair each vitamin with the disease its absence causes.',
    pairs: [
      { a: 'Vitamin A', b: 'Night blindness' },
      { a: 'Vitamin B₁', b: 'Beriberi' },
      { a: 'Vitamin B₁₂', b: 'Pernicious anaemia' },
      { a: 'Vitamin C', b: 'Scurvy' },
      { a: 'Vitamin D', b: 'Rickets' },
      { a: 'Vitamin K', b: 'Slow blood clotting' },
    ],
  },
  {
    id: 'monomers',
    title: 'Polymer ↔ Building block',
    blurb: 'Match each biomolecule with what it is made of.',
    pairs: [
      { a: 'Starch', b: 'α-D-glucose' },
      { a: 'Cellulose', b: 'β-D-glucose' },
      { a: 'Sucrose', b: 'Glucose + Fructose' },
      { a: 'Lactose', b: 'Galactose + Glucose' },
      { a: 'Protein', b: 'α-Amino acids' },
      { a: 'Nucleic acid', b: 'Nucleotides' },
    ],
  },
  {
    id: 'glucose',
    title: 'Glucose reaction ↔ Product',
    blurb: 'The reagent on one card, what glucose turns into on the other.',
    pairs: [
      { a: 'HI, heat', b: 'n-Hexane' },
      { a: 'Bromine water', b: 'Gluconic acid' },
      { a: 'Nitric acid', b: 'Saccharic acid' },
      { a: 'Acetic anhydride', b: 'Pentaacetate' },
      { a: 'NH₂OH', b: 'Oxime' },
      { a: 'HCN', b: 'Cyanohydrin' },
    ],
  },
]

// ——— Sorting game ———

export interface SortRound {
  id: string
  title: string
  bins: string[]
  items: { label: string; bin: number; why: string }[]
}

export const SORT_ROUNDS: SortRound[] = [
  {
    id: 'saccharides',
    title: 'Mono, di or poly?',
    bins: ['Monosaccharide', 'Disaccharide', 'Polysaccharide'],
    items: [
      { label: 'Glucose', bin: 0, why: 'An aldohexose — cannot be hydrolysed further.' },
      { label: 'Fructose', bin: 0, why: 'A ketohexose — a single sugar unit.' },
      { label: 'Ribose', bin: 0, why: 'A pentose found in RNA.' },
      { label: 'Galactose', bin: 0, why: 'A hexose; one half of lactose.' },
      { label: 'Sucrose', bin: 1, why: 'Glucose + fructose.' },
      { label: 'Maltose', bin: 1, why: 'Two α-D-glucose units.' },
      { label: 'Lactose', bin: 1, why: 'Galactose + glucose (milk sugar).' },
      { label: 'Starch', bin: 2, why: 'Amylose + amylopectin, built from α-D-glucose.' },
      { label: 'Cellulose', bin: 2, why: 'Long chains of β-D-glucose.' },
      { label: 'Glycogen', bin: 2, why: 'Highly branched “animal starch”.' },
    ],
  },
  {
    id: 'reducing',
    title: 'Reducing or not?',
    bins: ['Reducing sugar', 'Non-reducing sugar'],
    items: [
      { label: 'Glucose', bin: 0, why: 'Free aldehyde group — all monosaccharides are reducing.' },
      { label: 'Fructose', bin: 0, why: 'Monosaccharides are reducing sugars, ketoses included.' },
      { label: 'Maltose', bin: 0, why: 'C1 of the second glucose unit is free.' },
      { label: 'Lactose', bin: 0, why: 'C1 of the glucose unit is free.' },
      { label: 'Sucrose', bin: 1, why: 'Both reducing groups are locked in the glycosidic bond.' },
      { label: 'Galactose', bin: 0, why: 'A monosaccharide with a free aldehyde.' },
    ],
  },
  {
    id: 'vitamins',
    title: 'Fat- or water-soluble?',
    bins: ['Fat-soluble', 'Water-soluble'],
    items: [
      { label: 'Vitamin A', bin: 0, why: 'Stored in liver and adipose tissue.' },
      { label: 'Vitamin D', bin: 0, why: 'Fat-soluble — ADEK.' },
      { label: 'Vitamin E', bin: 0, why: 'Fat-soluble — found in vegetable oils.' },
      { label: 'Vitamin K', bin: 0, why: 'Fat-soluble — ADEK.' },
      { label: 'Vitamin C', bin: 1, why: 'Excreted in urine; must be eaten regularly.' },
      { label: 'Thiamine (B₁)', bin: 1, why: 'All B vitamins are water-soluble.' },
      { label: 'Riboflavin (B₂)', bin: 1, why: 'All B vitamins are water-soluble.' },
      { label: 'Vitamin B₁₂', bin: 1, why: 'Water-soluble, but unusually it can be stored.' },
    ],
  },
  {
    id: 'bases',
    title: 'Purine or pyrimidine?',
    bins: ['Purine', 'Pyrimidine'],
    items: [
      { label: 'Adenine', bin: 0, why: 'Fused double ring.' },
      { label: 'Guanine', bin: 0, why: 'Fused double ring.' },
      { label: 'Cytosine', bin: 1, why: 'Single six-membered ring; in DNA and RNA.' },
      { label: 'Thymine', bin: 1, why: 'Single ring; DNA only.' },
      { label: 'Uracil', bin: 1, why: 'Single ring; RNA only.' },
    ],
  },
  {
    id: 'proteins',
    title: 'Fibrous or globular?',
    bins: ['Fibrous protein', 'Globular protein'],
    items: [
      { label: 'Keratin', bin: 0, why: 'Hair, wool and silk — parallel chains.' },
      { label: 'Myosin', bin: 0, why: 'Muscle protein — fibre-like.' },
      { label: 'Insulin', bin: 1, why: 'Folds into a spherical, soluble shape.' },
      { label: 'Albumin', bin: 1, why: 'Egg-white protein — globular and soluble.' },
      { label: 'Haemoglobin', bin: 1, why: 'Four globular subunits.' },
      { label: 'Most enzymes', bin: 1, why: 'Almost all enzymes are globular proteins.' },
    ],
  },
]

// ——— Lightning round (true / false) ———

export const LIGHTNING_STATEMENTS: { text: string; truth: boolean; fix: string }[] = [
  { text: 'Sucrose reduces Tollens’ reagent.', truth: false, fix: 'Sucrose is a non-reducing sugar.' },
  { text: 'Glycine is optically inactive.', truth: true, fix: 'Its α-carbon carries two H atoms.' },
  { text: 'Cellulose is made of α-D-glucose.', truth: false, fix: 'Cellulose is made of β-D-glucose.' },
  { text: 'RNA contains uracil instead of thymine.', truth: true, fix: 'U replaces T in RNA.' },
  { text: 'Vitamin C is fat-soluble.', truth: false, fix: 'Vitamin C is water-soluble.' },
  { text: 'Fructose forms a five-membered furanose ring.', truth: true, fix: 'C5–OH adds to the C2 ketone.' },
  { text: 'Denaturation breaks peptide bonds.', truth: false, fix: 'Primary structure stays intact.' },
  { text: 'Anomers of glucose differ at C1.', truth: true, fix: 'C1 is the anomeric carbon.' },
  { text: 'G≡C pairs have two hydrogen bonds.', truth: false, fix: 'G≡C has three; A=T has two.' },
  { text: 'Enzymes lower the activation energy.', truth: true, fix: 'That is how they speed reactions.' },
  { text: 'Amylose is branched and insoluble in water.', truth: false, fix: 'That describes amylopectin.' },
  { text: 'Vitamin D deficiency causes rickets.', truth: true, fix: 'And osteomalacia in adults.' },
  { text: 'A nucleoside contains a phosphate group.', truth: false, fix: 'Nucleoside = base + sugar only.' },
  { text: 'Insulin is a polypeptide hormone.', truth: true, fix: 'Like endorphins.' },
  { text: 'Lactose is found in milk.', truth: true, fix: 'It is commonly called milk sugar.' },
  { text: 'Glucose gives a positive Schiff’s test.', truth: false, fix: 'Evidence for the cyclic structure.' },
  { text: 'Haemoglobin shows quaternary structure.', truth: true, fix: 'It has four subunits.' },
  { text: 'Thyroxine is a steroid hormone.', truth: false, fix: 'It is an iodinated tyrosine derivative.' },
  { text: 'DNA contains 2-deoxyribose sugar.', truth: true, fix: 'RNA contains ribose.' },
  { text: 'Hydrolysis of sucrose gives invert sugar.', truth: true, fix: 'Rotation changes from + to –.' },
  { text: 'Keratin is a globular protein.', truth: false, fix: 'Keratin is fibrous.' },
  { text: 'Glycogen is stored in the liver.', truth: true, fix: 'Also in muscles and brain.' },
  { text: 'All monosaccharides are reducing sugars.', truth: true, fix: 'Both aldoses and ketoses.' },
  { text: 'Vitamin K deficiency causes scurvy.', truth: false, fix: 'It slows blood clotting; scurvy is vitamin C.' },
  { text: 'Glucose + HI on heating gives n-hexane.', truth: true, fix: 'Proves a straight six-carbon chain.' },
  { text: 'Maltase converts sucrose into glucose and fructose.', truth: false, fix: 'That is invertase.' },
]
