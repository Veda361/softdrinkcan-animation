'use client';

import type { ProductIngredient } from '@/config/products/schema';
import { IngredientDetail } from './IngredientDetail';

export function IngredientReveal({
  ingredients,
  containerRef,
  setCardRef,
  setCounterRef,
  setSecondaryCounterRef,
}: {
  ingredients: ProductIngredient[];
  containerRef: React.RefObject<HTMLDivElement | null>;
  setCardRef: (index: number) => (el: HTMLDivElement | null) => void;
  setCounterRef: (index: number) => (el: HTMLSpanElement | null) => void;
  setSecondaryCounterRef: (index: number) => (el: HTMLSpanElement | null) => void;
}) {
  return (
    <div ref={containerRef} className="ingredient-reveal-stage" aria-live="polite">
      {ingredients.map((ing, idx) => (
        <IngredientDetail
          key={ing.id}
          ingredient={ing}
          cardRef={setCardRef(idx)}
          counterRef={setCounterRef(idx)}
          secondaryCounterRef={setSecondaryCounterRef(idx)}
        />
      ))}
    </div>
  );
}

