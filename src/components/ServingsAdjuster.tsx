import { Minus, Plus, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ServingsAdjusterProps {
  servings: number;
  onChange: (servings: number) => void;
}

export function ServingsAdjuster({ servings, onChange }: ServingsAdjusterProps) {
  return (
    <div className="flex items-center gap-3 bg-muted/60 rounded-xl px-4 py-3">
      <Users className="w-5 h-5 text-primary" />
      <span className="text-sm font-medium text-foreground">Servings</span>
      <div className="flex items-center gap-2 ml-auto">
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 rounded-full border-border"
          onClick={() => onChange(Math.max(1, servings - 1))}
          disabled={servings <= 1}
        >
          <Minus className="w-4 h-4" />
        </Button>
        <span className="text-lg font-bold text-primary w-8 text-center">{servings}</span>
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 rounded-full border-border"
          onClick={() => onChange(Math.min(20, servings + 1))}
          disabled={servings >= 20}
        >
          <Plus className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
