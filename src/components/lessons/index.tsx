import type { ComponentType } from 'react'

import type { TopicId } from '@/data/topics'
import {
  CarbClassifier,
  DisaccharideTable,
  GlucoseEvidence,
  GlucoseStructures,
  PolysaccharideCompare,
} from './carbohydrates'
import {
  ComplementBuilder,
  DnaVsRna,
  HormoneBoard,
  NucleotideAnatomy,
  VitaminExplorer,
} from './others'
import {
  ActivationEnergy,
  EnzymeTable,
  EssentialAminoAcids,
  PeptideBuilder,
  ProteinLevels,
} from './proteins'

/** Interactive widgets shown on each topic page, in reading order. */
export const LESSON_WIDGETS: Record<TopicId, ComponentType[]> = {
  carbohydrates: [
    CarbClassifier,
    GlucoseEvidence,
    GlucoseStructures,
    DisaccharideTable,
    PolysaccharideCompare,
  ],
  proteins: [PeptideBuilder, ProteinLevels, EssentialAminoAcids],
  enzymes: [ActivationEnergy, EnzymeTable],
  vitamins: [VitaminExplorer],
  'nucleic-acids': [NucleotideAnatomy, ComplementBuilder, DnaVsRna],
  hormones: [HormoneBoard],
}
