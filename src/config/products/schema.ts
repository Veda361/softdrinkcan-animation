export type DisclosureStatus = 'verified' | 'undisclosed';

export type IngredientVisualType =
  | 'caffeine-molecule'
  | 'taurine-molecule'
  | 'vitamin-complex'
  | 'energy-balance';

export interface ProductIngredient {
  id: 'caffeine' | 'taurine' | 'b-vitamins' | 'sugar-calories';
  name: string;
  eyebrow: string;
  quantity: string;
  unit: string;
  numericTarget?: number;
  secondaryValue?: string;
  secondaryUnit?: string;
  secondaryNumericTarget?: number;
  subItems?: string[];
  description: string;
  visualType: IngredientVisualType;
  dataSource: string;
  disclosureStatus: DisclosureStatus;
}

export interface ProductNutritionSpec {
  category: string;
  flavourProfile: string;
  caffeine: string;
  taurine: string;
  sugar: string;
  calories: string;
  vitamins: string;
  capacity: string;
  carbonation: string;
}

export interface ProductStoryConfig {
  id: string;
  chapterNumber: string;
  name: string;
  category: string;
  flavourProfile: string;
  description: string;
  videoSrc: string;
  posterSrc: string;
  accentColor: string;
  secondaryColor: string;
  capacity: string;
  carbonation: string;
  isOfficialFormulation: boolean;
  ingredients: ProductIngredient[];
  nutrition: ProductNutritionSpec;
}

