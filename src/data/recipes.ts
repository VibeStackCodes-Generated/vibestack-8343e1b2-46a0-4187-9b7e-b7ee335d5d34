export interface Ingredient {
  name: string;
  amount: number;
  unit: string;
}

export interface NutritionFacts {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sodium: number;
}

export interface Recipe {
  id: string;
  name: string;
  tagline: string;
  cookTime: string;
  prepTime: string;
  totalTime: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  servings: number;
  gradient: string;
  emoji: string;
  ingredients: Ingredient[];
  instructions: string[];
  nutrition: NutritionFacts;
  cuisine: string;
}

export const recipes: Recipe[] = [
  {
    id: 'spaghetti-carbonara',
    name: 'Spaghetti Carbonara',
    tagline: 'Classic Roman pasta with crispy guanciale and pecorino',
    cookTime: '20 min',
    prepTime: '10 min',
    totalTime: '30 min',
    difficulty: 'Medium',
    servings: 4,
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 50%, #b45309 100%)',
    emoji: '🍝',
    cuisine: 'Italian',
    ingredients: [
      { name: 'Spaghetti', amount: 400, unit: 'g' },
      { name: 'Guanciale', amount: 200, unit: 'g' },
      { name: 'Egg yolks', amount: 6, unit: '' },
      { name: 'Whole eggs', amount: 2, unit: '' },
      { name: 'Pecorino Romano', amount: 100, unit: 'g' },
      { name: 'Black pepper', amount: 2, unit: 'tsp' },
      { name: 'Salt', amount: 1, unit: 'tbsp' }
    ],
    instructions: [
      'Bring a large pot of salted water to a rolling boil. Add the spaghetti and cook until al dente, about 8-10 minutes.',
      'While the pasta cooks, cut the guanciale into small strips or cubes, about 1cm thick.',
      'Place guanciale in a cold skillet and cook over medium heat for 8-10 minutes until the fat renders and the meat is crispy and golden.',
      'In a bowl, whisk together the egg yolks, whole eggs, and finely grated Pecorino Romano. Add a generous amount of freshly cracked black pepper.',
      'When the pasta is al dente, reserve 1 cup of pasta water, then drain the spaghetti.',
      'Remove the skillet from heat. Add the hot pasta to the guanciale and toss to coat in the rendered fat.',
      'Pour the egg and cheese mixture over the pasta, tossing vigorously. The residual heat will cook the eggs into a creamy sauce. Add pasta water a tablespoon at a time if needed.',
      'Serve immediately with extra Pecorino and black pepper on top.'
    ],
    nutrition: { calories: 620, protein: 28, carbs: 72, fat: 24, fiber: 3, sodium: 890 }
  },
  {
    id: 'chicken-tikka-masala',
    name: 'Chicken Tikka Masala',
    tagline: 'Tender marinated chicken in a rich, spiced tomato cream sauce',
    cookTime: '35 min',
    prepTime: '20 min',
    totalTime: '55 min',
    difficulty: 'Medium',
    servings: 6,
    gradient: 'linear-gradient(135deg, #ef4444 0%, #dc2626 50%, #b91c1c 100%)',
    emoji: '🍛',
    cuisine: 'Indian',
    ingredients: [
      { name: 'Chicken thighs (boneless)', amount: 900, unit: 'g' },
      { name: 'Plain yogurt', amount: 200, unit: 'ml' },
      { name: 'Garam masala', amount: 2, unit: 'tbsp' },
      { name: 'Turmeric', amount: 1, unit: 'tsp' },
      { name: 'Cumin', amount: 1.5, unit: 'tsp' },
      { name: 'Paprika', amount: 1, unit: 'tbsp' },
      { name: 'Crushed tomatoes', amount: 400, unit: 'g' },
      { name: 'Heavy cream', amount: 200, unit: 'ml' },
      { name: 'Onion (diced)', amount: 2, unit: '' },
      { name: 'Garlic cloves', amount: 4, unit: '' },
      { name: 'Fresh ginger', amount: 2, unit: 'tbsp' },
      { name: 'Butter', amount: 30, unit: 'g' },
      { name: 'Cilantro', amount: 3, unit: 'tbsp' },
      { name: 'Salt', amount: 1.5, unit: 'tsp' }
    ],
    instructions: [
      'Cut chicken thighs into bite-sized pieces. Combine yogurt, 1 tbsp garam masala, turmeric, cumin, and 1 tsp salt in a bowl. Add chicken and marinate for at least 30 minutes.',
      'Thread chicken onto skewers or place on a baking sheet. Broil on high for 12-15 minutes, turning once, until charred and cooked through.',
      'Melt butter in a large skillet over medium heat. Sauté diced onions for 5-6 minutes until softened and golden.',
      'Add minced garlic and grated ginger, cook for 1 minute until fragrant.',
      'Stir in paprika, remaining garam masala, and crushed tomatoes. Simmer for 15 minutes, stirring occasionally.',
      'Pour in the heavy cream and stir until the sauce turns a rich orange color. Season with remaining salt.',
      'Add the broiled chicken pieces to the sauce. Simmer for 5 more minutes to let the flavors meld together.',
      'Garnish with fresh cilantro and serve over steamed basmati rice or with warm naan bread.'
    ],
    nutrition: { calories: 485, protein: 38, carbs: 18, fat: 28, fiber: 4, sodium: 780 }
  },
  {
    id: 'thai-green-curry',
    name: 'Thai Green Curry',
    tagline: 'Fragrant coconut curry with vegetables and Thai basil',
    cookTime: '25 min',
    prepTime: '15 min',
    totalTime: '40 min',
    difficulty: 'Easy',
    servings: 4,
    gradient: 'linear-gradient(135deg, #22c55e 0%, #16a34a 50%, #15803d 100%)',
    emoji: '🥘',
    cuisine: 'Thai',
    ingredients: [
      { name: 'Coconut milk', amount: 400, unit: 'ml' },
      { name: 'Green curry paste', amount: 3, unit: 'tbsp' },
      { name: 'Chicken breast', amount: 500, unit: 'g' },
      { name: 'Thai eggplant', amount: 150, unit: 'g' },
      { name: 'Bamboo shoots', amount: 100, unit: 'g' },
      { name: 'Red bell pepper', amount: 1, unit: '' },
      { name: 'Fish sauce', amount: 2, unit: 'tbsp' },
      { name: 'Palm sugar', amount: 1, unit: 'tbsp' },
      { name: 'Thai basil leaves', amount: 1, unit: 'cup' },
      { name: 'Kaffir lime leaves', amount: 4, unit: '' },
      { name: 'Vegetable oil', amount: 1, unit: 'tbsp' }
    ],
    instructions: [
      'Slice chicken breast into thin strips. Cut eggplant into quarters and bell pepper into thin strips.',
      'Heat vegetable oil in a wok or large pan over medium-high heat. Add the green curry paste and fry for 1-2 minutes until fragrant.',
      'Pour in half the coconut milk and stir well. Cook for 3-4 minutes until the oil starts to separate from the coconut milk.',
      'Add the chicken strips and cook for 5 minutes, stirring frequently, until the chicken is mostly cooked through.',
      'Pour in the remaining coconut milk. Add eggplant, bamboo shoots, and torn kaffir lime leaves. Bring to a gentle simmer.',
      'Cook for 10 minutes until the vegetables are tender. Add bell pepper strips in the last 3 minutes.',
      'Season with fish sauce and palm sugar. Taste and adjust the balance of salty, sweet, and spicy.',
      'Remove from heat, stir in fresh Thai basil leaves, and serve over jasmine rice.'
    ],
    nutrition: { calories: 410, protein: 32, carbs: 14, fat: 26, fiber: 3, sodium: 920 }
  },
  {
    id: 'beef-bourguignon',
    name: 'Beef Bourguignon',
    tagline: 'Slow-braised beef stew with red wine, mushrooms, and pearl onions',
    cookTime: '2 hr 30 min',
    prepTime: '30 min',
    totalTime: '3 hr',
    difficulty: 'Hard',
    servings: 6,
    gradient: 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 50%, #5b21b6 100%)',
    emoji: '🥩',
    cuisine: 'French',
    ingredients: [
      { name: 'Beef chuck (cubed)', amount: 1200, unit: 'g' },
      { name: 'Red wine (Burgundy)', amount: 750, unit: 'ml' },
      { name: 'Bacon lardons', amount: 200, unit: 'g' },
      { name: 'Pearl onions', amount: 250, unit: 'g' },
      { name: 'Cremini mushrooms', amount: 300, unit: 'g' },
      { name: 'Carrots', amount: 3, unit: '' },
      { name: 'Garlic cloves', amount: 4, unit: '' },
      { name: 'Tomato paste', amount: 2, unit: 'tbsp' },
      { name: 'Beef stock', amount: 500, unit: 'ml' },
      { name: 'Flour', amount: 3, unit: 'tbsp' },
      { name: 'Thyme sprigs', amount: 4, unit: '' },
      { name: 'Bay leaves', amount: 2, unit: '' },
      { name: 'Butter', amount: 30, unit: 'g' },
      { name: 'Olive oil', amount: 2, unit: 'tbsp' },
      { name: 'Salt and pepper', amount: 1, unit: 'to taste' }
    ],
    instructions: [
      'Pat beef cubes dry with paper towels and season generously with salt and pepper. Dust lightly with flour.',
      'Heat olive oil in a large Dutch oven over high heat. Sear beef in batches until deeply browned on all sides, about 3-4 minutes per batch. Set aside.',
      'In the same pot, cook bacon lardons over medium heat until crispy, about 5 minutes. Remove and set aside.',
      'Add diced carrots to the pot and cook for 3-4 minutes. Add minced garlic and tomato paste, stirring for 1 minute.',
      'Pour in the entire bottle of red wine, scraping up all the browned bits from the bottom of the pot. Bring to a boil.',
      'Return the beef and bacon to the pot. Add beef stock, thyme sprigs, and bay leaves. The liquid should just cover the meat.',
      'Cover and transfer to a 325°F (160°C) oven. Braise for 2 to 2.5 hours until the beef is fork-tender.',
      'While the stew braises, sauté pearl onions and halved mushrooms in butter until golden, about 8 minutes.',
      'Add the mushrooms and pearl onions to the stew in the last 30 minutes of cooking.',
      'Remove bay leaves and thyme stems. Taste and adjust seasoning. Serve with crusty bread or mashed potatoes.'
    ],
    nutrition: { calories: 580, protein: 42, carbs: 22, fat: 28, fiber: 4, sodium: 850 }
  },
  {
    id: 'lemon-herb-salmon',
    name: 'Lemon Herb Salmon',
    tagline: 'Pan-seared salmon with a bright lemon-dill butter sauce',
    cookTime: '15 min',
    prepTime: '10 min',
    totalTime: '25 min',
    difficulty: 'Easy',
    servings: 4,
    gradient: 'linear-gradient(135deg, #f97316 0%, #ea580c 50%, #c2410c 100%)',
    emoji: '🐟',
    cuisine: 'Mediterranean',
    ingredients: [
      { name: 'Salmon fillets', amount: 4, unit: '' },
      { name: 'Lemon', amount: 2, unit: '' },
      { name: 'Fresh dill', amount: 3, unit: 'tbsp' },
      { name: 'Butter', amount: 45, unit: 'g' },
      { name: 'Garlic cloves', amount: 3, unit: '' },
      { name: 'Olive oil', amount: 2, unit: 'tbsp' },
      { name: 'Capers', amount: 1, unit: 'tbsp' },
      { name: 'White wine', amount: 60, unit: 'ml' },
      { name: 'Salt', amount: 1, unit: 'tsp' },
      { name: 'Black pepper', amount: 0.5, unit: 'tsp' },
      { name: 'Asparagus', amount: 400, unit: 'g' }
    ],
    instructions: [
      'Pat salmon fillets dry and season both sides with salt and pepper. Let them come to room temperature for 10 minutes.',
      'Heat olive oil in a large skillet over medium-high heat until shimmering.',
      'Place salmon skin-side up in the pan. Sear for 4 minutes without moving until a golden crust forms.',
      'Flip the salmon and cook for another 3-4 minutes until the internal temperature reaches 125°F (52°C) for medium.',
      'Remove salmon from the pan and set aside. Reduce heat to medium.',
      'Add butter and minced garlic to the same pan. Cook for 30 seconds until fragrant.',
      'Deglaze with white wine and juice of one lemon. Add capers and let the sauce reduce for 2 minutes.',
      'Meanwhile, blanch asparagus in salted boiling water for 3 minutes, then drain.',
      'Stir chopped fresh dill into the butter sauce. Spoon the sauce over the salmon.',
      'Serve salmon over the asparagus with lemon wedges on the side.'
    ],
    nutrition: { calories: 380, protein: 34, carbs: 8, fat: 22, fiber: 2, sodium: 620 }
  },
  {
    id: 'chocolate-lava-cake',
    name: 'Chocolate Lava Cake',
    tagline: 'Decadent individual cakes with a molten dark chocolate center',
    cookTime: '14 min',
    prepTime: '15 min',
    totalTime: '29 min',
    difficulty: 'Hard',
    servings: 4,
    gradient: 'linear-gradient(135deg, #78350f 0%, #92400e 50%, #451a03 100%)',
    emoji: '🍫',
    cuisine: 'French',
    ingredients: [
      { name: 'Dark chocolate (70%)', amount: 170, unit: 'g' },
      { name: 'Unsalted butter', amount: 115, unit: 'g' },
      { name: 'Eggs', amount: 2, unit: '' },
      { name: 'Egg yolks', amount: 2, unit: '' },
      { name: 'Granulated sugar', amount: 65, unit: 'g' },
      { name: 'All-purpose flour', amount: 30, unit: 'g' },
      { name: 'Vanilla extract', amount: 1, unit: 'tsp' },
      { name: 'Cocoa powder', amount: 1, unit: 'tbsp' },
      { name: 'Pinch of salt', amount: 1, unit: '' },
      { name: 'Powdered sugar', amount: 2, unit: 'tbsp' }
    ],
    instructions: [
      'Preheat oven to 425°F (220°C). Butter four 6-ounce ramekins generously and dust with cocoa powder, tapping out the excess.',
      'Melt dark chocolate and butter together in a double boiler or microwave in 30-second intervals, stirring between each. Let cool slightly.',
      'In a separate bowl, whisk together eggs, egg yolks, and granulated sugar until thick and pale, about 2-3 minutes.',
      'Pour the melted chocolate mixture into the egg mixture and fold gently until combined.',
      'Sift in the flour and salt. Fold until just incorporated — do not overmix or the cakes will be dense.',
      'Add vanilla extract and give one final gentle stir.',
      'Divide the batter evenly among the prepared ramekins, filling each about three-quarters full.',
      'Place ramekins on a baking sheet and bake for exactly 12-14 minutes. The edges should be firm but the center should jiggle slightly.',
      'Let cool for 1 minute only, then run a knife around the edges and invert onto plates.',
      'Dust with powdered sugar and serve immediately — the molten center waits for no one.'
    ],
    nutrition: { calories: 520, protein: 8, carbs: 42, fat: 36, fiber: 4, sodium: 180 }
  }
];
