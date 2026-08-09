import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const RecipeCardDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const recipe = location.state?.recipe;

  const getIngredientsFromInstructions = (instructions) => {
  if (!instructions) return [];

  const ingredientsMatch = instructions.match(
    /Ingredients\s*\n([\s\S]*?)(?=\nEquipment|\nInstructions)/i
  );

  if (!ingredientsMatch) return [];

  return ingredientsMatch[1]
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("-"))
    .map((line) => {
      const cleanedLine = line.replace(/^-\s*/, "");

      // Example:
      // "Chicken (200 g), cut into bite-sized cubes"
      const match = cleanedLine.match(/^(.+?)\s*\(([^)]+)\)(.*)$/);

      if (match) {
        const name = match[1].trim();
        const quantity = match[2].trim();
        const extra = match[3]
          .replace(/^,\s*/, "")
          .trim();

        return {
          name,
          quantity,
          extra,
        };
      }

      return {
        name: cleanedLine,
        quantity: "",
        extra: "",
      };
    });
};

const ingredients = getIngredientsFromInstructions(recipe.instructions);

  if (!recipe) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fffaf4] px-5">
        <div className="max-w-md rounded-[2rem] border border-orange-100 bg-white p-10 text-center shadow-xl shadow-orange-100/50">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-orange-100 text-4xl">
            🍽️
          </div>

          <h1 className="mt-6 text-2xl font-black text-slate-900">
            Recipe not found
          </h1>

          <p className="mt-3 text-slate-500">
            We couldn't find this recipe. Please return to the homepage and
            choose another one.
          </p>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="mt-6 rounded-full bg-orange-500 px-6 py-3 font-bold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-1 hover:bg-orange-600"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const nutrition = [
    {
      label: "Calories",
      value:
        recipe.nutrition_info?.match(/Total calories:\s*(.+)/i)?.[1] || "—",
      icon: "🔥",
    },
    {
      label: "Protein",
      value: recipe.nutrition_info?.match(/Protein:\s*(.+)/i)?.[1] || "—",
      icon: "💪",
    },
    {
      label: "Carbs",
      value:
        recipe.nutrition_info?.match(/Carbohydrates:\s*(.+)/i)?.[1] || "—",
      icon: "🌾",
    },
    {
      label: "Fat",
      value: recipe.nutrition_info?.match(/Fat:\s*(.+)/i)?.[1] || "—",
      icon: "🥑",
    },
  ];

  return (
    <div className="min-h-screen bg-[#fffaf4] text-slate-900">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 border-b border-orange-100 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex items-center gap-2"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-500 text-2xl shadow-lg shadow-orange-200">
              👨‍🍳
            </div>

            <div className="text-left">
              <h1 className="text-xl font-black leading-none">
                Recipe<span className="text-orange-500">AI</span>
              </h1>

              <p className="mt-1 text-xs text-slate-500">
                Your smart kitchen assistant
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 cursor-pointer rounded-full border border-orange-200 bg-white px-5 py-2.5 text-sm font-bold text-orange-600 transition hover:bg-orange-50"
          >
            ← Back
          </button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="px-5 pt-8 md:px-8 md:pt-10">
          <div className="mx-auto max-w-7xl">
            <div className="relative min-h-[500px] overflow-hidden rounded-[2.5rem] shadow-2xl shadow-orange-100">
              <img
                src={recipe.image}
                alt={recipe.title || recipe.name}
                className="absolute inset-0 h-full w-full object-cover"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/5" />

              {/* Decorative badge */}
              <div className="absolute left-6 top-6 md:left-8 md:top-8">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-4 py-2 text-sm font-bold text-white backdrop-blur-md">
                  ✨ AI Recommended Recipe
                </span>
              </div>

              {/* Hero Content */}
              <div className="absolute bottom-0 left-0 right-0 p-7 md:p-10 lg:p-12">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-orange-500 px-4 py-2 text-sm font-bold text-white">
                    ⏱️ {recipe.time}
                  </span>

                  <span className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md">
                    👩‍🍳 {recipe.difficulty}
                  </span>

                  <span className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md">
                    🍽️ Homemade
                  </span>
                </div>

                <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
                  {recipe.title || recipe.name}
                </h1>

                <p className="mt-4 max-w-2xl text-base leading-7 text-white/80 md:text-lg">
                  {recipe.description}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="px-5 py-12 md:px-8 md:py-16">
          <div className="mx-auto max-w-7xl">
            {/* Nutrition Cards */}
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {nutrition.map((item) => (
                <div
                  key={item.label}
                  className="rounded-3xl border border-orange-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-100"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-100 text-2xl">
                      {item.icon}
                    </div>

                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        {item.label}
                      </p>

                      <p className="mt-1 text-lg font-black text-slate-900">
                        {item.value}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Content Grid */}
            <div className="mt-10 grid gap-8 lg:grid-cols-[0.85fr_1.5fr]">
              {/* Left Side */}
              <div className="space-y-8">
                {/* Ingredients */}
                                
                <div className="rounded-[2rem] border border-orange-100 bg-white p-7 shadow-sm">
                <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-3xl">
                    🥕
                    </div>

                    <div>
                    <p className="text-sm font-bold uppercase tracking-wider text-orange-500">
                        What you'll need
                    </p>

                    <h2 className="text-2xl font-black">
                        Ingredients
                    </h2>
                    </div>
                </div>

                <div className="mt-6 space-y-3">
                    {ingredients.length > 0 ? (
                    ingredients.map((item, index) => (
                        <div
                        key={index}
                        className="rounded-2xl bg-orange-50/70 px-4 py-4 transition hover:bg-orange-100"
                        >
                        <div className="flex items-start justify-between gap-4">

                            {/* Ingredient */}
                            <div className="flex min-w-0 items-start gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sm font-black text-orange-500 shadow-sm">
                                {index + 1}
                            </div>

                            <div>
                                <p className="font-bold text-slate-800">
                                {item.name}
                                </p>

                                {item.extra && (
                                <p className="mt-1 text-sm leading-5 text-slate-500">
                                    {item.extra}
                                </p>
                                )}
                            </div>
                            </div>

                            {/* Quantity */}
                            {item.quantity && (
                            <span className="shrink-0 rounded-full bg-white px-3 py-1.5 text-sm font-bold text-orange-600 shadow-sm">
                                {item.quantity}
                            </span>
                            )}
                        </div>
                        </div>
                    ))
                    ) : (
                    <div className="rounded-2xl bg-orange-50 p-5 text-center text-sm text-slate-500">
                        No ingredients found.
                    </div>
                    )}
                </div>
                </div>

                {/* Nutrition */}
                <div className="rounded-[2rem] bg-slate-900 p-7 text-white shadow-xl">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-3xl">
                      📊
                    </div>

                    <div>
                      <p className="text-sm font-bold uppercase tracking-wider text-orange-400">
                        Per serving
                      </p>

                      <h2 className="text-2xl font-black">
                        Nutrition Information
                      </h2>
                    </div>
                  </div>

                  <div className="mt-6 whitespace-pre-line text-sm leading-8 text-slate-300">
                    {recipe.nutrition_info}
                  </div>
                </div>

                {/* Save card */}
                <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-orange-500 to-amber-400 p-7 text-white shadow-xl shadow-orange-200">
                  <span className="text-4xl">❤️</span>

                  <h3 className="mt-4 text-2xl font-black">
                    Love this recipe?
                  </h3>

                  <p className="mt-2 leading-7 text-orange-50">
                    Save it to your recipe collection and cook it again anytime.
                  </p>

                  <button
                    type="button"
                    className="mt-5 w-full rounded-full bg-white px-5 py-3 font-bold text-orange-600 shadow-lg transition hover:-translate-y-1 hover:bg-orange-50"
                  >
                    ♡ Save Recipe
                  </button>
                </div>
              </div>

              {/* Right Side */}
              <div className="space-y-8">
                {/* Instructions */}
                <div className="rounded-[2rem] border border-orange-100 bg-white p-7 shadow-sm md:p-9">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-3xl">
                      👨‍🍳
                    </div>

                    <div>
                      <p className="text-sm font-bold uppercase tracking-wider text-orange-500">
                        Let's cook
                      </p>

                      <h2 className="text-2xl font-black md:text-3xl">
                        Recipe Instructions
                      </h2>
                    </div>
                  </div>

                  <div className="mt-7 whitespace-pre-line rounded-3xl bg-[#fffaf4] p-6 text-[15px] leading-8 text-slate-600 md:p-8">
                    {recipe.instructions}
                  </div>
                </div>

                {/* Health Benefits */}
                <div className="relative overflow-hidden rounded-[2rem] border border-green-100 bg-green-50 p-7 md:p-9">
                  <div className="absolute -right-14 -top-14 h-40 w-40 rounded-full bg-green-200/40 blur-2xl" />

                  <div className="relative">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm">
                        🌿
                      </div>

                      <div>
                        <p className="text-sm font-bold uppercase tracking-wider text-green-600">
                          Good for you
                        </p>

                        <h2 className="text-2xl font-black text-slate-900">
                          Health Benefits
                        </h2>
                      </div>
                    </div>

                    <div className="mt-6 whitespace-pre-line leading-8 text-slate-600">
                      {recipe.health_benefits}
                    </div>
                  </div>
                </div>

                {/* Bottom CTA */}
                <div className="rounded-[2rem] border border-orange-100 bg-white p-7 text-center shadow-sm md:p-9">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-3xl">
                    🤖
                  </div>

                  <h2 className="mt-5 text-2xl font-black">
                    Want something different?
                  </h2>

                  <p className="mx-auto mt-3 max-w-xl leading-7 text-slate-500">
                    Tell RecipeAI what ingredients you have and generate a new
                    personalized recipe.
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      navigate("/user-dashboard/generate-recipe")
                    }
                    className="mt-6 rounded-full bg-orange-500 px-7 py-3.5 font-bold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-1 hover:bg-orange-600"
                  >
                    ✨ Generate Another Recipe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-orange-100 bg-white px-5 py-8 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row">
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

export default RecipeCardDetails;