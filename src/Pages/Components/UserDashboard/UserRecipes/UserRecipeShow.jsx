import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Api from "../../../../utilities/Api";

const UserRecipeShow = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await Api.get(`/api/recipes/AI/${id}/`);

        console.log("Fetched recipe:", response);

        let normalizedRecipe = response;

        if (response?.results) {
          normalizedRecipe = Array.isArray(response.results)
            ? response.results[0]
            : response.results;
        } else if (
          !response?.id &&
          response &&
          typeof response === "object"
        ) {
          normalizedRecipe = Object.values(response).find(
            (item) =>
              item &&
              typeof item === "object" &&
              item.id
          );
        }

        if (!normalizedRecipe?.id) {
          throw new Error("Recipe data was not found.");
        }

        setRecipe(normalizedRecipe);
      } catch (error) {
        console.error("Error fetching recipe:", error);

        setError(
          error.response?.data?.detail ||
            error.message ||
            "Unable to load this recipe. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  const parsedInstructions = useMemo(() => {
    if (!recipe?.instructions) {
      return {
        description: "",
        preparation: [],
        ingredients: [],
        equipment: [],
        steps: [],
        servingSuggestions: "",
        storage: "",
      };
    }

    const text = recipe.instructions;

    const getSection = (
      startHeading,
      possibleEndHeadings = []
    ) => {
      const startIndex = text.indexOf(startHeading);

      if (startIndex === -1) {
        return "";
      }

      const contentStart =
        startIndex + startHeading.length;

      const validEndIndexes = possibleEndHeadings
        .map((heading) =>
          text.indexOf(heading, contentStart)
        )
        .filter((index) => index !== -1);

      const endIndex =
        validEndIndexes.length > 0
          ? Math.min(...validEndIndexes)
          : text.length;

      return text.slice(contentStart, endIndex).trim();
    };

    const description = getSection("Description", [
      "Nutrition Information",
      "Health Benefits",
      "Preparation Information",
    ]);

    const preparationText = getSection(
      "Preparation Information",
      ["Ingredients"]
    );

    const ingredientsText = getSection("Ingredients", [
      "Equipment",
    ]);

    const equipmentText = getSection("Equipment", [
      "Instructions",
    ]);

    const instructionsText = getSection("Instructions", [
      "Serving Suggestions",
    ]);

    const servingSuggestions = getSection(
      "Serving Suggestions",
      ["Storage"]
    );

    const storage = getSection("Storage");

    const parseBullets = (section) =>
      section
        .split("\n")
        .map((line) =>
          line.replace(/^-\s*/, "").trim()
        )
        .filter(Boolean);

    const parseSteps = (section) =>
      section
        .split(/\n(?=\d+\.\s)/)
        .map((step) => step.trim())
        .filter(Boolean)
        .map((step) => {
          const match = step.match(
            /^(\d+)\.\s*(?:\*\*(.*?)\*\*:?\s*)?(.*)$/s
          );

          if (!match) {
            return {
              number: null,
              title: "",
              text: step,
            };
          }

          return {
            number: match[1],
            title: match[2] || "",
            text: match[3]?.trim() || "",
          };
        });

    return {
      description,
      preparation: parseBullets(preparationText),
      ingredients: parseBullets(ingredientsText),
      equipment: parseBullets(equipmentText),
      steps: parseSteps(instructionsText),
      servingSuggestions,
      storage,
    };
  }, [recipe]);

  const nutritionItems = useMemo(() => {
    if (!recipe?.nutrition_info) {
      return [];
    }

    return recipe.nutrition_info
      .replace(/Nutritional breakdown:/gi, "")
      .replace(/##/g, "")
      .split("\n")
      .map((line) =>
        line.replace(/^-\s*/, "").trim()
      )
      .filter(Boolean)
      .map((line) => {
        const separatorIndex = line.indexOf(":");

        if (separatorIndex === -1) {
          return {
            label: line,
            value: "",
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
  }, [recipe]);

  const healthBenefitItems = useMemo(() => {
    if (!recipe?.health_benefits) {
      return [];
    }

    return recipe.health_benefits
      .replace(/^Explain:\s*/i, "")
      .replace(/##/g, "")
      .split("\n")
      .map((line) =>
        line.replace(/^-\s*/, "").trim()
      )
      .filter(Boolean)
      .map((line) => {
        const cleanedLine = line.replace(/\*\*/g, "");
        const separatorIndex =
          cleanedLine.indexOf(":");

        if (separatorIndex === -1) {
          return {
            title: "",
            text: cleanedLine,
          };
        }

        return {
          title: cleanedLine
            .slice(0, separatorIndex)
            .trim(),
          text: cleanedLine
            .slice(separatorIndex + 1)
            .trim(),
        };
      });
  }, [recipe]);

  const getPreparationValue = (label) => {
    const item = parsedInstructions.preparation.find(
      (value) =>
        value
          .toLowerCase()
          .startsWith(label.toLowerCase())
    );

    if (!item) {
      return null;
    }

    return item
      .split(":")
      .slice(1)
      .join(":")
      .trim();
  };

  const preparationTime = getPreparationValue(
    "Preparation time"
  );

  const cookingTime = getPreparationValue(
    "Cooking time"
  );

  const totalTime = getPreparationValue("Total time");

  const servings = getPreparationValue(
    "Number of servings"
  );

  const difficulty =
    getPreparationValue("Difficulty");

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fffaf4] px-5 py-8 md:px-8">
        <div className="mx-auto max-w-6xl animate-pulse">
          <div className="h-12 w-32 rounded-2xl bg-orange-100" />

          <div className="mt-6 overflow-hidden rounded-3xl border border-orange-100 bg-white">
            <div className="h-72 bg-orange-100" />

            <div className="p-6 md:p-9">
              <div className="h-8 w-3/5 rounded bg-slate-200" />
              <div className="mt-4 h-4 w-full rounded bg-slate-100" />
              <div className="mt-2 h-4 w-4/5 rounded bg-slate-100" />

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {[1, 2, 3, 4, 5].map((item) => (
                  <div
                    key={item}
                    className="h-24 rounded-2xl bg-orange-50"
                  />
                ))}
              </div>

              <div className="mt-8 grid gap-8 lg:grid-cols-2">
                {[1, 2].map((item) => (
                  <div
                    key={item}
                    className="h-72 rounded-3xl bg-orange-50"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fffaf4] px-5">
        <div className="w-full max-w-xl rounded-3xl border border-red-200 bg-white p-8 text-center shadow-sm">
          <div className="text-5xl">⚠️</div>

          <h1 className="mt-5 text-2xl font-black text-slate-900">
            Unable to load recipe
          </h1>

          <p className="mt-3 text-red-600">
            {error}
          </p>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="cursor-pointer rounded-2xl bg-red-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-600"
            >
              Try Again
            </button>

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="cursor-pointer rounded-2xl border border-slate-200 px-6 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!recipe) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#fffaf4] text-slate-900">
      <main className="px-5 py-8 md:px-8 md:py-10">
        <div className="mx-auto max-w-6xl">
          {/* Back button */}
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mb-6 inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-orange-100 bg-white px-4 py-3 text-sm font-bold text-slate-700 shadow-sm transition hover:border-orange-200 hover:text-orange-500"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m15 18-6-6 6-6"
              />
            </svg>

            Back to recipes
          </button>

          {/* Hero */}
          <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 to-amber-400 px-6 py-9 text-white shadow-xl shadow-orange-200 md:px-10 md:py-12">
            <div className="absolute -left-16 -top-16 h-52 w-52 rounded-full bg-white/10" />
            <div className="absolute -bottom-20 -right-12 h-60 w-60 rounded-full bg-yellow-200/20" />

            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-xs font-semibold backdrop-blur">
                <span>🍲</span>
                Recipe #{recipe.id}
              </div>

              <h1 className="mt-5 max-w-4xl text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
                {recipe.title}
              </h1>

              <p className="mt-4 max-w-3xl text-sm leading-7 text-orange-50 sm:text-base">
                {recipe.description ||
                  parsedInstructions.description ||
                  "A delicious recipe ready for you to prepare."}
              </p>
            </div>
          </section>

          {/* Recipe overview */}
          <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <InfoCard
              icon="🔪"
              label="Preparation"
              value={
                preparationTime || "Not specified"
              }
            />

            <InfoCard
              icon="🔥"
              label="Cooking"
              value={cookingTime || "Not specified"}
            />

            <InfoCard
              icon="⏱️"
              label="Total time"
              value={totalTime || "Not specified"}
            />

            <InfoCard
              icon="🍽️"
              label="Servings"
              value={servings || "Not specified"}
            />

            <InfoCard
              icon="⭐"
              label="Difficulty"
              value={difficulty || "Not specified"}
            />
          </section>

          {/* Nutrition and health */}
          {(nutritionItems.length > 0 ||
            healthBenefitItems.length > 0) && (
            <section className="mt-8 grid gap-8 lg:grid-cols-2">
              {/* Nutrition */}
              {nutritionItems.length > 0 && (
                <div className="relative overflow-hidden rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm md:p-8">
                  <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-emerald-100/60" />

                  <div className="relative">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-2xl">
                        🥗
                      </div>

                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                          Nutritional breakdown
                        </p>

                        <h2 className="text-xl font-black text-slate-900">
                          Nutrition Information
                        </h2>
                      </div>
                    </div>

                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {nutritionItems.map(
                        (item, index) => (
                          <div
                            key={`${item.label}-${index}`}
                            className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4"
                          >
                            <p className="text-xs font-bold uppercase tracking-wide text-emerald-600">
                              {item.label}
                            </p>

                            <p className="mt-2 text-lg font-black text-slate-900">
                              {item.value ||
                                "Not specified"}
                            </p>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Health benefits */}
              {healthBenefitItems.length > 0 && (
                <div className="relative overflow-hidden rounded-3xl border border-orange-100 bg-white p-6 shadow-sm md:p-8">
                  <div className="absolute -bottom-16 -right-12 h-44 w-44 rounded-full bg-orange-100/60" />

                  <div className="relative">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-2xl">
                        ❤️
                      </div>

                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-orange-500">
                          Feel-good food
                        </p>

                        <h2 className="text-xl font-black text-slate-900">
                          Health Benefits
                        </h2>
                      </div>
                    </div>

                    <div className="mt-6 space-y-4">
                      {healthBenefitItems.map(
                        (item, index) => (
                          <div
                            key={`${item.title}-${index}`}
                            className="rounded-2xl border border-orange-100 bg-orange-50/60 p-4"
                          >
                            {item.title && (
                              <h3 className="text-sm font-black text-orange-600">
                                {item.title}
                              </h3>
                            )}

                            <p
                              className={`text-sm leading-7 text-slate-600 ${
                                item.title ? "mt-2" : ""
                              }`}
                            >
                              {item.text}
                            </p>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Main recipe content */}
          <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.6fr]">
            {/* Sidebar */}
            <aside className="space-y-8">
              {/* Ingredients */}
              <section className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-2xl">
                    🥕
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-orange-500">
                      What you need
                    </p>

                    <h2 className="text-xl font-black">
                      Ingredients
                    </h2>
                  </div>
                </div>

                {parsedInstructions.ingredients.length >
                0 ? (
                  <ul className="mt-6 space-y-3">
                    {parsedInstructions.ingredients.map(
                      (ingredient, index) => (
                        <li
                          key={`${ingredient}-${index}`}
                          className="flex items-start gap-3 rounded-2xl bg-orange-50/70 px-4 py-3 text-sm leading-6 text-slate-700"
                        >
                          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-orange-500" />

                          <span>{ingredient}</span>
                        </li>
                      )
                    )}
                  </ul>
                ) : (
                  <p className="mt-6 text-sm text-slate-500">
                    No ingredient details were
                    provided.
                  </p>
                )}
              </section>

              {/* Linked ingredients */}
              {/* {recipe.recipe_ingredients?.length >
                0 && (
                <section className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
                  <h2 className="text-lg font-black">
                    Linked Ingredients
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Ingredient records connected to
                    this recipe.
                  </p>

                  <div className="mt-5 space-y-3">
                    {recipe.recipe_ingredients.map(
                      (item, index) => (
                        <div
                          key={`${item.ingredient}-${index}`}
                          className="flex items-center justify-between gap-4 rounded-2xl border border-orange-100 px-4 py-3"
                        >
                          <div className="flex items-center gap-3">
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100">
                              🧺
                            </span>

                            <span className="text-sm font-bold">
                              {item.ingredient_name ||
                                `Ingredient #${item.ingredient}`}
                            </span>
                          </div>

                          <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-600">
                            {item.quantity}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </section>
              )} */}

              {/* Equipment */}
              {parsedInstructions.equipment.length >
                0 && (
                <section className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-2xl">
                      🍳
                    </div>

                    <h2 className="text-xl font-black">
                      Equipment
                    </h2>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {parsedInstructions.equipment.map(
                      (item, index) => (
                        <li
                          key={`${item}-${index}`}
                          className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                        >
                          <span className="font-bold text-orange-500">
                            ✓
                          </span>

                          <span>{item}</span>
                        </li>
                      )
                    )}
                  </ul>
                </section>
              )}
            </aside>

            {/* Main instructions */}
            <div className="space-y-8">
              <section className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm md:p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-2xl">
                    👨‍🍳
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-orange-500">
                      Step by step
                    </p>

                    <h2 className="text-2xl font-black">
                      Cooking Instructions
                    </h2>
                  </div>
                </div>

                {parsedInstructions.steps.length >
                0 ? (
                  <div className="mt-8 space-y-6">
                    {parsedInstructions.steps.map(
                      (step, index) => (
                        <div
                          key={`${step.number}-${index}`}
                          className="relative flex gap-4"
                        >
                          {index !==
                            parsedInstructions.steps
                              .length -
                              1 && (
                            <div className="absolute left-6 top-12 h-[calc(100%+24px)] w-px bg-orange-100" />
                          )}

                          <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-500 text-sm font-black text-white shadow-lg shadow-orange-200">
                            {step.number ||
                              index + 1}
                          </div>

                          <div className="flex-1 rounded-2xl border border-orange-100 bg-[#fffaf4] p-5">
                            {step.title && (
                              <h3 className="text-lg font-black text-slate-900">
                                {step.title}
                              </h3>
                            )}

                            <p
                              className={`text-sm leading-7 text-slate-600 ${
                                step.title
                                  ? "mt-2"
                                  : ""
                              }`}
                            >
                              {step.text}
                            </p>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                ) : (
                  <div className="mt-8 whitespace-pre-line rounded-2xl bg-orange-50 p-5 text-sm leading-7 text-slate-600">
                    {recipe.instructions}
                  </div>
                )}
              </section>

              {/* Serving suggestions */}
              {parsedInstructions.servingSuggestions && (
                <TextSection
                  icon="🍽️"
                  eyebrow="Ready to enjoy"
                  title="Serving Suggestions"
                  text={
                    parsedInstructions.servingSuggestions
                  }
                />
              )}

              {/* Storage */}
              {parsedInstructions.storage && (
                <TextSection
                  icon="🧊"
                  eyebrow="Keep it fresh"
                  title="Storage"
                  text={parsedInstructions.storage}
                />
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const InfoCard = ({ icon, label, value }) => {
  return (
    <div className="rounded-3xl border border-orange-100 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-orange-100 text-xl">
          {icon}
        </div>

        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
            {label}
          </p>

          <p className="mt-1 truncate text-sm font-black text-slate-800">
            {value}
          </p>
        </div>
      </div>
    </div>
  );
};

const TextSection = ({
  icon,
  eyebrow,
  title,
  text,
}) => {
  return (
    <section className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm md:p-8">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-2xl">
          {icon}
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-orange-500">
            {eyebrow}
          </p>

          <h2 className="text-xl font-black">
            {title}
          </h2>
        </div>
      </div>

      <p className="mt-6 whitespace-pre-line text-sm leading-7 text-slate-600">
        {text}
      </p>
    </section>
  );
};

export default UserRecipeShow;