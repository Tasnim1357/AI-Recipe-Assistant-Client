import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Api from "../../../utilities/Api";
import '../HomePages/HomePageCSS/Category.css'

const categories = [
  { name: "Breakfast", icon: "🍳", color: "bg-orange-100" },
  { name: "Lunch", icon: "🥗", color: "bg-green-100" },
  { name: "Dinner", icon: "🍝", color: "bg-red-100" },
  { name: "Desserts", icon: "🧁", color: "bg-pink-100" },
  { name: "Healthy", icon: "🥑", color: "bg-lime-100" },
  { name: "Quick Meals", icon: "⚡", color: "bg-yellow-100" },
];

// const recipes = [
//   {
//     id: 1,
//     name: "Creamy Tomato Pasta",
//     description: "A rich and creamy pasta made with tomatoes and herbs.",
//     time: "25 min",
//     difficulty: "Easy",
//     image:
//       "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     id: 2,
//     name: "Fresh Avocado Salad",
//     description: "A colorful and healthy salad packed with fresh ingredients.",
//     time: "15 min",
//     difficulty: "Easy",
//     image:
//       "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",
//   },
//   {
//     id: 3,
//     name: "Fluffy Berry Pancakes",
//     description: "Soft pancakes topped with berries and a touch of honey.",
//     time: "20 min",
//     difficulty: "Medium",
//     image:
//       "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=900&q=80",
//   },
// ];

const recipes = [
  {
    id: 1,

    // Existing homepage card data
    name: "Creamy Tomato Pasta",
    description: "A rich and creamy pasta made with tomatoes and herbs.",
    time: "25 min",
    difficulty: "Easy",
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80",

    // Recipe details API-style data
    title: "Creamy Tomato Pasta",

    instructions: `Description
A rich and creamy tomato pasta made with tender pasta, tomato sauce, garlic, cream, and aromatic herbs. It is quick, comforting, and perfect for lunch or dinner.

Nutrition Information
Nutritional breakdown:
- Total calories: 520 kcal
- Calories per serving: 520 kcal
- Protein: 17 g
- Carbohydrates: 72 g
- Fat: 19 g
- Fiber: 6 g

Health Benefits
Explain:
- Why this recipe is healthy: This pasta provides carbohydrates for energy along with protein and vegetables from the tomato-based sauce.
- Benefits of main ingredients: Tomatoes provide vitamin C and lycopene. Garlic contains antioxidant compounds, while pasta provides carbohydrates needed for energy.
- Who this recipe is suitable for: Suitable for anyone looking for a quick and filling lunch or dinner.

Preparation Information
- Preparation time: 5 minutes
- Cooking time: 20 minutes
- Total time: 25 minutes
- Number of servings: 1
- Difficulty: Easy

Ingredients
- Pasta (100 g)
- Tomato sauce (150 g)
- Garlic (2 cloves), finely minced
- Cooking cream (50 ml)
- Olive oil (1 tbsp)
- Italian herbs (1/2 tsp)
- Salt (1/2 tsp)
- Black pepper (1/4 tsp)

Equipment
- Medium saucepan
- Frying pan
- Chef's knife
- Cutting board
- Wooden spoon
- Colander

Instructions
1. Bring a saucepan of salted water to a boil.
2. Add the pasta and cook according to the package instructions until tender.
3. Drain the pasta and reserve a small amount of pasta water.
4. Heat olive oil in a frying pan over medium heat.
5. Add the minced garlic and cook for about 30 seconds until fragrant.
6. Add the tomato sauce, Italian herbs, salt, and black pepper.
7. Simmer the tomato sauce for approximately 5 minutes.
8. Lower the heat and stir in the cooking cream.
9. Add the cooked pasta and mix until evenly coated with the creamy tomato sauce.
10. If the sauce is too thick, add a small amount of the reserved pasta water.
11. Remove from heat and serve immediately.

Serving Suggestions
Serve warm with fresh herbs or a small amount of grated cheese. A simple green salad also pairs well with this pasta.

Storage
Allow leftovers to cool completely before placing them in an airtight container. Refrigerate for up to 3 days. Reheat gently in a saucepan or microwave until hot throughout.`,

    recipe_ingredients: [
      {
        ingredient: 1,
        quantity: "100 g",
      },
      {
        ingredient: 2,
        quantity: "150 g",
      },
      {
        ingredient: 3,
        quantity: "2 cloves",
      },
      {
        ingredient: 4,
        quantity: "50 ml",
      },
    ],

    nutrition_info: `Nutritional breakdown:

- Total calories: 520 kcal
- Calories per serving: 520 kcal
- Protein: 17 g
- Carbohydrates: 72 g
- Fat: 19 g
- Fiber: 6 g`,

    health_benefits: `Explain:
- Why this recipe is healthy: This pasta provides carbohydrates for energy along with protein and vegetables from the tomato-based sauce.
- Benefits of main ingredients: Tomatoes provide vitamin C and lycopene. Garlic contains antioxidant compounds, while pasta provides carbohydrates needed for energy.
- Who this recipe is suitable for: Suitable for anyone looking for a quick and filling lunch or dinner.`,
  },

  {
    id: 2,

    // Existing homepage card data
    name: "Fresh Avocado Salad",
    description:
      "A colorful and healthy salad packed with fresh ingredients.",
    time: "15 min",
    difficulty: "Easy",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",

    // Recipe details
    title: "Fresh Avocado Salad",

    instructions: `Description
A refreshing salad made with creamy avocado, crisp vegetables, leafy greens, and a simple lemon and olive oil dressing.

Nutrition Information
Nutritional breakdown:
- Total calories: 340 kcal
- Calories per serving: 340 kcal
- Protein: 7 g
- Carbohydrates: 24 g
- Fat: 26 g
- Fiber: 12 g

Health Benefits
Explain:
- Why this recipe is healthy: This salad contains vegetables, healthy fats, fiber, vitamins, and minerals.
- Benefits of main ingredients: Avocado provides unsaturated fats and fiber. Tomatoes provide vitamin C and lycopene, while leafy greens provide vitamins and minerals.
- Who this recipe is suitable for: Suitable for people looking for a fresh vegetarian lunch, side dish, or light meal.

Preparation Information
- Preparation time: 15 minutes
- Cooking time: 0 minutes
- Total time: 15 minutes
- Number of servings: 1
- Difficulty: Easy

Ingredients
- Avocado (1 medium)
- Mixed lettuce (2 cups)
- Cherry tomatoes (100 g)
- Cucumber (1/2 medium)
- Red onion (1/4 small)
- Lemon juice (1 tbsp)
- Olive oil (1 tbsp)
- Salt (1/4 tsp)
- Black pepper (1/4 tsp)

Equipment
- Cutting board
- Chef's knife
- Large mixing bowl
- Small bowl
- Spoon

Instructions
1. Wash the lettuce, tomatoes, cucumber, and other vegetables thoroughly.
2. Add the mixed lettuce to a large serving bowl.
3. Slice the cherry tomatoes in half.
4. Slice the cucumber into thin pieces.
5. Thinly slice the red onion.
6. Cut the avocado in half, remove the seed, and scoop out the flesh.
7. Cut the avocado into bite-sized pieces.
8. Add the tomatoes, cucumber, red onion, and avocado to the lettuce.
9. In a small bowl, combine the lemon juice, olive oil, salt, and black pepper.
10. Pour the dressing over the salad.
11. Toss gently until all ingredients are lightly coated.
12. Serve immediately.

Serving Suggestions
Enjoy the salad on its own or serve it with grilled chicken, toasted bread, rice, or another main dish.

Storage
This salad is best eaten fresh. If necessary, store it in an airtight container in the refrigerator for up to 1 day. Store the dressing separately when possible.`,

    recipe_ingredients: [
      {
        ingredient: 5,
        quantity: "1 medium",
      },
      {
        ingredient: 6,
        quantity: "2 cups",
      },
      {
        ingredient: 7,
        quantity: "100 g",
      },
      {
        ingredient: 8,
        quantity: "1/2 medium",
      },
    ],

    nutrition_info: `Nutritional breakdown:

- Total calories: 340 kcal
- Calories per serving: 340 kcal
- Protein: 7 g
- Carbohydrates: 24 g
- Fat: 26 g
- Fiber: 12 g`,

    health_benefits: `Explain:
- Why this recipe is healthy: This salad contains vegetables, healthy fats, fiber, vitamins, and minerals.
- Benefits of main ingredients: Avocado provides unsaturated fats and fiber. Tomatoes provide vitamin C and lycopene, while leafy greens provide vitamins and minerals.
- Who this recipe is suitable for: Suitable for people looking for a fresh vegetarian lunch, side dish, or light meal.`,
  },

  {
    id: 3,

    // Existing homepage card data
    name: "Fluffy Berry Pancakes",
    description: "Soft pancakes topped with berries and a touch of honey.",
    time: "20 min",
    difficulty: "Medium",
    image:
      "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=900&q=80",

    // Recipe details
    title: "Fluffy Berry Pancakes",

    instructions: `Description
Soft and fluffy homemade pancakes topped with fresh berries and a light drizzle of honey. A simple and satisfying breakfast recipe.

Nutrition Information
Nutritional breakdown:
- Total calories: 450 kcal
- Calories per serving: 450 kcal
- Protein: 13 g
- Carbohydrates: 71 g
- Fat: 13 g
- Fiber: 6 g

Health Benefits
Explain:
- Why this recipe can be part of a balanced meal: The pancakes provide carbohydrates for energy, while the egg and milk contribute protein.
- Benefits of main ingredients: Berries provide fiber, vitamin C, and antioxidants. Eggs provide protein and several essential nutrients.
- Who this recipe is suitable for: Suitable as a breakfast or occasional sweet meal for people wanting an easy homemade pancake recipe.

Preparation Information
- Preparation time: 5 minutes
- Cooking time: 15 minutes
- Total time: 20 minutes
- Number of servings: 1
- Difficulty: Medium

Ingredients
- All-purpose flour (100 g)
- Milk (120 ml)
- Egg (1)
- Baking powder (1 tsp)
- Sugar (1 tbsp)
- Butter (1 tsp)
- Mixed berries (80 g)
- Honey (1 tbsp)
- Salt (a small pinch)

Equipment
- Mixing bowl
- Whisk
- Measuring cup
- Measuring spoons
- Non-stick frying pan
- Spatula

Instructions
1. Add the flour, baking powder, sugar, and salt to a mixing bowl.
2. Stir the dry ingredients together.
3. In another bowl, whisk together the egg and milk.
4. Pour the wet ingredients into the dry ingredients.
5. Mix gently until combined. Avoid overmixing the batter.
6. Heat a non-stick frying pan over medium-low heat.
7. Add a small amount of butter to the pan.
8. Pour a portion of pancake batter into the pan.
9. Cook until small bubbles appear on the surface and the edges begin to set.
10. Flip the pancake carefully using a spatula.
11. Cook the second side until lightly golden.
12. Repeat with the remaining batter.
13. Stack the pancakes on a serving plate.
14. Add fresh mixed berries on top.
15. Drizzle with honey and serve warm.

Serving Suggestions
Serve the pancakes warm with berries, sliced banana, yogurt, or a small drizzle of honey.

Storage
Allow leftover pancakes to cool before storing them in an airtight container in the refrigerator for up to 3 days. Reheat until warm before serving.`,

    recipe_ingredients: [
      {
        ingredient: 9,
        quantity: "100 g",
      },
      {
        ingredient: 10,
        quantity: "120 ml",
      },
      {
        ingredient: 11,
        quantity: "1 piece",
      },
      {
        ingredient: 12,
        quantity: "80 g",
      },
    ],

    nutrition_info: `Nutritional breakdown:

- Total calories: 450 kcal
- Calories per serving: 450 kcal
- Protein: 13 g
- Carbohydrates: 71 g
- Fat: 13 g
- Fiber: 6 g`,

    health_benefits: `Explain:
- Why this recipe can be part of a balanced meal: The pancakes provide carbohydrates for energy, while the egg and milk contribute protein.
- Benefits of main ingredients: Berries provide fiber, vitamin C, and antioxidants. Eggs provide protein and several essential nutrients.
- Who this recipe is suitable for: Suitable as a breakfast or occasional sweet meal for people wanting an easy homemade pancake recipe.`,
  },
];

