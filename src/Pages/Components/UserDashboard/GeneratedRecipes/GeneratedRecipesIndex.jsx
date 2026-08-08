import React, { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  RiAddLine,
  RiDeleteBin2Line,
  RiMagicLine,
  RiRestaurant2Line,
} from "react-icons/ri";

import Api from "../../../../utilities/Api";

const quantityUnits = [
  "piece",
  "g",
  "kg",
  "ml",
  "l",
  "cup",
  "tbsp",
  "tsp",
];

const getIngredientIcon = (name = "") => {
  const normalizedName = name.toLowerCase();

  const iconRules = [
    { keywords: ["chicken", "meat", "beef"], icon: "🍗" },
    { keywords: ["tomato", "ketchup"], icon: "🍅" },
    { keywords: ["garlic"], icon: "🧄" },
    { keywords: ["onion"], icon: "🧅" },
    { keywords: ["oil"], icon: "🫗" },
    { keywords: ["pepper", "chili"], icon: "🌶️" },
    { keywords: ["lemon", "lime"], icon: "🍋" },
    { keywords: ["milk", "cream"], icon: "🥛" },
    { keywords: ["egg"], icon: "🥚" },
    { keywords: ["rice"], icon: "🍚" },
    { keywords: ["bread"], icon: "🍞" },
    { keywords: ["cheese"], icon: "🧀" },
    { keywords: ["fish"], icon: "🐟" },
  ];

  const matchedRule = iconRules.find((rule) =>
    rule.keywords.some((keyword) => normalizedName.includes(keyword))
  );

  return matchedRule?.icon || name.charAt(0).toUpperCase() || "🥕";
};
const parseRecipeInstructions = (instructions = "") => {
  const sectionNames = [
    "Description",
    "Nutrition Information",
    "Health Benefits",
    "Preparation Information",
    "Ingredients",
    "Equipment",
    "Instructions",
    "Serving Suggestions",
    "Storage",
  ];

  const sections = {};

  sectionNames.forEach((sectionName, index) => {
    const nextSectionName = sectionNames[index + 1];

    const startPattern = new RegExp(
      `(?:^|\\n)${sectionName}\\s*\\n`,
      "i"
    );

    const startMatch = instructions.match(startPattern);

    if (!startMatch) {
      sections[sectionName] = "";
      return;
    }

    const contentStart =
      startMatch.index + startMatch[0].length;

    let contentEnd = instructions.length;

    if (nextSectionName) {
      const remainingContent =
        instructions.slice(contentStart);

      const nextPattern = new RegExp(
        `(?:^|\\n)${nextSectionName}\\s*\\n`,
        "i"
      );

      const nextMatch =
        remainingContent.match(nextPattern);

      if (nextMatch) {
        contentEnd =
          contentStart + nextMatch.index;
      }
    }

    sections[sectionName] = instructions
      .slice(contentStart, contentEnd)
      .trim();
  });

  return sections;
};

const normalizeGeneratedRecipe = (
  response,
  selectedIngredients = []
) => {
  const recipe = response?.data ?? response ?? {};

  const ingredientNameMap = new Map(
    selectedIngredients.map((ingredient) => [
      String(ingredient.id),
      ingredient.name,
    ])
  );

  const recipeIngredients = Array.isArray(
    recipe.recipe_ingredients
  )
    ? recipe.recipe_ingredients.map((item, index) => ({
        id:
          item.id ??
          `${item.ingredient}-${index}`,
        ingredientId: item.ingredient,
        name:
          item.ingredient_name ||
          item.ingredient?.name ||
          ingredientNameMap.get(
            String(item.ingredient)
          ) ||
          `Ingredient #${item.ingredient}`,
        quantity: item.quantity || "",
      }))
    : [];

  const instructions =
    typeof recipe.instructions === "string"
      ? recipe.instructions
      : "";

  return {
    id: recipe.id ?? null,
    title:
      recipe.title || "AI Generated Recipe",
    description: recipe.description || "",
    instructions,
    nutritionInfo:
      recipe.nutrition_info || "",
    healthBenefits:
      recipe.health_benefits || "",
    recipeIngredients,
    sections:
      parseRecipeInstructions(instructions),
  };
};


