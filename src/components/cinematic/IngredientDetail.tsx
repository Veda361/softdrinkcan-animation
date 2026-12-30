'use client';

import type { ProductIngredient } from '@/config/products/schema';

function MolecularVisual({ type }: { type: ProductIngredient['visualType'] }) {
  if (type === 'caffeine-molecule') {
    return (
      <svg className="ingredient-molecule-svg" viewBox="0 0 120 120" aria-hidden="true">
        <polygon points="44,26 68,26 80,46 68,66 44,66 32,46" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <polygon points="68,66 80,46 100,54 96,76 74,80" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="44" cy="26" r="3" fill="currentColor" />
        <circle cx="80" cy="46" r="3" fill="currentColor" />
        <circle cx="96" cy="76" r="3" fill="currentColor" />
        <circle cx="32" cy="46" r="2.5" fill="currentColor" opacity="0.6" />
      </svg>
    );
  }
  if (type === 'taurine-molecule') {
    return (
      <svg className="ingredient-molecule-svg" viewBox="0 0 120 120" aria-hidden="true">
        <polyline points="20,70 42,48 66,64 88,40 104,52" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="42" cy="48" r="10" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
        <circle cx="88" cy="40" r="12" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="20" cy="70" r="3" fill="currentColor" />
        <circle cx="66" cy="64" r="3" fill="currentColor" />
        <circle cx="104" cy="52" r="3" fill="currentColor" />
      </svg>
    );
  }
  if (type === 'vitamin-complex') {
    return (
      <svg className="ingredient-molecule-svg" viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="36" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" />
        <circle cx="60" cy="60" r="22" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="60" cy="24" r="3.5" fill="currentColor" />
        <circle cx="96" cy="60" r="3.5" fill="currentColor" />
        <circle cx="60" cy="96" r="3.5" fill="currentColor" />
        <circle cx="24" cy="60" r="3.5" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg className="ingredient-molecule-svg" viewBox="0 0 120 120" aria-hidden="true">
      <rect x="24" y="24" width="72" height="72" rx="36" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <line x1="24" y1="60" x2="96" y2="60" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
      <circle cx="60" cy="60" r="14" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IngredientDetail({
  ingredient,
  cardRef,
  counterRef,
  secondaryCounterRef,
}: {
  ingredient: ProductIngredient;
  cardRef: (el: HTMLDivElement | null) => void;
  counterRef?: (el: HTMLSpanElement | null) => void;
  secondaryCounterRef?: (el: HTMLSpanElement | null) => void;
}) {
  return (
    <div ref={cardRef} className="ingredient-card" data-ingredient-id={ingredient.id}>
      <div className="ingredient-visual-wrap">
        <MolecularVisual type={ingredient.visualType} />
      </div>

      <div className="ingredient-copy">
        <p className="ingredient-eyebrow">{ingredient.eyebrow}</p>
        <h3 className="ingredient-title">{ingredient.name}</h3>

        <div className="ingredient-metric-row">
          {ingredient.disclosureStatus === 'verified' &&
          typeof ingredient.numericTarget === 'number' ? (
            <span className="ingredient-metric">
              <span ref={counterRef}>{ingredient.numericTarget}</span>
              {ingredient.unit ? <small> {ingredient.unit}</small> : null}
            </span>
          ) : (
            <span className="ingredient-metric is-text">{ingredient.quantity}</span>
          )}

          {ingredient.secondaryValue ? (
            <span className="ingredient-metric-secondary">
              {typeof ingredient.secondaryNumericTarget === 'number' ? (
                <span ref={secondaryCounterRef}>{ingredient.secondaryNumericTarget}</span>
              ) : (
                ingredient.secondaryValue
              )}
              {ingredient.secondaryUnit ? <small> {ingredient.secondaryUnit}</small> : null}
            </span>
          ) : null}
        </div>

        {ingredient.subItems?.length ? (
          <ul className="ingredient-subitems">
            {ingredient.subItems.map((item) => (
              <li key={item} className="ingredient-subitem">
                {item}
              </li>
            ))}
          </ul>
        ) : null}

        <p className="ingredient-desc">{ingredient.description}</p>
        <p className="ingredient-source">{ingredient.dataSource}</p>
      </div>
    </div>
  );
}