const categoryRecipes = {
  Breakfast: [
    {
      id: 101,
      name: "Banana Oat Breakfast Bowl",
      title: "Banana Oat Breakfast Bowl",
      description:
        "Warm creamy oats topped with banana, berries, honey, and crunchy nuts.",
      time: "12 min",
      difficulty: "Easy",
      image:
        "https://images.unsplash.com/photo-1702648982253-8b851013e81f?auto=format&fit=crop&w=900&q=80",

      instructions: `Description
A warm and comforting breakfast bowl made with oats, milk, banana, fresh berries, honey, and crunchy nuts.

Nutrition Information
- Total calories: 390 kcal
- Protein: 12 g
- Carbohydrates: 58 g
- Fat: 13 g
- Fiber: 9 g

Health Benefits
- Oats provide fiber and long-lasting energy.
- Banana provides potassium and natural sweetness.
- Berries provide vitamin C and antioxidants.
- Nuts provide healthy fats and protein.

Preparation Information
- Preparation time: 5 minutes
- Cooking time: 7 minutes
- Total time: 12 minutes
- Number of servings: 1
- Difficulty: Easy

Ingredients
- Rolled oats (60 g)
- Milk (200 ml)
- Banana (1 medium), sliced
- Mixed berries (50 g)
- Honey (1 tsp)
- Almonds (15 g), roughly chopped
- Cinnamon (1/4 tsp)

Equipment
- Small saucepan
- Spoon
- Serving bowl
- Measuring cup

Instructions
1. Add the oats and milk to a small saucepan.
2. Cook over medium-low heat for 5 to 7 minutes while stirring occasionally.
3. Remove from heat when the oats become creamy.
4. Transfer the oats to a serving bowl.
5. Top with sliced banana and mixed berries.
6. Sprinkle with almonds and cinnamon.
7. Drizzle with honey and serve warm.

Serving Suggestions
Serve with additional fresh fruit if desired.

Storage
Cooked oats can be refrigerated in an airtight container for up to 2 days.`,

      recipe_ingredients: [],

      nutrition_info: `Nutritional breakdown:
- Total calories: 390 kcal
- Protein: 12 g
- Carbohydrates: 58 g
- Fat: 13 g
- Fiber: 9 g`,

      health_benefits: `Oats provide fiber and sustained energy. Banana provides potassium, berries contain antioxidants, and almonds add healthy fats and protein.`,
    },

    {
      id: 102,
      name: "Spinach Egg Breakfast Toast",
      title: "Spinach Egg Breakfast Toast",
      description:
        "Crispy whole-grain toast topped with spinach, egg, and fresh tomato.",
      time: "15 min",
      difficulty: "Easy",
      image:
        "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80",

      instructions: `Description
A quick savory breakfast with crispy toast, tender spinach, egg, and fresh tomato.

Nutrition Information
- Total calories: 320 kcal
- Protein: 18 g
- Carbohydrates: 30 g
- Fat: 14 g
- Fiber: 6 g

Health Benefits
Egg provides protein while spinach and tomato contribute vitamins and minerals.

Preparation Information
- Preparation time: 5 minutes
- Cooking time: 10 minutes
- Total time: 15 minutes
- Number of servings: 1
- Difficulty: Easy

Ingredients
- Whole-grain bread (2 slices)
- Egg (1 large)
- Fresh spinach (50 g)
- Tomato (1/2 medium), sliced
- Olive oil (1 tsp)
- Salt (1/4 tsp)
- Black pepper (1/4 tsp)

Equipment
- Frying pan
- Toaster
- Spatula
- Cutting board
- Knife

Instructions
1. Toast the bread until lightly crisp.
2. Heat olive oil in a frying pan.
3. Add spinach and cook until slightly wilted.
4. Move the spinach aside and cook the egg.
5. Place spinach over the toast.
6. Add tomato slices.
7. Place the cooked egg on top.
8. Season with salt and black pepper.

Serving Suggestions
Serve immediately while warm.

Storage
Best enjoyed freshly prepared.`,

      recipe_ingredients: [],

      nutrition_info: `Nutritional breakdown:
- Total calories: 320 kcal
- Protein: 18 g
- Carbohydrates: 30 g
- Fat: 14 g
- Fiber: 6 g`,

      health_benefits:
        "Egg provides protein while spinach, tomato, and whole-grain bread provide fiber, vitamins, and minerals.",
    },
  ],

  Lunch: [
    {
      id: 201,
      name: "Lemon Herb Chicken Wrap",
      title: "Lemon Herb Chicken Wrap",
      description:
        "Juicy lemon-herb chicken wrapped with lettuce, tomato, and creamy yogurt sauce.",
      time: "25 min",
      difficulty: "Easy",
      image:
        "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=80",

      instructions: `Description
A fresh chicken wrap made with seasoned chicken, crisp vegetables, and a simple yogurt sauce.

Nutrition Information
- Total calories: 470 kcal
- Protein: 38 g
- Carbohydrates: 44 g
- Fat: 16 g
- Fiber: 7 g

Health Benefits
Chicken provides protein while lettuce and tomato contribute vitamins and freshness.

Preparation Information
- Preparation time: 10 minutes
- Cooking time: 15 minutes
- Total time: 25 minutes
- Number of servings: 1
- Difficulty: Easy

Ingredients
- Chicken breast (150 g), sliced
- Whole-wheat tortilla (1 large)
- Lettuce (1 cup), shredded
- Tomato (1/2 medium), sliced
- Greek yogurt (2 tbsp)
- Lemon juice (1 tbsp)
- Olive oil (1 tsp)
- Dried oregano (1/2 tsp)
- Salt (1/4 tsp)
- Black pepper (1/4 tsp)

Equipment
- Frying pan
- Cutting board
- Knife
- Mixing bowl

Instructions
1. Season chicken with oregano, salt, black pepper, and lemon juice.
2. Heat olive oil in a frying pan.
3. Cook chicken until fully cooked.
4. Mix Greek yogurt with a small amount of lemon juice.
5. Warm the tortilla briefly.
6. Add lettuce, tomato, and cooked chicken.
7. Spoon yogurt sauce over the filling.
8. Roll tightly and serve.

Serving Suggestions
Serve with fresh cucumber slices or fruit.

Storage
Keep cooked chicken refrigerated for up to 3 days.`,

      recipe_ingredients: [],

      nutrition_info: `Nutritional breakdown:
- Total calories: 470 kcal
- Protein: 38 g
- Carbohydrates: 44 g
- Fat: 16 g
- Fiber: 7 g`,

      health_benefits:
        "Chicken provides protein and the vegetables provide fiber, vitamins, and minerals.",
    },

    {
      id: 202,
      name: "Roasted Veggie Couscous Bowl",
      title: "Roasted Veggie Couscous Bowl",
      description:
        "Fluffy couscous with colorful roasted vegetables and a fresh lemon dressing.",
      time: "30 min",
      difficulty: "Easy",
      image:
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",

      instructions: `Description
A colorful lunch bowl combining couscous with roasted vegetables and lemon dressing.

Nutrition Information
- Total calories: 430 kcal
- Protein: 13 g
- Carbohydrates: 67 g
- Fat: 13 g
- Fiber: 10 g

Health Benefits
This meal contains a variety of vegetables that provide fiber and micronutrients.

Preparation Information
- Preparation time: 10 minutes
- Cooking time: 20 minutes
- Total time: 30 minutes
- Number of servings: 1
- Difficulty: Easy

Ingredients
- Couscous (80 g)
- Bell pepper (1/2), diced
- Zucchini (1/2 small), diced
- Carrot (1 small), sliced
- Chickpeas (80 g)
- Olive oil (1 tbsp)
- Lemon juice (1 tbsp)
- Parsley (1 tbsp), chopped
- Salt (1/4 tsp)
- Black pepper (1/4 tsp)

Equipment
- Baking tray
- Mixing bowl
- Saucepan
- Knife
- Cutting board

Instructions
1. Preheat the oven to 200°C.
2. Place pepper, zucchini, and carrot on a baking tray.
3. Add half the olive oil and season.
4. Roast for approximately 20 minutes.
5. Prepare couscous according to package instructions.
6. Add chickpeas and roasted vegetables.
7. Mix lemon juice with remaining olive oil.
8. Pour over the bowl and garnish with parsley.

Serving Suggestions
Serve warm or at room temperature.

Storage
Refrigerate in an airtight container for up to 3 days.`,

      recipe_ingredients: [],

      nutrition_info: `Nutritional breakdown:
- Total calories: 430 kcal
- Protein: 13 g
- Carbohydrates: 67 g
- Fat: 13 g
- Fiber: 10 g`,

      health_benefits:
        "Vegetables and chickpeas provide fiber, plant protein, vitamins, and minerals.",
    },
  ],

  Dinner: [
    {
      id: 301,
      name: "Garlic Salmon Rice Plate",
      title: "Garlic Salmon Rice Plate",
      description:
        "Pan-seared salmon served with fluffy rice, broccoli, and garlic lemon sauce.",
      time: "30 min",
      difficulty: "Medium",
      image:
        "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80",

      instructions: `Description
Tender pan-seared salmon served with rice and broccoli.

Nutrition Information
- Total calories: 610 kcal
- Protein: 40 g
- Carbohydrates: 58 g
- Fat: 23 g
- Fiber: 7 g

Health Benefits
Salmon provides protein and omega-3 fats while broccoli contributes fiber and vitamin C.

Preparation Information
- Preparation time: 10 minutes
- Cooking time: 20 minutes
- Total time: 30 minutes
- Number of servings: 1
- Difficulty: Medium

Ingredients
- Salmon fillet (160 g)
- Cooked rice (150 g)
- Broccoli (120 g)
- Garlic (2 cloves), minced
- Lemon juice (1 tbsp)
- Olive oil (1 tsp)
- Salt (1/4 tsp)
- Black pepper (1/4 tsp)

Equipment
- Frying pan
- Saucepan
- Knife
- Cutting board

Instructions
1. Season salmon with salt and black pepper.
2. Heat olive oil in a pan.
3. Cook salmon until cooked through.
4. Steam broccoli until tender.
5. Add garlic to the pan and cook briefly.
6. Add lemon juice.
7. Serve salmon with rice and broccoli.
8. Spoon the garlic lemon mixture over the salmon.

Serving Suggestions
Serve warm with an extra lemon wedge.

Storage
Store refrigerated for up to 2 days.`,

      recipe_ingredients: [],

      nutrition_info: `Nutritional breakdown:
- Total calories: 610 kcal
- Protein: 40 g
- Carbohydrates: 58 g
- Fat: 23 g
- Fiber: 7 g`,

      health_benefits:
        "Salmon provides protein and omega-3 fats, while broccoli adds fiber and vitamins.",
    },

    {
      id: 302,
      name: "One-Pot Mushroom Chicken",
      title: "One-Pot Mushroom Chicken",
      description:
        "Tender chicken and mushrooms cooked together in a light creamy herb sauce.",
      time: "35 min",
      difficulty: "Medium",
      image:
        "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80",

      instructions: `Description
A comforting one-pot chicken dinner with mushrooms and herbs.

Nutrition Information
- Total calories: 480 kcal
- Protein: 45 g
- Carbohydrates: 18 g
- Fat: 25 g
- Fiber: 4 g

Preparation Information
- Preparation time: 10 minutes
- Cooking time: 25 minutes
- Total time: 35 minutes
- Number of servings: 1
- Difficulty: Medium

Ingredients
- Chicken breast (180 g), sliced
- Mushrooms (120 g), sliced
- Garlic (2 cloves), minced
- Onion (1/2 small), diced
- Cooking cream (50 ml)
- Chicken stock (100 ml)
- Olive oil (1 tsp)
- Dried thyme (1/2 tsp)
- Salt (1/4 tsp)
- Black pepper (1/4 tsp)

Equipment
- Deep frying pan
- Knife
- Cutting board
- Wooden spoon

Instructions
1. Heat olive oil in a deep frying pan.
2. Cook chicken until lightly golden.
3. Remove chicken temporarily.
4. Cook onion, mushrooms, and garlic.
5. Add chicken stock and thyme.
6. Return chicken to the pan.
7. Simmer until chicken is fully cooked.
8. Add cream and cook for another 2 minutes.

Serving Suggestions
Serve with rice, potatoes, or vegetables.

Storage
Refrigerate for up to 3 days.`,

      recipe_ingredients: [],

      nutrition_info: `Nutritional breakdown:
- Total calories: 480 kcal
- Protein: 45 g
- Carbohydrates: 18 g
- Fat: 25 g
- Fiber: 4 g`,

      health_benefits:
        "Chicken provides protein, while mushrooms provide several vitamins and minerals.",
    },
  ],

  Desserts: [
    {
      id: 401,
      name: "Cinnamon Apple Yogurt Parfait",
      title: "Cinnamon Apple Yogurt Parfait",
      description:
        "Creamy yogurt layered with warm cinnamon apples and crunchy granola.",
      time: "15 min",
      difficulty: "Easy",
      image:
        "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",

      instructions: `Description
A simple layered dessert with yogurt, warm cinnamon apples, granola, and honey.

Nutrition Information
- Total calories: 310 kcal
- Protein: 14 g
- Carbohydrates: 48 g
- Fat: 8 g
- Fiber: 6 g

Preparation Information
- Preparation time: 5 minutes
- Cooking time: 10 minutes
- Total time: 15 minutes
- Number of servings: 1
- Difficulty: Easy

Ingredients
- Greek yogurt (150 g)
- Apple (1 medium), diced
- Granola (30 g)
- Honey (1 tsp)
- Cinnamon (1/2 tsp)
- Water (2 tbsp)

Equipment
- Small saucepan
- Glass or bowl
- Spoon
- Knife

Instructions
1. Add diced apple, cinnamon, and water to a saucepan.
2. Cook until the apple becomes tender.
3. Add half the yogurt to a serving glass.
4. Add some cooked apple.
5. Sprinkle with granola.
6. Repeat the layers.
7. Finish with honey.

Serving Suggestions
Serve immediately.

Storage
Keep refrigerated and consume within 1 day.`,

      recipe_ingredients: [],

      nutrition_info: `Nutritional breakdown:
- Total calories: 310 kcal
- Protein: 14 g
- Carbohydrates: 48 g
- Fat: 8 g
- Fiber: 6 g`,

      health_benefits:
        "Apple contributes fiber, while Greek yogurt provides protein and calcium.",
    },

    {
      id: 402,
      name: "Chocolate Banana Oat Bites",
      title: "Chocolate Banana Oat Bites",
      description:
        "Soft bite-sized banana and oat treats with a touch of cocoa.",
      time: "25 min",
      difficulty: "Easy",
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",

      instructions: `Description
Small baked oat bites made with banana, oats, cocoa, and a little honey.

Nutrition Information
- Total calories: 280 kcal
- Protein: 7 g
- Carbohydrates: 50 g
- Fat: 7 g
- Fiber: 8 g

Preparation Information
- Preparation time: 10 minutes
- Cooking time: 15 minutes
- Total time: 25 minutes
- Number of servings: 2
- Difficulty: Easy

Ingredients
- Banana (1 large), mashed
- Rolled oats (80 g)
- Cocoa powder (1 tbsp)
- Honey (1 tbsp)
- Milk (2 tbsp)
- Vanilla extract (1/2 tsp)

Equipment
- Mixing bowl
- Baking tray
- Fork
- Baking paper

Instructions
1. Preheat the oven to 180°C.
2. Mash the banana in a bowl.
3. Add oats, cocoa, honey, milk, and vanilla.
4. Mix thoroughly.
5. Form small bite-sized portions.
6. Place them on a lined baking tray.
7. Bake for approximately 15 minutes.
8. Cool slightly before serving.

Serving Suggestions
Enjoy as a simple dessert or snack.

Storage
Store in an airtight container for up to 2 days.`,

      recipe_ingredients: [],

      nutrition_info: `Nutritional breakdown:
- Total calories: 280 kcal
- Protein: 7 g
- Carbohydrates: 50 g
- Fat: 7 g
- Fiber: 8 g`,

      health_benefits:
        "Banana and oats provide carbohydrates and fiber, while cocoa contributes flavor and plant compounds.",
    },
  ],

  Healthy: [
    {
      id: 501,
      name: "Quinoa Chickpea Power Bowl",
      title: "Quinoa Chickpea Power Bowl",
      description:
        "A colorful bowl with quinoa, chickpeas, cucumber, tomato, and lemon dressing.",
      time: "25 min",
      difficulty: "Easy",
      image:
        "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80",

      instructions: `Description
A fresh quinoa bowl packed with vegetables and chickpeas.

Nutrition Information
- Total calories: 440 kcal
- Protein: 17 g
- Carbohydrates: 63 g
- Fat: 14 g
- Fiber: 13 g

Preparation Information
- Preparation time: 10 minutes
- Cooking time: 15 minutes
- Total time: 25 minutes
- Number of servings: 1
- Difficulty: Easy

Ingredients
- Quinoa (70 g)
- Chickpeas (100 g)
- Cucumber (1/2 medium), diced
- Cherry tomatoes (80 g), halved
- Spinach (1 cup)
- Olive oil (1 tbsp)
- Lemon juice (1 tbsp)
- Parsley (1 tbsp), chopped
- Salt (1/4 tsp)
- Black pepper (1/4 tsp)

Equipment
- Saucepan
- Mixing bowl
- Knife
- Cutting board

Instructions
1. Cook quinoa according to package instructions.
2. Allow quinoa to cool slightly.
3. Add spinach to a bowl.
4. Add quinoa, chickpeas, cucumber, and tomatoes.
5. Combine olive oil and lemon juice.
6. Pour the dressing over the bowl.
7. Season and garnish with parsley.

Serving Suggestions
Serve warm or chilled.

Storage
Refrigerate for up to 3 days.`,

      recipe_ingredients: [],

      nutrition_info: `Nutritional breakdown:
- Total calories: 440 kcal
- Protein: 17 g
- Carbohydrates: 63 g
- Fat: 14 g
- Fiber: 13 g`,

      health_benefits:
        "Quinoa and chickpeas provide plant protein and fiber, while fresh vegetables provide vitamins and minerals.",
    },

    {
      id: 502,
      name: "Grilled Chicken Veggie Plate",
      title: "Grilled Chicken Veggie Plate",
      description:
        "Herb-grilled chicken served with colorful roasted vegetables.",
      time: "30 min",
      difficulty: "Easy",
      image:
        "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=900&q=80",

      instructions: `Description
A simple plate of grilled chicken with roasted vegetables and fresh lemon.

Nutrition Information
- Total calories: 420 kcal
- Protein: 46 g
- Carbohydrates: 26 g
- Fat: 15 g
- Fiber: 8 g

Preparation Information
- Preparation time: 10 minutes
- Cooking time: 20 minutes
- Total time: 30 minutes
- Number of servings: 1
- Difficulty: Easy

Ingredients
- Chicken breast (180 g)
- Broccoli (100 g)
- Bell pepper (1/2 medium)
- Zucchini (1/2 medium)
- Olive oil (1 tbsp)
- Lemon juice (1 tbsp)
- Dried herbs (1/2 tsp)
- Salt (1/4 tsp)
- Black pepper (1/4 tsp)

Equipment
- Grill pan
- Baking tray
- Knife
- Cutting board

Instructions
1. Season chicken with herbs, salt, pepper, and lemon.
2. Chop the vegetables.
3. Toss vegetables with a small amount of olive oil.
4. Roast vegetables until tender.
5. Grill chicken until fully cooked.
6. Allow the chicken to rest briefly.
7. Serve chicken with roasted vegetables.

Serving Suggestions
Serve with a lemon wedge.

Storage
Refrigerate leftovers for up to 3 days.`,

      recipe_ingredients: [],

      nutrition_info: `Nutritional breakdown:
- Total calories: 420 kcal
- Protein: 46 g
- Carbohydrates: 26 g
- Fat: 15 g
- Fiber: 8 g`,

      health_benefits:
        "Chicken provides protein and the colorful vegetables contribute fiber, vitamins, and minerals.",
    },
  ],

  "Quick Meals": [
    {
      id: 601,
      name: "10-Minute Egg Fried Rice",
      title: "10-Minute Egg Fried Rice",
      description:
        "Fast fried rice with egg, peas, carrots, and a simple savory sauce.",
      time: "10 min",
      difficulty: "Easy",
      image:
        "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=80",

      instructions: `Description
A quick fried rice recipe perfect for using already-cooked rice.

Nutrition Information
- Total calories: 430 kcal
- Protein: 16 g
- Carbohydrates: 60 g
- Fat: 14 g
- Fiber: 5 g

Preparation Information
- Preparation time: 3 minutes
- Cooking time: 7 minutes
- Total time: 10 minutes
- Number of servings: 1
- Difficulty: Easy

Ingredients
- Cooked rice (180 g)
- Egg (1 large)
- Frozen peas (40 g)
- Carrot (1/2 small), finely diced
- Soy sauce (1 tbsp)
- Cooking oil (1 tsp)
- Spring onion (1), sliced

Equipment
- Frying pan
- Spatula
- Knife
- Cutting board

Instructions
1. Heat oil in a frying pan.
2. Add carrot and peas.
3. Cook for approximately 2 minutes.
4. Move vegetables to one side.
5. Add the egg and scramble.
6. Add cooked rice.
7. Add soy sauce.
8. Stir everything together.
9. Garnish with spring onion and serve.

Serving Suggestions
Serve immediately while hot.

Storage
Refrigerate leftovers promptly and reheat thoroughly before eating.`,

      recipe_ingredients: [],

      nutrition_info: `Nutritional breakdown:
- Total calories: 430 kcal
- Protein: 16 g
- Carbohydrates: 60 g
- Fat: 14 g
- Fiber: 5 g`,

      health_benefits:
        "Egg provides protein while peas and carrots add vegetables, fiber, and nutrients.",
    },

    {
      id: 602,
      name: "Cheesy Tomato Tortilla Melt",
      title: "Cheesy Tomato Tortilla Melt",
      description:
        "A crispy tortilla filled with melted cheese, tomato, spinach, and herbs.",
      time: "12 min",
      difficulty: "Easy",
      image:
        "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=900&q=80",

      instructions: `Description
A fast crispy tortilla filled with melted cheese and vegetables.

Nutrition Information
- Total calories: 360 kcal
- Protein: 16 g
- Carbohydrates: 37 g
- Fat: 17 g
- Fiber: 6 g

Preparation Information
- Preparation time: 5 minutes
- Cooking time: 7 minutes
- Total time: 12 minutes
- Number of servings: 1
- Difficulty: Easy

Ingredients
- Whole-wheat tortilla (1 large)
- Cheddar cheese (40 g), grated
- Tomato (1/2 medium), sliced
- Spinach (30 g)
- Dried oregano (1/4 tsp)
- Olive oil (1/2 tsp)

Equipment
- Frying pan
- Spatula
- Knife
- Cutting board

Instructions
1. Place the tortilla on a clean surface.
2. Add cheese to one half.
3. Add tomato and spinach.
4. Sprinkle with oregano.
5. Fold the tortilla in half.
6. Heat a frying pan with a small amount of olive oil.
7. Cook each side until golden and the cheese melts.
8. Slice and serve warm.

Serving Suggestions
Serve with fresh salad or yogurt dip.

Storage
Best served immediately.`,

      recipe_ingredients: [],

      nutrition_info: `Nutritional breakdown:
- Total calories: 360 kcal
- Protein: 16 g
- Carbohydrates: 37 g
- Fat: 17 g
- Fiber: 6 g`,

      health_benefits:
        "Cheese provides protein and calcium, while spinach and tomato add vegetables and micronutrients.",
    },
  ],
};
const HomePage = () => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const navigate = useNavigate();
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;
 
 
  const handleGenerateRecipe = () => {

  navigate("/user-dashboard/generate-recipe");

  };

  const handleLogout = async () => {
  try {
    await Api.post("/api/token/logout/");
  } catch (error) {
    console.error("Logout failed:", error);
  } finally {
    localStorage.removeItem("user");

    navigate("/login", {
      replace: true,
    });
  }
};
  const heroRecipes = [
  {
    id: 1,
    name: "Fresh Vegetable Bowl",
    description: "Healthy, colorful, and ready in 20 minutes.",
    time: "20 min",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 2,
    name: "Creamy Tomato Pasta",
    description: "A comforting pasta dish with fresh herbs.",
    time: "25 min",
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 3,
    name: "Fluffy Berry Pancakes",
    description: "A sweet breakfast topped with fresh berries.",
    time: "15 min",
    image:
      "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 4,
    name: "Avocado Garden Salad",
    description: "Fresh vegetables with creamy avocado.",
    time: "10 min",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=80",
  },
];

        const [currentSlide, setCurrentSlide] = useState(0);

        const showPreviousSlide = () => {
        setCurrentSlide((previousSlide) =>
            previousSlide === 0 ? heroRecipes.length - 1 : previousSlide - 1
        );
        };

        const showNextSlide = () => {
        setCurrentSlide((previousSlide) =>
            previousSlide === heroRecipes.length - 1 ? 0 : previousSlide + 1
        );
        };

        useEffect(() => {
        const sliderInterval = setInterval(() => {
            setCurrentSlide((previousSlide) =>
            previousSlide === heroRecipes.length - 1 ? 0 : previousSlide + 1
            );
        }, 4000);

  return () => clearInterval(sliderInterval);
}, []);


