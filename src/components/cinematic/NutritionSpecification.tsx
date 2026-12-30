'use client';

import type { ProductStoryConfig } from '@/config/products/schema';

export function NutritionSpecification({
  product,
  panelRef,
}: {
  product: ProductStoryConfig;
  panelRef: React.RefObject<HTMLDivElement | null>;
}) {
  const rows: Array<[string, string]> = [
    ['PRODUCT CATEGORY', product.nutrition.category],
    ['FLAVOUR PROFILE', product.nutrition.flavourProfile],
    ['CAFFEINE', product.nutrition.caffeine],
    ['TAURINE', product.nutrition.taurine],
    ['SUGAR', product.nutrition.sugar],
    ['CALORIES', product.nutrition.calories],
    ['VITAMINS', product.nutrition.vitamins],
    ['CAN CAPACITY', product.nutrition.capacity],
    ['CARBONATION', product.nutrition.carbonation],
  ];

  return (
    <div ref={panelRef} className="nutrition-spec-panel">
      <div className="nutrition-spec-header">
        <p className="ingredient-eyebrow">05 / PRODUCT SPECIFICATIONS</p>
        <h3 className="nutrition-spec-title">{product.name}</h3>
      </div>

      <dl className="nutrition-spec-grid">
        {rows.map(([label, value]) => (
          <div key={label} className="nutrition-spec-cell">
            <dt className="nutrition-spec-label">{label}</dt>
            <dd className="nutrition-spec-value">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

