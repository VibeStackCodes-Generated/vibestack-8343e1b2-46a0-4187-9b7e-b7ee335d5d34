import { useState } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Ingredient } from '@/data/recipes';

interface IngredientsChecklistProps {
  ingredients: Ingredient[];
  servings: number;
  baseServings: number;
}

function formatAmount(amount: number): string {
  if (amount === 0) return '';
  if (Number.isInteger(amount)) return amount.toString();
  // Handle common fractions
  const fractions: Record<string, string> = {
    '0.25': '¼', '0.33': '⅓', '0.5': '½',
    '0.67': '⅔', '0.75': '¾',
  };
  const whole = Math.floor(amount);
  const decimal = (amount - whole).toFixed(2);
  const frac = fractions[decimal];
  if (frac) {
    return whole > 0 ? `${whole} ${frac}` : frac;
  }
  return amount % 1 === 0 ? amount.toString() : amount.toFixed(1);
}

export function IngredientsChecklist({ ingredients, servings, baseServings }: IngredientsChecklistProps) {
  const [checked, setChecked] = useState<Set<number>>(new Set());
  const ratio = servings / baseServings;

  const toggle = (index: number) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <div className="space-y-2">
      {ingredients.map((ing, i) => {
        const adjustedAmount = ing.amount * ratio;
        const isChecked = checked.has(i);
        return (
          <label
            key={i}
            className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors hover:bg-muted/60 ${
              isChecked ? 'bg-muted/40' : ''
            }`}
          >
            <Checkbox
              checked={isChecked}
              onCheckedChange={() => toggle(i)}
              className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
            />
            <span className={`text-sm flex-1 ${isChecked ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
              <span className="font-semibold">{formatAmount(adjustedAmount)}</span>
              {ing.unit ? ` ${ing.unit}` : ''} {ing.name}
            </span>
          </label>
        );
      })}
    </div>
  );
}
