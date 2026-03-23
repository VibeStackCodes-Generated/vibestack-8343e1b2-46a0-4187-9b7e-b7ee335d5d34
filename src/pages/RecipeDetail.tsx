import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, ChefHat, Globe, Timer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { recipes } from '@/data/recipes';
import { ServingsAdjuster } from '@/components/ServingsAdjuster';
import { IngredientsChecklist } from '@/components/IngredientsChecklist';
import { NutritionPanel } from '@/components/NutritionPanel';

const difficultyColors = {
  Easy: 'bg-green-100 text-green-800 border-green-200',
  Medium: 'bg-amber-100 text-amber-800 border-amber-200',
  Hard: 'bg-red-100 text-red-800 border-red-200',
};

const RecipeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const recipe = recipes.find((r) => r.id === id);

  const [servings, setServings] = useState(recipe?.servings ?? 4);

  if (!recipe) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Recipe not found</h1>
          <p className="text-muted-foreground mb-6">The recipe you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/')} className="bg-primary text-primary-foreground">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Recipes
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Banner */}
      <div
        className="relative h-56 sm:h-72 flex items-center justify-center"
        style={{ background: recipe.gradient }}
      >
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 left-4 bg-black/20 hover:bg-black/30 text-white rounded-full backdrop-blur-sm"
          onClick={() => navigate('/')}
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <span className="text-8xl sm:text-9xl drop-shadow-xl">{recipe.emoji}</span>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 -mt-8 relative z-10 pb-16">
        {/* Title Section */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <Badge
              variant="outline"
              className={`${difficultyColors[recipe.difficulty]} text-xs font-semibold`}
            >
              {recipe.difficulty}
            </Badge>
            <Badge variant="outline" className="text-xs font-medium border-border text-muted-foreground">
              <Globe className="w-3 h-3 mr-1" />
              {recipe.cuisine}
            </Badge>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight mb-2">
            {recipe.name}
          </h1>
          <p className="text-muted-foreground text-base leading-relaxed max-w-2xl">
            {recipe.tagline}
          </p>

          {/* Time badges */}
          <div className="flex flex-wrap gap-4 mt-5">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Timer className="w-4 h-4 text-primary" />
              <span className="font-medium">Prep:</span> {recipe.prepTime}
            </div>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Clock className="w-4 h-4 text-primary" />
              <span className="font-medium">Cook:</span> {recipe.cookTime}
            </div>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <ChefHat className="w-4 h-4 text-primary" />
              <span className="font-medium">Total:</span> {recipe.totalTime}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Ingredients + Nutrition */}
          <div className="lg:col-span-1 space-y-6">
            {/* Servings Adjuster */}
            <ServingsAdjuster servings={servings} onChange={setServings} />

            {/* Ingredients */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
                  <span className="text-sm">🧂</span>
                </span>
                Ingredients
              </h3>
              <IngredientsChecklist
                ingredients={recipe.ingredients}
                servings={servings}
                baseServings={recipe.servings}
              />
            </div>

            {/* Nutrition */}
            <NutritionPanel
              nutrition={recipe.nutrition}
              servings={servings}
              baseServings={recipe.servings}
            />
          </div>

          {/* Right Column: Instructions */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-lg font-bold text-foreground mb-6 flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
                  <span className="text-sm">📋</span>
                </span>
                Instructions
              </h3>
              <div className="space-y-0">
                {recipe.instructions.map((step, i) => (
                  <div key={i} className="flex gap-4">
                    {/* Step number + connector line */}
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shrink-0">
                        {i + 1}
                      </div>
                      {i < recipe.instructions.length - 1 && (
                        <div className="w-0.5 flex-1 bg-border my-1" />
                      )}
                    </div>
                    {/* Step content */}
                    <div className={`pb-6 ${i === recipe.instructions.length - 1 ? 'pb-0' : ''}`}>
                      <p className="text-sm text-foreground leading-relaxed pt-1">
                        {step}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-10" />

        {/* Back button */}
        <div className="text-center">
          <Button
            variant="outline"
            size="lg"
            className="border-border hover:bg-muted"
            onClick={() => navigate('/')}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to All Recipes
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
