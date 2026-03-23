import { useNavigate } from 'react-router-dom';
import { Clock, ChefHat } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Recipe } from '@/data/recipes';

const difficultyColors = {
  Easy: 'bg-green-100 text-green-800 border-green-200',
  Medium: 'bg-amber-100 text-amber-800 border-amber-200',
  Hard: 'bg-red-100 text-red-800 border-red-200',
};

export function RecipeCard({ recipe }: { recipe: Recipe }) {
  const navigate = useNavigate();

  return (
    <Card className="group overflow-hidden border-border/60 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer bg-card">
      <div
        className="relative h-48 flex items-center justify-center overflow-hidden"
        style={{ background: recipe.gradient }}
      >
        <span className="text-7xl drop-shadow-lg group-hover:scale-110 transition-transform duration-300">
          {recipe.emoji}
        </span>
        <div className="absolute top-3 right-3">
          <Badge
            variant="outline"
            className={`${difficultyColors[recipe.difficulty]} text-xs font-semibold px-2.5 py-0.5 backdrop-blur-sm`}
          >
            {recipe.difficulty}
          </Badge>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/30 to-transparent" />
        <div className="absolute bottom-3 left-3">
          <span className="text-white/90 text-xs font-medium bg-black/20 backdrop-blur-sm rounded-full px-2.5 py-1">
            {recipe.cuisine}
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
          {recipe.name}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2 leading-relaxed">
          {recipe.tagline}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span className="text-sm font-medium">{recipe.cookTime}</span>
          </div>
          <Button
            size="sm"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-sm"
            onClick={() => navigate(`/recipe/${recipe.id}`)}
          >
            <ChefHat className="w-4 h-4 mr-1.5" />
            View Recipe
          </Button>
        </div>
      </div>
    </Card>
  );
}