const selectedCategoryRecipes = selectedCategory
  ? categoryRecipes[selectedCategory] || []
  : [];
  return (
    <div className="min-h-screen bg-[#fffaf4] text-slate-900">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-orange-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <a href="/" className="flex items-center gap-2">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-500 text-2xl shadow-lg shadow-orange-200">
              👨‍🍳
            </div>

            <div>
              <h1 className="text-xl font-bold leading-none">
                Recipe<span className="text-orange-500">AI</span>
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Your smart kitchen assistant
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a
              href="#home"
              className="text-orange-500 transition hover:text-orange-600"
            >
              Home
            </a>
            <a
              href="#categories"
              className="text-slate-600 transition hover:text-orange-500"
            >
              Categories
            </a>
            <a
              href="#recipes"
              className="text-slate-600 transition hover:text-orange-500"
            >
              Recipes
            </a>
            <a
              href="#about"
              className="text-slate-600 transition hover:text-orange-500"
            >
              About
            </a>
          </nav>

          {
            user?.id ? (
          <div className="flex items-center gap-4">
                <button
                type="button"
                onClick={
                () => {
                    navigate("/user-dashboard");
                }
                }
                className="rounded-full cursor-pointer bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-0.5 hover:bg-orange-600"
              >
                Dashboard
              </button>
                <button
                type="button"
                onClick={handleLogout}
                className="rounded-full cursor-pointer bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-0.5 hover:bg-orange-600"
              >
                Sign Out
              </button>
          </div>
            ) : (
                       <button
            type="button"

            onClick={() => {
                navigate("/login");
            }}
            className="rounded-full cursor-pointer bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-0.5 hover:bg-orange-600"
          >
            Sign In
          </button>
            )

          }

 
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section
          id="home"
          className="relative overflow-hidden px-5 py-16 md:px-8 md:py-24"
        >
          <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl" />
          <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-yellow-200/40 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-medium text-orange-600 shadow-sm">
                <span>✨</span>
                Powered by Tasnim's AI Model
              </div>

              <h2 className="max-w-2xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Turn your ingredients into
                <span className="block text-orange-500">
                  delicious recipes.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
                Tell RecipeAI what ingredients you have, and receive a
                personalized recipe in seconds. Save time, reduce food waste,
                and discover something tasty.
              </p>

              {/* Search Box */}
              <div className="mt-8 max-w-2xl rounded-3xl border border-orange-100 bg-white p-3 shadow-xl shadow-orange-100/70">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <div className="flex flex-1 items-center gap-3 rounded-2xl bg-slate-50 px-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 shrink-0 text-slate-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m21 21-4.35-4.35m2.1-5.4a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z"
                      />
                    </svg>

                    <input
                      type="text"
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          handleGenerateRecipe();
                        }
                      }}
                      placeholder="Enter ingredients, e.g. chicken, rice, tomatoes"
                      className="w-full bg-transparent py-4 text-sm outline-none placeholder:text-slate-400"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleGenerateRecipe}
                    className="rounded-2xl cursor-pointer bg-orange-500 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-orange-200 transition hover:bg-orange-600 active:scale-95"
                  >
                    Generate Recipe
                  </button>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-slate-500">
                <span>Popular:</span>

                {["Chicken", "Pasta", "Vegetarian", "Under 30 min"].map(
                  (item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setSearch(item)}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1.5 transition hover:border-orange-300 hover:text-orange-500"
                    >
                      {item}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Hero Recipe Slider */}
        <div className="relative mx-auto w-full max-w-lg">
        {/* Background decoration */}
        <div className="absolute inset-5 rotate-6 rounded-[3rem] bg-orange-300/50" />

        {/* Slider container */}
        <div className="group relative h-[430px] overflow-hidden rounded-[3rem] shadow-2xl">
            {heroRecipes.map((recipe, index) => (
            <div
                key={recipe.id}
                className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                index === currentSlide
                    ? "translate-x-0 opacity-100"
                    : index < currentSlide
                    ? "-translate-x-full opacity-0"
                    : "translate-x-full opacity-0"
                }`}
            >
                <img
                src={recipe.image}
                alt={recipe.name}
                className="h-full w-full object-cover"
                />

                {/* Dark image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                {/* Recipe information */}
                <div className="absolute bottom-0 left-0 right-0 p-7 text-white">
                <div className="mb-3 flex items-center gap-2">
                    <span className="rounded-full bg-orange-500 px-3 py-1 text-xs font-bold">
                    AI Recipe
                    </span>

                    <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur-md">
                    ⏱️ {recipe.time}
                    </span>
                </div>

                <h3 className="text-2xl font-black">{recipe.name}</h3>

                <p className="mt-2 max-w-sm text-sm leading-6 text-white/80">
                    {recipe.description}
                </p>

                <button
                    type="button"
                    className="mt-4 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-orange-600 transition hover:bg-orange-50"
                >
                    View Recipe
                </button>
                </div>
            </div>
            ))}

            {/* Previous button */}
            <button
            type="button"
            onClick={showPreviousSlide}
            aria-label="Show previous recipe"
            className="absolute left-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl text-slate-800 opacity-0 shadow-lg backdrop-blur-md transition hover:scale-110 hover:bg-white group-hover:opacity-100"
            >
            ←
            </button>

            {/* Next button */}
            <button
            type="button"
            onClick={showNextSlide}
            aria-label="Show next recipe"
            className="absolute right-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl text-slate-800 opacity-0 shadow-lg backdrop-blur-md transition hover:scale-110 hover:bg-white group-hover:opacity-100"
            >
            →
            </button>

            {/* Slide indicators */}
            <div className="absolute bottom-5 right-6 z-20 flex items-center gap-2">
            {heroRecipes.map((recipe, index) => (
                <button
                key={recipe.id}
                type="button"
                onClick={() => setCurrentSlide(index)}
                aria-label={`Show ${recipe.name}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                    currentSlide === index
                    ? "w-8 bg-orange-500"
                    : "w-2.5 bg-white/60 hover:bg-white"
                }`}
                />
            ))}
            </div>
        </div>

        {/* Bottom floating card */}
        <div className="absolute -bottom-5 -left-4 z-30 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-xl backdrop-blur">
            <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-xl">
                🥬
            </div>

            <div>
                <p className="text-xs text-slate-500">Fresh ideas</p>
                <p className="font-bold">10,000+ recipes</p>
            </div>
            </div>
        </div>

        {/* Top floating card */}
        <div className="absolute -right-3 top-8 z-30 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-xl backdrop-blur">
            <p className="text-sm font-bold text-orange-500">
            ⚡ Ready in seconds
            </p>
        </div>
        </div>
          </div>
        </section>

        {/* Categories */}
<section
  id="categories"
  className="bg-white px-5 py-16 md:px-8 md:py-20"
>
  <div className="mx-auto max-w-7xl">
    {/* Heading */}
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p className="font-semibold uppercase tracking-wider text-orange-500">
          Explore
        </p>

        <h2 className="mt-2 text-3xl font-black sm:text-4xl">
          Browse by category
        </h2>

        <p className="mt-3 text-slate-500">
          Find the perfect recipe for any time of the day.
        </p>
      </div>
    </div>



    {/* Category Cards */}
    <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
      {categories.map((category, index) => {
        const isSelected = selectedCategory === category.name;

        return (
          <button
            key={category.name}
            type="button"

            onClick={() =>
              setSelectedCategory((current) =>
                current === category.name ? null : category.name
              )
            }

            style={{
              animationDelay: `${index * 0.25}s`,
            }}

            className={`category-float group cursor-pointer relative overflow-hidden rounded-[1.8rem] border
              px-4 py-6 text-center
              transition-[box-shadow,border-color,background-color] duration-300

              ${
                isSelected
                  ? "border-orange-400 bg-orange-50 shadow-xl shadow-orange-200/60 ring-2 ring-orange-200"
                  : "border-orange-100 bg-white shadow-md shadow-orange-100/40 hover:border-orange-300 hover:shadow-2xl hover:shadow-orange-200/70"
              }
            `}
          >
            {/* Background Glow */}
            <div
              className={`absolute -right-10 -top-10 h-28 w-28 rounded-full
                bg-orange-200/40 blur-3xl
                transition-all duration-500
                group-hover:scale-[2]
                group-hover:bg-orange-300/50
                ${
                  isSelected
                    ? "scale-[1.8] opacity-100"
                    : "scale-75 opacity-30"
                }
              `}
            />

            {/* Bottom glow */}
            <div
              className="absolute -bottom-12 left-1/2 h-20 w-24
              -translate-x-1/2 rounded-full bg-orange-200/30
              opacity-0 blur-2xl transition duration-500
              group-hover:opacity-100"
            />

            {/* Small top decoration */}
            <div
              className={`absolute left-1/2 top-3 h-1 rounded-full bg-orange-400
                transition-all duration-500
                ${
                  isSelected
                    ? "w-8 -translate-x-1/2 opacity-100"
                    : "w-0 -translate-x-1/2 opacity-0 group-hover:w-8 group-hover:opacity-100"
                }
              `}
            />

            {/* Icon Area */}
            <div className="relative z-10">
              <div
                className={`mx-auto flex h-[68px] w-[68px] items-center justify-center
                  rounded-[1.4rem] text-3xl
                  shadow-sm
                  transition-all duration-500 ease-out

                  group-hover:-rotate-6
                  group-hover:scale-115
                  group-hover:shadow-lg

                  ${category.color}

                  ${
                    isSelected
                      ? "-rotate-3 scale-110 shadow-lg"
                      : ""
                  }
                `}
              >
                <span className="transition-transform duration-500 group-hover:scale-110">
                  {category.icon}
                </span>
              </div>
            </div>

            {/* Category Name */}
            <h3
              className={`relative z-10 mt-5 text-[15px] font-black
                transition-colors duration-300
                ${
                  isSelected
                    ? "text-orange-600"
                    : "text-slate-800 group-hover:text-orange-500"
                }
              `}
            >
              {category.name}
            </h3>

            {/* Small text */}
            <p
              className={`relative z-10 mt-1 text-xs transition duration-300 ${
                isSelected
                  ? "text-orange-500"
                  : "text-slate-400 group-hover:text-slate-500"
              }`}
            >
              Explore recipes
            </p>

            {/* Bottom animated line */}
            <div
              className={`relative z-10 mx-auto mt-4 h-1 rounded-full
                bg-gradient-to-r from-orange-400 to-amber-400
                transition-all duration-500

                ${
                  isSelected
                    ? "w-10 opacity-100"
                    : "w-2 opacity-30 group-hover:w-10 group-hover:opacity-100"
                }
              `}
            />

           
          </button>
        );
      })}
    </div>

    {/* SELECTED CATEGORY RECIPES */}
    {selectedCategory && (
      <div className="mt-14">
        {/* Recipe heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-orange-500">
              Discover
            </p>

            <h2 className="mt-1 text-2xl font-black sm:text-3xl">
              {selectedCategory} Recipes
            </h2>

            <p className="mt-2 text-slate-500">
              {selectedCategoryRecipes.length}{" "}
              {selectedCategoryRecipes.length === 1
                ? "recipe"
                : "recipes"}{" "}
              found
            </p>
          </div>

          <button
            type="button"
            onClick={() => setSelectedCategory(null)}
            className="w-fit rounded-full cursor-pointer border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-orange-300 hover:text-orange-500"
          >
            Clear ×
          </button>
        </div>

        {/* RECIPE CARDS */}
        {selectedCategoryRecipes.length > 0 ? (
          <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {selectedCategoryRecipes.map((recipe) => (
              <article
                key={recipe.id}
                onClick={() =>
                  navigate(`/recipe/${recipe.id}`, {
                    state: { recipe },
                  })
                }
                className="group cursor-pointer overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-orange-100"
              >
                {/* Recipe Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="h-60 w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                  {/* Category badge */}
                  <div className="absolute left-4 top-4 rounded-full bg-orange-500 px-3 py-1.5 text-xs font-bold text-white shadow-lg">
                    {selectedCategory}
                  </div>

                  {/* Save Button */}
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                    }}
                    aria-label={`Save ${recipe.name}`}
                    className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-xl shadow-md backdrop-blur transition hover:scale-110"
                  >
                    ♡
                  </button>
                </div>

                {/* Recipe Content */}
                <div className="p-6">
                  <div className="mb-3 flex flex-wrap items-center gap-3 text-sm text-slate-500">
                    <span>⏱️ {recipe.time}</span>
                    <span>👩‍🍳 {recipe.difficulty}</span>
                  </div>

                  <h3 className="text-xl font-black transition group-hover:text-orange-500">
                    {recipe.name}
                  </h3>

                  <p className="mt-3 line-clamp-2 leading-7 text-slate-500">
                    {recipe.description}
                  </p>

                  <div className="mt-5 flex items-center font-bold text-orange-500">
                    View Recipe

                    <span className="ml-2 transition group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-[2rem] border border-dashed border-orange-200 bg-orange-50/60 px-6 py-12 text-center">
            <div className="text-5xl">🍽️</div>

            <h3 className="mt-4 text-xl font-black">
              No recipes found
            </h3>

            <p className="mt-2 text-slate-500">
              We don't have any {selectedCategory.toLowerCase()} recipes yet.
            </p>
          </div>
        )}
      </div>
    )}
  </div>
</section>

        {/* Featured Recipes */}
        <section id="recipes" className="px-5 py-16 md:px-8 md:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <p className="font-semibold uppercase tracking-wider text-orange-500">
                Recommended
              </p>
              <h2 className="mt-2 text-3xl font-black sm:text-4xl">
                Featured recipes
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-slate-500">
                Try these simple and delicious recipes selected for you.
              </p>
            </div>

            <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {recipes?.map((recipe) => (
               <article
                  key={recipe.id}
                  onClick={() =>
                    navigate(`/recipe/${recipe?.id}`, {
                      state: { recipe },
                    })
                  }
                  className="group cursor-pointer overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-orange-100"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={recipe.image}
                      alt={recipe.name}
                      className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
                    />

                    <button
                      type="button"
                      aria-label={`Save ${recipe.name}`}
                      className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-xl shadow-md backdrop-blur transition hover:scale-110"
                    >
                      ♡
                    </button>

                    <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-orange-600 backdrop-blur">
                      AI Recommended
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="mb-3 flex items-center gap-4 text-sm text-slate-500">
                      <span>⏱️ {recipe.time}</span>
                      <span>👩‍🍳 {recipe.difficulty}</span>
                    </div>

                    <h3 className="text-xl font-black transition group-hover:text-orange-500">
                      {recipe.name}
                    </h3>

                    <p className="mt-3 leading-7 text-slate-500">
                      {recipe.description}
                    </p>

                    {/* <button
                      type="button"
                      className="mt-5 font-bold text-orange-500 transition hover:translate-x-1"
                    >
                      View recipe →
                    </button> */}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-slate-900 px-5 py-16 text-white md:px-8 md:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <p className="font-semibold uppercase tracking-wider text-orange-400">
                Simple and fast
              </p>
              <h2 className="mt-2 text-3xl font-black sm:text-4xl">
                How RecipeAI works
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  number: "01",
                  icon: "🥕",
                  title: "Enter ingredients",
                  text: "Tell us what ingredients you already have in your kitchen.",
                },
                {
                  number: "02",
                  icon: "🤖",
                  title: "AI creates a recipe",
                  text: "Our AI generates a personalized recipe based on your choices.",
                },
                {
                  number: "03",
                  icon: "🍽️",
                  title: "Cook and enjoy",
                  text: "Follow the easy instructions and enjoy your delicious meal.",
                },
              ].map((step) => (
                <div
                  key={step.number}
                  className="relative rounded-3xl border border-white/10 bg-white/5 p-7"
                >
                  <span className="absolute right-6 top-5 text-5xl font-black text-white/5">
                    {step.number}
                  </span>

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500 text-2xl">
                    {step.icon}
                  </div>

                  <h3 className="mt-6 text-xl font-bold">{step.title}</h3>
                  <p className="mt-3 leading-7 text-slate-400">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section id="about" className="px-5 py-16 md:px-8 md:py-20">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-orange-500 to-amber-400 px-6 py-12 text-center text-white shadow-2xl shadow-orange-200 sm:px-12">
            <span className="text-5xl">🍲</span>

            <h2 className="mt-5 text-3xl font-black sm:text-4xl">
              What will you cook today?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-orange-50">
              Start with the ingredients you have and let AI create your next
              favorite meal.
            </p>

            <button
              type="button"
              onClick={handleGenerateRecipe}
              className="mt-7 rounded-full bg-white px-7 py-3.5 font-bold text-orange-600 shadow-lg transition hover:-translate-y-1 hover:bg-orange-50"
            >
              Create My Recipe
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-orange-100 bg-white px-5 py-8 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-2 font-bold">
            <span className="text-2xl">👨‍🍳</span>
            Recipe<span className="-ml-2 text-orange-500">AI</span>
          </div>

          <p className="text-sm text-slate-500">
            © 2026 RecipeAI. Made for food lovers.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;