const RecipeSection = ({
  icon,
  title,
  children,
  className = "",
}) => {
  if (!children) return null;

  return (
    <section
      className={`rounded-3xl border border-orange-100 bg-white p-5 shadow-sm sm:p-6 ${className}`}
    >
      <h3 className="flex items-center gap-3 text-xl font-black text-slate-900">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-100 text-xl">
          {icon}
        </span>

        {title}
      </h3>

      <div className="mt-5">{children}</div>
    </section>
  );
};

const TextContent = ({ content }) => {
  if (!content) return null;

  return (
    <div className="whitespace-pre-wrap text-sm leading-8 text-slate-600">
      {content}
    </div>
  );
};

const cleanGeneratedText = (content = "") => {
  return content
    .replace(/##/g, "")
    .replace(/\*\*/g, "")
    .trim();
};

const NutritionDetails = ({ content }) => {
  if (!content) return null;

  const nutritionItems = cleanGeneratedText(content)
    .replace(/Nutritional breakdown:/gi, "")
    .split("\n")
    .map((line) =>
      line.replace(/^-\s*/, "").trim()
    )
    .filter(Boolean)
    .map((line) => {
      const separatorIndex = line.indexOf(":");

      if (separatorIndex === -1) {
        return {
          label: "Nutrition",
          value: line,
        };
      }

      return {
        label: line
          .slice(0, separatorIndex)
          .trim(),
        value: line
          .slice(separatorIndex + 1)
          .trim(),
      };
    });

  if (nutritionItems.length === 0) {
    return null;
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {nutritionItems.map((item, index) => (
        <div
          key={`${item.label}-${index}`}
          className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4"
        >
          <p className="text-xs font-bold uppercase tracking-wide text-emerald-600">
            {item.label}
          </p>

          <p className="mt-2 text-lg font-black text-slate-900">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
};

const HealthBenefitsDetails = ({ content }) => {
  if (!content) return null;

  const benefitItems = cleanGeneratedText(content)
    .replace(/^Explain:\s*/i, "")
    .split("\n")
    .map((line) =>
      line.replace(/^-\s*/, "").trim()
    )
    .filter(Boolean)
    .map((line) => {
      const separatorIndex = line.indexOf(":");

      if (separatorIndex === -1) {
        return {
          title: "",
          description: line,
        };
      }

      return {
        title: line
          .slice(0, separatorIndex)
          .trim(),
        description: line
          .slice(separatorIndex + 1)
          .trim(),
      };
    });

  if (benefitItems.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      {benefitItems.map((item, index) => (
        <div
          key={`${item.title}-${index}`}
          className="rounded-2xl border border-orange-100 bg-orange-50/60 p-4"
        >
          {item.title && (
            <h4 className="text-sm font-black text-orange-600">
              {item.title}
            </h4>
          )}

          <p
            className={`text-sm leading-7 text-slate-600 ${
              item.title ? "mt-2" : ""
            }`}
          >
            {item.description}
          </p>
        </div>
      ))}
    </div>
  );
};

const PreparationDetails = ({ content }) => {
  if (!content) return null;

  const lines = content
    .split("\n")
    .map((line) => line.replace(/^-\s*/, "").trim())
    .filter(Boolean);

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {lines.map((line, index) => {
        const [label, ...valueParts] = line.split(":");
        const value = valueParts.join(":").trim();

        return (
          <div
            key={`${line}-${index}`}
            className="rounded-2xl border border-orange-100 bg-[#fffaf4] p-4"
          >
            <p className="text-xs font-bold uppercase tracking-wide text-orange-500">
              {value ? label : "Information"}
            </p>

            <p className="mt-1 text-sm font-bold text-slate-700">
              {value || line}
            </p>
          </div>
        );
      })}
    </div>
  );
};

const InstructionSteps = ({ content }) => {
  if (!content) return null;

  const steps = content
    .split(/\n(?=\d+\.\s)/)
    .map((step) => step.trim())
    .filter(Boolean);

  return (
    <div className="space-y-4">
      {steps.map((step, index) => {
        const cleanedStep = step
          .replace(/^\d+\.\s*/, "")
          .replace(/\*\*/g, "");

        const headingMatch = cleanedStep.match(
          /^([^:]+):\s*(.*)$/s
        );

        const heading = headingMatch?.[1];
        const description = headingMatch?.[2] || cleanedStep;

        return (
          <div
            key={index}
            className="flex gap-4 rounded-2xl border border-orange-100 bg-[#fffaf4] p-4 sm:p-5"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-sm font-black text-white shadow-md shadow-orange-200">
              {index + 1}
            </div>

            <div>
              {heading && (
                <h4 className="font-black text-slate-800">
                  {heading}
                </h4>
              )}

              <p className="mt-1 text-sm leading-7 text-slate-600">
                {description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
const GeneratedRecipesIndex = () => {
  const [ingredients, setIngredients] = useState([]);
  const [selectedIngredients, setSelectedIngredients] = useState([]);

  const [ingredientId, setIngredientId] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [unit, setUnit] = useState("piece");

  const [preferences, setPreferences] = useState({
    mealType: "",
    cuisine: "",
    dietaryPreference: "",
    cookingTime: "",
    additionalInstructions: "",
  });

  const [loadingIngredients, setLoadingIngredients] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedRecipe, setGeneratedRecipe] = useState(null);

  useEffect(() => {
    const fetchIngredients = async () => {
      try {
        setLoadingIngredients(true);

        const response = await Api.get("/api/recipes/ingredients/");

        const ingredientData = Array.isArray(response)
          ? response
          : response?.results ||
            response?.data?.results ||
            response?.data ||
            [];

        setIngredients(
          Array.isArray(ingredientData)
            ? ingredientData.filter(Boolean)
            : []
        );
      } catch (error) {
        console.error("Error fetching ingredients:", error);

        toast.error(
          error.response?.data?.detail ||
            "Unable to load ingredients."
        );
      } finally {
        setLoadingIngredients(false);
      }
    };

    fetchIngredients();
  }, []);

  const availableIngredients = useMemo(() => {
    const selectedIds = new Set(
      selectedIngredients.map((item) => String(item.id))
    );

    return ingredients.filter(
      (ingredient) => !selectedIds.has(String(ingredient.id))
    );
  }, [ingredients, selectedIngredients]);

  const selectedIngredient = useMemo(
    () =>
      ingredients.find(
        (ingredient) => String(ingredient.id) === String(ingredientId)
      ),
    [ingredients, ingredientId]
  );

  const handlePreferenceChange = (event) => {
    const { name, value } = event.target;

    setPreferences((previousPreferences) => ({
      ...previousPreferences,
      [name]: value,
    }));
  };

  const addIngredient = () => {
    if (!selectedIngredient) {
      toast.error("Please select an ingredient.");
      return;
    }

    const parsedQuantity = Number(quantity);

    if (!quantity || Number.isNaN(parsedQuantity) || parsedQuantity <= 0) {
      toast.error("Please enter a valid quantity.");
      return;
    }

    setSelectedIngredients((previousIngredients) => [
      ...previousIngredients,
      {
        id: selectedIngredient.id,
        name: selectedIngredient.name,
        quantity: parsedQuantity,
        unit,
      },
    ]);

    setIngredientId("");
    setQuantity("1");
    setUnit("piece");
  };

  const updateSelectedIngredient = (id, field, value) => {
    setSelectedIngredients((previousIngredients) =>
      previousIngredients.map((ingredient) =>
        ingredient.id === id
          ? {
              ...ingredient,
              [field]:
                field === "quantity"
                  ? value
                  : value,
            }
          : ingredient
      )
    );
  };

  const removeIngredient = (id) => {
    setSelectedIngredients((previousIngredients) =>
      previousIngredients.filter(
        (ingredient) => ingredient.id !== id
      )
    );
  };

const generateRecipe = async () => {
  if (selectedIngredients.length === 0) {
    toast.error("Please add at least one ingredient.");
    return;
  }

  const hasInvalidQuantity = selectedIngredients.some(
    (ingredient) =>
      !ingredient.quantity || Number(ingredient.quantity) <= 0
  );

  if (hasInvalidQuantity) {
    toast.error("Every ingredient must have a valid quantity.");
    return;
  }

  const payload = {
    description:
      preferences.additionalInstructions.trim() ||
      "Generate a delicious recipe using the selected ingredients.",

    recipe_ingredients: selectedIngredients.map((ingredient) => ({
      ingredient: ingredient.id,
      quantity: `${ingredient.quantity} ${ingredient.unit}`.trim(),
    })),
  };

  try {
    setIsGenerating(true);
    setGeneratedRecipe(null);

    console.log("Generate recipe payload:", payload);

    const response = await Api.post(
      "/api/recipes/AI/",
      payload
    );
        const normalizedRecipe = normalizeGeneratedRecipe(
        response,
        selectedIngredients
        );

        if (!normalizedRecipe.id) {
        throw new Error("The API returned an invalid recipe.");
        }

        setGeneratedRecipe(normalizedRecipe);

        toast.success("Your recipe has been generated!");
  } catch (error) {
    console.error("Error generating recipe:", error);

    const errorData = error.response?.data;

    const ingredientError =
      errorData?.recipe_ingredients?.[0]?.ingredient?.[0] ||
      errorData?.recipe_ingredients?.[0]?.quantity?.[0];

    toast.error(
      errorData?.description?.[0] ||
        ingredientError ||
        errorData?.detail ||
        errorData?.message ||
        "Unable to generate the recipe. Please try again."
    );
  } finally {
    setIsGenerating(false);
  }
};
console.log("generatedRecipe:", generatedRecipe);
  return (
    <div className="min-h-screen bg-[#fffaf4] text-slate-900">
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden px-5 py-8 md:px-8 md:py-10">
          <div className="absolute -left-20 top-0 h-48 w-48 rounded-full bg-orange-200/40 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-52 w-52 rounded-full bg-yellow-200/40 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 via-orange-500 to-amber-400 px-6 py-8 text-white shadow-xl shadow-orange-200 md:px-9 md:py-10">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/20 px-3 py-1.5 text-xs font-semibold backdrop-blur">
                    <RiMagicLine size={16} />
                    AI-powered recipe creator
                  </div>

                  <h1 className="max-w-3xl text-3xl font-black tracking-tight sm:text-4xl">
                    Turn your ingredients into something delicious
                  </h1>

                  <p className="mt-3 max-w-2xl text-sm leading-7 text-orange-50 sm:text-base">
                    Select your available ingredients, enter their
                    quantities, and let RecipeAI create a personalized
                    meal for you.
                  </p>
                </div>

                <div className="flex w-fit items-center gap-4 rounded-2xl border border-white/30 bg-white/15 px-5 py-4 backdrop-blur">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 text-2xl">
                    👨‍🍳
                  </div>

                  <div>
                    <p className="text-2xl font-black leading-none">
                      {selectedIngredients.length}
                    </p>

                    <p className="mt-1 text-xs font-medium text-orange-50">
                      Ingredients selected
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-5 pb-20 md:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 xl:grid-cols-[0.95fr_1.05fr]">
            {/* Recipe configuration */}
            <div className="space-y-6">
              {/* Add ingredient */}
              <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm sm:p-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-100 text-2xl">
                    🥕
                  </div>

                  <div>
                    <h2 className="text-xl font-black">
                      Choose ingredients
                    </h2>

                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      Add each ingredient and specify how much you have.
                    </p>
                  </div>
                </div>

                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="ingredient"
                      className="mb-2 block text-sm font-bold text-slate-700"
                    >
                      Ingredient
                    </label>

                    <select
                      id="ingredient"
                      value={ingredientId}
                      onChange={(event) =>
                        setIngredientId(event.target.value)
                      }
                      disabled={loadingIngredients}
                      className="w-full rounded-2xl border border-orange-100 bg-orange-50/40 px-4 py-3.5 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <option value="">
                        {loadingIngredients
                          ? "Loading ingredients..."
                          : "Select an ingredient"}
                      </option>

                      {availableIngredients.map((ingredient) => (
                        <option
                          key={ingredient.id}
                          value={ingredient.id}
                        >
                          {ingredient.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="quantity"
                      className="mb-2 block text-sm font-bold text-slate-700"
                    >
                      Quantity
                    </label>

                    <input
                      id="quantity"
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={quantity}
                      onChange={(event) =>
                        setQuantity(event.target.value)
                      }
                      placeholder="Example: 2"
                      className="w-full rounded-2xl border border-orange-100 bg-orange-50/40 px-4 py-3.5 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="unit"
                      className="mb-2 block text-sm font-bold text-slate-700"
                    >
                      Unit
                    </label>

                    <select
                      id="unit"
                      value={unit}
                      onChange={(event) =>
                        setUnit(event.target.value)
                      }
                      className="w-full rounded-2xl border border-orange-100 bg-orange-50/40 px-4 py-3.5 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                    >
                      {quantityUnits.map((unitOption) => (
                        <option key={unitOption} value={unitOption}>
                          {unitOption}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={addIngredient}
                  className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-lg sm:w-auto"
                >
                  <RiAddLine size={20} />
                  Add ingredient
                </button>
              </div>

              {/* Selected ingredients */}
              <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-black">
                      Your ingredient basket
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      Review quantities before generating your recipe.
                    </p>
                  </div>

                  <span className="rounded-full bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-500">
                    {selectedIngredients.length} selected
                  </span>
                </div>

                {selectedIngredients.length === 0 ? (
                  <div className="mt-6 rounded-3xl border-2 border-dashed border-orange-100 bg-orange-50/40 px-5 py-10 text-center">
                    <div className="text-5xl">🧺</div>

                    <p className="mt-4 font-bold text-slate-700">
                      Your basket is empty
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      Add ingredients using the form above.
                    </p>
                  </div>
                ) : (
                  <div className="mt-6 space-y-3">
                    {selectedIngredients.map((ingredient) => (
                      <div
                        key={ingredient.id}
                        className="group flex flex-col gap-4 rounded-2xl border border-orange-100 bg-[#fffaf4] p-4 transition hover:border-orange-200 sm:flex-row sm:items-center"
                      >
                        <div className="flex min-w-0 flex-1 items-center gap-3">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm">
                            {getIngredientIcon(ingredient.name)}
                          </div>

                          <div className="min-w-0">
                            <p className="truncate font-black">
                              {ingredient.name}
                            </p>

                            <p className="mt-0.5 text-xs text-slate-500">
                              Included in your recipe
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            min="0.01"
                            step="0.01"
                            value={ingredient.quantity}
                            onChange={(event) =>
                              updateSelectedIngredient(
                                ingredient.id,
                                "quantity",
                                event.target.value
                              )
                            }
                            className="w-24 rounded-xl border border-orange-100 bg-white px-3 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                          />

                          <select
                            value={ingredient.unit}
                            onChange={(event) =>
                              updateSelectedIngredient(
                                ingredient.id,
                                "unit",
                                event.target.value
                              )
                            }
                            className="rounded-xl border border-orange-100 bg-white px-3 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                          >
                            {quantityUnits.map((unitOption) => (
                              <option
                                key={unitOption}
                                value={unitOption}
                              >
                                {unitOption}
                              </option>
                            ))}
                          </select>

                          <button
                            type="button"
                            onClick={() =>
                              removeIngredient(ingredient.id)
                            }
                            aria-label={`Remove ${ingredient.name}`}
                            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-red-100 bg-red-50 text-red-500 transition hover:bg-red-500 hover:text-white"
                          >
                            <RiDeleteBin2Line size={19} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Preferences */}
              <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm sm:p-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-2xl">
                    ⚙️
                  </div>

                  <div>
                    <h2 className="text-xl font-black">
                      Recipe preferences
                    </h2>

                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      These fields are optional but help the AI provide
                      a better recipe.
                    </p>
                  </div>
                </div>

                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  {/* <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Meal type
                    </label>

                    <select
                      name="mealType"
                      value={preferences.mealType}
                      onChange={handlePreferenceChange}
                      className="w-full rounded-2xl border border-orange-100 bg-orange-50/40 px-4 py-3.5 text-sm outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                    >
                      <option value="">Any meal</option>
                      <option value="breakfast">Breakfast</option>
                      <option value="lunch">Lunch</option>
                      <option value="dinner">Dinner</option>
                      <option value="snack">Snack</option>
                      <option value="dessert">Dessert</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Cuisine
                    </label>

                    <input
                      type="text"
                      name="cuisine"
                      value={preferences.cuisine}
                      onChange={handlePreferenceChange}
                      placeholder="Italian, Indian, Asian..."
                      className="w-full rounded-2xl border border-orange-100 bg-orange-50/40 px-4 py-3.5 text-sm outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Dietary preference
                    </label>

                    <select
                      name="dietaryPreference"
                      value={preferences.dietaryPreference}
                      onChange={handlePreferenceChange}
                      className="w-full rounded-2xl border border-orange-100 bg-orange-50/40 px-4 py-3.5 text-sm outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                    >
                      <option value="">No preference</option>
                      <option value="vegetarian">Vegetarian</option>
                      <option value="vegan">Vegan</option>
                      <option value="gluten-free">
                        Gluten-free
                      </option>
                      <option value="high-protein">
                        High protein
                      </option>
                      <option value="low-carb">Low carb</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Maximum cooking time
                    </label>

                    <div className="relative">
                      <input
                        type="number"
                        min="1"
                        name="cookingTime"
                        value={preferences.cookingTime}
                        onChange={handlePreferenceChange}
                        placeholder="30"
                        className="w-full rounded-2xl border border-orange-100 bg-orange-50/40 px-4 py-3.5 pr-20 text-sm outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                      />

                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                        minutes
                      </span>
                    </div>
                  </div> */}

                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Additional instructions
                    </label>

                    <textarea
                      name="additionalInstructions"
                      value={preferences.additionalInstructions}
                      onChange={handlePreferenceChange}
                      rows={4}
                      placeholder="Example: Make it spicy, avoid peanuts, use only one pan..."
                      className="w-full resize-none rounded-2xl border border-orange-100 bg-orange-50/40 px-4 py-3.5 text-sm outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={generateRecipe}
                  disabled={
                    isGenerating ||
                    selectedIngredients.length === 0
                  }
                  className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-400 px-6 py-4 text-sm font-black text-white shadow-lg shadow-orange-200 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {isGenerating ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      RecipeAI is cooking...
                    </>
                  ) : (
                    <>
                      <RiMagicLine size={21} />
                      Generate recipe with AI
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Generated recipe */}
            <div className="xl:sticky xl:top-6 xl:self-start">
              {!generatedRecipe && !isGenerating && (
                <div className="relative overflow-hidden rounded-3xl border border-orange-100 bg-white p-8 text-center shadow-sm sm:p-12">
                  <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-orange-100/70 blur-2xl" />
                  <div className="absolute -bottom-20 -left-16 h-52 w-52 rounded-full bg-amber-100/70 blur-2xl" />

                  <div className="relative">
                    <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-orange-100 to-amber-50 text-5xl shadow-inner">
                      🍲
                    </div>

                    <h2 className="mt-7 text-2xl font-black">
                      Your recipe will appear here
                    </h2>

                    <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-500">
                      Add the ingredients available in your kitchen,
                      customize your preferences, and click the generate
                      button.
                    </p>

                    <div className="mt-8 grid gap-3 sm:grid-cols-3">
                      {[
                        ["1", "Choose ingredients"],
                        ["2", "Set preferences"],
                        ["3", "Generate recipe"],
                      ].map(([number, label]) => (
                        <div
                          key={number}
                          className="rounded-2xl border border-orange-100 bg-[#fffaf4] p-4"
                        >
                          <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 text-xs font-black text-white">
                            {number}
                          </div>

                          <p className="mt-3 text-xs font-bold text-slate-600">
                            {label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {isGenerating && (
                <div className="rounded-3xl border border-orange-100 bg-white p-8 shadow-sm sm:p-12">
                  <div className="text-center">
                    <div className="relative mx-auto h-24 w-24">
                      <div className="absolute inset-0 animate-ping rounded-full bg-orange-200 opacity-50" />

                      <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-4xl shadow-xl shadow-orange-200">
                        👨‍🍳
                      </div>
                    </div>

                    <h2 className="mt-7 text-2xl font-black">
                      RecipeAI is creating your meal
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      Combining your ingredients and preferences into a
                      personalized recipe.
                    </p>
                  </div>

                  <div className="mt-9 space-y-4">
                    {[100, 82, 92, 68, 88].map((width, index) => (
                      <div
                        key={index}
                        className="h-4 animate-pulse rounded-full bg-orange-100"
                        style={{ width: `${width}%` }}
                      />
                    ))}
                  </div>
                </div>
              )}

            {generatedRecipe && !isGenerating && (
  <article className="space-y-6">
    {/* Recipe header */}
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 via-orange-500 to-amber-400 px-6 py-8 text-white shadow-xl shadow-orange-200 sm:px-8">
      <div className="absolute -right-14 -top-14 h-44 w-44 rounded-full bg-white/10" />
      <div className="absolute -bottom-20 -left-16 h-52 w-52 rounded-full bg-yellow-200/10" />

      <div className="relative">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/20 px-3 py-1.5 text-xs font-bold backdrop-blur">
          <RiRestaurant2Line size={16} />
          Generated by RecipeAI
        </div>

        <h2 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl">
          {generatedRecipe.title}
        </h2>

        {generatedRecipe.description && (
          <p className="mt-3 max-w-2xl text-sm leading-7 text-orange-50 sm:text-base">
            {generatedRecipe.description}
          </p>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          <span className="rounded-full border border-white/20 bg-white/15 px-4 py-2 text-xs font-bold backdrop-blur">
            🍽️ Recipe #{generatedRecipe.id}
          </span>

          <span className="rounded-full border border-white/20 bg-white/15 px-4 py-2 text-xs font-bold backdrop-blur">
            🧺 {generatedRecipe.recipeIngredients.length} ingredients
          </span>
        </div>
      </div>
    </div>

    {/* AI description */}
    <RecipeSection
      icon="✨"
      title="About this recipe"
    >
      <TextContent
        content={
          generatedRecipe.sections.Description ||
          generatedRecipe.description
        }
      />
    </RecipeSection>

    {/* Nutrition information */}
<RecipeSection
  icon="🥗"
  title="Nutrition information"
  className="border-emerald-100 bg-white"
>
  <NutritionDetails
    content={
      generatedRecipe.nutritionInfo ||
      generatedRecipe.sections[
        "Nutrition Information"
      ]
    }
  />
</RecipeSection>

{/* Health benefits */}
<RecipeSection
  icon="❤️"
  title="Health benefits"
  className="border-orange-100 bg-white"
>
  <HealthBenefitsDetails
    content={
      generatedRecipe.healthBenefits ||
      generatedRecipe.sections[
        "Health Benefits"
      ]
    }
  />
</RecipeSection>

    {/* Preparation information */}
    <RecipeSection
      icon="⏱️"
      title="Preparation information"
    >
      <PreparationDetails
        content={
          generatedRecipe.sections["Preparation Information"]
        }
      />
    </RecipeSection>

    {/* Selected backend ingredients */}
    <RecipeSection
      icon="🧺"
      title="Your selected ingredients"
    >
      {generatedRecipe.recipeIngredients.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {generatedRecipe.recipeIngredients.map(
            (ingredient) => (
              <div
                key={ingredient.id}
                className="flex items-center gap-4 rounded-2xl border border-orange-100 bg-[#fffaf4] p-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm">
                  {getIngredientIcon(ingredient.name)}
                </div>

                <div className="min-w-0">
                  <p className="truncate font-black text-slate-800">
                    {ingredient.name}
                  </p>

                  <p className="mt-1 text-sm font-semibold text-orange-500">
                    {ingredient.quantity}
                  </p>
                </div>
              </div>
            )
          )}
        </div>
      ) : (
        <p className="text-sm text-slate-500">
          No selected ingredients were returned.
        </p>
      )}
    </RecipeSection>

    {/* AI ingredient list */}
    <RecipeSection
      icon="🥕"
      title="Recipe ingredient amounts"
    >
      <TextContent
        content={generatedRecipe.sections.Ingredients}
      />
    </RecipeSection>

    {/* Equipment */}
    <RecipeSection
      icon="🍳"
      title="Equipment needed"
    >
      <TextContent
        content={generatedRecipe.sections.Equipment}
      />
    </RecipeSection>

    {/* Instructions */}
    <RecipeSection
      icon="📋"
      title="Cooking instructions"
    >
      <InstructionSteps
        content={generatedRecipe.sections.Instructions}
      />
    </RecipeSection>

    {/* Serving */}
    <RecipeSection
      icon="🍽️"
      title="Serving suggestions"
      className="border-amber-200 bg-amber-50/50"
    >
      <TextContent
        content={
          generatedRecipe.sections["Serving Suggestions"]
        }
      />
    </RecipeSection>

    {/* Storage */}
    <RecipeSection
      icon="🧊"
      title="Storage"
      className="border-slate-200 bg-slate-50"
    >
      <TextContent
        content={generatedRecipe.sections.Storage}
      />
    </RecipeSection>

    <button
      type="button"
      onClick={generateRecipe}
      disabled={isGenerating}
      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-orange-500 bg-white px-5 py-4 text-sm font-black text-orange-500 transition hover:bg-orange-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
    >
      <RiMagicLine size={20} />
      Generate another recipe
    </button>
  </article>
)}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default GeneratedRecipesIndex;