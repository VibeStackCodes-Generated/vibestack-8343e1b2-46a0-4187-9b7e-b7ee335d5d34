import { NutritionFacts } from '@/data/recipes';

interface NutritionPanelProps {
  nutrition: NutritionFacts;
  servings: number;
  baseServings: number;
}

export function NutritionPanel({ nutrition, servings, baseServings }: NutritionPanelProps) {
  const ratio = servings / baseServings;
  const adjusted = {
    calories: Math.round(nutrition.calories * ratio),
    protein: Math.round(nutrition.protein * ratio),
    carbs: Math.round(nutrition.carbs * ratio),
    fat: Math.round(nutrition.fat * ratio),
    fiber: Math.round(nutrition.fiber * ratio),
    sodium: Math.round(nutrition.sodium * ratio),
  };

  const items = [
    { label: 'Calories', value: adjusted.calories, unit: 'kcal', color: 'bg-orange-500', max: 800 },
    { label: 'Protein', value: adjusted.protein, unit: 'g', color: 'bg-red-500', max: 60 },
    { label: 'Carbs', value: adjusted.carbs, unit: 'g', color: 'bg-amber-500', max: 100 },
    { label: 'Fat', value: adjusted.fat, unit: 'g', color: 'bg-yellow-500', max: 50 },
    { label: 'Fiber', value: adjusted.fiber, unit: 'g', color: 'bg-green-500', max: 15 },
    { label: 'Sodium', value: adjusted.sodium, unit: 'mg', color: 'bg-blue-500', max: 1200 },
  ];

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h3 className="text-lg font-bold text-foreground mb-1">Nutrition Facts</h3>
      <p className="text-sm text-muted-foreground mb-5">Per serving ({servings} servings total)</p>
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.label}>
            <div className="flex justify-between items-baseline mb-1.5">
              <span className="text-sm font-medium text-foreground">{item.label}</span>
              <span className="text-sm font-bold text-foreground">
                {item.value}
                <span className="text-muted-foreground font-normal ml-0.5">{item.unit}</span>
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
              <div
                className={`${item.color} h-2 rounded-full transition-all duration-500`}
                style={{ width: `${Math.min((item.value / item.max) * 100, 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
