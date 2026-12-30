import type { ProductIngredient } from './schema';

export const ZERO_ULTRA_INGREDIENTS: ProductIngredient[] = [
  {
    id: 'caffeine',
    eyebrow: '01 / STIMULANT PROFILE',
    name: 'CAFFEINE',
    quantity: '150',
    unit: 'mg',
    numericTarget: 150,
    description:
      'Published formulation for a 473 ml (16 fl oz) US Zero Ultra serving. Formulated as a central nervous system stimulant.',
    visualType: 'caffeine-molecule',
    dataSource: 'Monster Energy Zero Ultra (US 473 ml published label)',
    disclosureStatus: 'verified',
  },
  {
    id: 'taurine',
    eyebrow: '02 / AMINO ACID BLEND',
    name: 'TAURINE',
    quantity: 'Not disclosed',
    unit: '',
    description:
      'Included within the Energy Blend; exact individual milligram quantity is not separately disclosed on the published US label.',
    visualType: 'taurine-molecule',
    dataSource: 'Monster Energy Zero Ultra US Nutrition Facts',
    disclosureStatus: 'undisclosed',
  },
  {
    id: 'b-vitamins',
    eyebrow: '03 / MICRONUTRIENT COMPLEX',
    name: 'B VITAMINS',
    quantity: 'B3 · B5 · B6 · B12',
    unit: '',
    subItems: ['Niacin (B3)', 'Pantothenic Acid (B5)', 'Vitamin B6', 'Vitamin B12'],
    description:
      'Water-soluble B-group vitamins listed in the published Zero Ultra nutrition panel.',
    visualType: 'vitamin-complex',
    dataSource: 'Monster Energy Zero Ultra US Nutrition Facts',
    disclosureStatus: 'verified',
  },
  {
    id: 'sugar-calories',
    eyebrow: '04 / ZERO SUGAR MATRIX',
    name: 'SUGAR & CALORIES',
    quantity: '0',
    unit: 'g sugar',
    numericTarget: 0,
    secondaryValue: '10',
    secondaryUnit: 'kcal',
    secondaryNumericTarget: 10,
    description:
      'Zero-sugar carbonated formulation delivering 10 kcal per 473 ml (16 fl oz) US serving.',
    visualType: 'energy-balance',
    dataSource: 'Monster Energy Zero Ultra US Nutrition Facts',
    disclosureStatus: 'verified',
  },
];

export function createConceptIngredients(editionLabel: string): ProductIngredient[] {
  return [
    {
      id: 'caffeine',
      eyebrow: '01 / STIMULANT PROFILE',
      name: 'CAFFEINE',
      quantity: 'Not disclosed',
      unit: '',
      description: `${editionLabel} is a visual concept edition; official caffeine milligram formulation has not been published.`,
      visualType: 'caffeine-molecule',
      dataSource: 'Concept Edition — no official nutrition panel published',
      disclosureStatus: 'undisclosed',
    },
    {
      id: 'taurine',
      eyebrow: '02 / AMINO ACID BLEND',
      name: 'TAURINE',
      quantity: 'Not disclosed',
      unit: '',
      description:
        'Individual taurine concentration is not disclosed for this visual concept edition.',
      visualType: 'taurine-molecule',
      dataSource: 'Concept Edition — undisclosed',
      disclosureStatus: 'undisclosed',
    },
    {
      id: 'b-vitamins',
      eyebrow: '03 / MICRONUTRIENT COMPLEX',
      name: 'B VITAMINS',
      quantity: 'Not disclosed',
      unit: '',
      subItems: ['B-Complex', 'Concept Formulation'],
      description:
        'Specific vitamin quantities are not disclosed for this promotional concept edition.',
      visualType: 'vitamin-complex',
      dataSource: 'Concept Edition — undisclosed',
      disclosureStatus: 'undisclosed',
    },
    {
      id: 'sugar-calories',
      eyebrow: '04 / ENERGY BALANCE',
      name: 'SUGAR & CALORIES',
      quantity: 'Not disclosed',
      unit: '',
      description:
        'Sugar and caloric values are not disclosed because this edition is a visual concept showcase.',
      visualType: 'energy-balance',
      dataSource: 'Concept Edition — undisclosed',
      disclosureStatus: 'undisclosed',
    },
  ];
}

