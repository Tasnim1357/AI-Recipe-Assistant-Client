import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Api from "../../../../utilities/Api";
import { RiDeleteBin2Line } from "react-icons/ri";
import { toast } from "sonner";
import ConfirmDeleteModal from "../../CustomComponents/ConfirmationModal/ConfirmDeleteModal"

const UserRecipesIndex = () => {
  const navigate = useNavigate();

  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [recipeToDelete, setRecipeToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await Api.get("/api/recipes/AI");

        console.log("Fetched recipes:", response);

        setRecipes(
          Array.isArray(response)
            ? response
            : response?.results || []
        );
      } catch (error) {
        console.error("Error fetching recipes:", error);

        setError(
          error.response?.data?.detail ||
            "Unable to load recipes. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, []);

  const filteredRecipes = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    if (!searchValue) {
      return recipes;
    }

    return recipes.filter((recipe) => {
      const title = recipe.title || recipe.name || "";
      const description = recipe.description || "";

      return (
        title.toLowerCase().includes(searchValue) ||
        description.toLowerCase().includes(searchValue)
      );
    });
  }, [recipes, search]);

  const formatDate = (dateValue) => {
    if (!dateValue) {
      return "Unknown date";
    }

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return "Unknown date";
    }

    return new Intl.DateTimeFormat("en", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(date);
  };

  const getRecipeTitle = (recipe) => {
    return recipe.title || recipe.name || "Untitled Recipe";
  };

  const getRecipeImage = (recipe) => {
    return (
      recipe.image ||
      recipe.image_url ||
      recipe.thumbnail ||
      recipe.photo ||
      ""
    );
  };

  const getIngredientCount = (recipe) => {
    if (Array.isArray(recipe.ingredients)) {
      return recipe.ingredients.length;
    }

    return recipe.ingredient_count || 0;
  };

  const getCookingTime = (recipe) => {
    return (
      recipe.cooking_time ||
      recipe.cook_time ||
      recipe.preparation_time ||
      recipe.total_time ||
      null
    );
  };

  const openRecipe = (recipeId) => {
    navigate(`/user-dashboard/my-recipes/${recipeId}`);
  };


  const deleteRecipe = async () => {
    if (!recipeToDelete) return;

    try {
      setIsDeleting(true);

      await Api.delete(
        `/api/recipes/AI/${recipeToDelete.id}/`
      );

      setRecipes((previousRecipes) =>
        previousRecipes.filter(
          (recipe) =>
            recipe.id !== recipeToDelete.id
        )
      );

      toast.success("Recipe deleted successfully!");

      setRecipeToDelete(null);
    } catch (error) {
      console.error("Error deleting recipe:", error);

      toast.error(
        error.response?.data?.detail ||
          "Unable to delete recipe. Please try again."
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fffaf4] text-slate-900">
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden px-5 py-8 md:px-8 md:py-10">
          <div className="absolute -left-20 top-0 h-48 w-48 rounded-full bg-orange-200/30 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-52 w-52 rounded-full bg-yellow-200/30 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            <div className="rounded-3xl bg-gradient-to-r from-orange-500 to-amber-400 px-6 py-7 text-white shadow-xl shadow-orange-200 md:px-9">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1.5 text-xs font-semibold backdrop-blur">
                    <span>🍲</span>
                    Recipe collection
                  </div>

                  <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
                    Explore Recipes
                  </h1>

                  <p className="mt-2 max-w-xl text-sm leading-6 text-orange-50 sm:text-base">
                    Browse delicious recipes and discover your next meal.
                  </p>
                </div>

                <div className="flex w-fit items-center gap-3 rounded-2xl border border-white/30 bg-white/15 px-5 py-3 backdrop-blur">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 text-xl">
                    📖
                  </div>

                  <div>
                    <p className="text-2xl font-black leading-none">
                      {recipes.length}
                    </p>

                    <p className="mt-1 text-xs font-medium text-orange-50">
                      Total recipes
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Recipe content */}
        <section className="px-5 pb-20 md:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-lg font-black sm:text-xl">
                  All Recipes
                </h2>

                <p className="mt-3 text-slate-500">
                  Search and view recipes available in RecipeAI.
                </p>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
                {/* Search */}
                <div className="flex w-full items-center gap-3 rounded-2xl border border-orange-100 bg-white px-4 shadow-sm sm:w-80">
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
                    placeholder="Search recipes..."
                    className="w-full bg-transparent py-4 text-sm outline-none placeholder:text-slate-400"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => navigate("/user-dashboard/generate-recipe")}
                  className="w-full cursor-pointer rounded-2xl bg-orange-500 px-6 py-4 text-sm font-bold text-white transition hover:bg-orange-600 sm:w-auto"
                >
                  Generate Recipe
                </button>
              </div>
            </div>

            {/* Loading */}
            {loading && (
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3, 4, 5, 6]?.map((item) => (
                  <div
                    key={item}
                    className="animate-pulse overflow-hidden rounded-3xl border border-orange-100 bg-white"
                  >
                    <div className="h-52 bg-orange-100" />

                    <div className="p-6">
                      <div className="h-5 w-40 rounded bg-slate-200" />
                      <div className="mt-3 h-4 w-full rounded bg-slate-100" />
                      <div className="mt-2 h-4 w-4/5 rounded bg-slate-100" />

                      <div className="mt-6 flex gap-3">
                        <div className="h-8 w-24 rounded-full bg-orange-100" />
                        <div className="h-8 w-24 rounded-full bg-orange-100" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Error */}
            {!loading && error && (
              <div className="mt-10 rounded-3xl border border-red-200 bg-red-50 p-8 text-center">
                <div className="text-4xl">⚠️</div>

                <h3 className="mt-4 text-xl font-bold text-red-700">
                  Something went wrong
                </h3>

                <p className="mt-2 text-red-600">{error}</p>

                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="mt-5 cursor-pointer rounded-full bg-red-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-600"
                >
                  Try Again
                </button>
              </div>
            )}

            {/* Recipe cards */}
            {!loading && !error && filteredRecipes.length > 0 && (
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredRecipes.map((recipe) => {
                  const title = getRecipeTitle(recipe);
                  const image = getRecipeImage(recipe);
                  const ingredientCount = getIngredientCount(recipe);
                  const cookingTime = getCookingTime(recipe);

                  return (
                    <article
                      key={recipe.id}
                      
                      className="group cursor-pointer overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:border-orange-200 hover:shadow-2xl hover:shadow-orange-100"
                    >
                      {/* Image */}
                      <div className="relative h-52 overflow-hidden bg-gradient-to-br from-orange-100 to-amber-50">
                        {image ? (
                          <img
                            src={image}
                            alt={title}
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                            onError={(event) => {
                              event.currentTarget.style.display = "none";
                            }}
                          />
                        ) : (
                          
                        <div className="relative h-full w-full overflow-hidden bg-[#fff7ed]">
                          <svg
                            viewBox="0 0 600 400"
                            className="h-full w-full transition duration-500 group-hover:scale-105"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <defs>
                              <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
                                <stop offset="0%" stopColor="#fff7ed" />
                                <stop offset="100%" stopColor="#fed7aa" />
                              </linearGradient>

                              <radialGradient id="plate" cx="50%" cy="40%" r="60%">
                                <stop offset="0%" stopColor="#ffffff" />
                                <stop offset="100%" stopColor="#f1f5f9" />
                              </radialGradient>
                            </defs>

                            {/* Background */}
                            <rect width="600" height="400" fill="url(#bg)" />

                            {/* Decorative leaves */}
                            <ellipse
                              cx="105"
                              cy="80"
                              rx="18"
                              ry="42"
                              fill="#86a873"
                              transform="rotate(-35 105 80)"
                            />
                            <ellipse
                              cx="140"
                              cy="62"
                              rx="14"
                              ry="35"
                              fill="#a3b98b"
                              transform="rotate(30 140 62)"
                            />

                            <ellipse
                              cx="500"
                              cy="315"
                              rx="18"
                              ry="42"
                              fill="#86a873"
                              transform="rotate(35 500 315)"
                            />
                            <ellipse
                              cx="535"
                              cy="330"
                              rx="14"
                              ry="35"
                              fill="#a3b98b"
                              transform="rotate(-30 535 330)"
                            />

                            {/* Plate shadow */}
                            <ellipse
                              cx="300"
                              cy="220"
                              rx="155"
                              ry="120"
                              fill="#000"
                              opacity="0.08"
                            />

                            {/* Plate */}
                            <ellipse
                              cx="300"
                              cy="205"
                              rx="150"
                              ry="115"
                              fill="url(#plate)"
                            />

                            {/* Food */}
                            <circle cx="270" cy="190" r="45" fill="#f59e0b" />
                            <circle cx="325" cy="180" r="38" fill="#ef4444" />
                            <circle cx="330" cy="235" r="42" fill="#84cc16" />
                            <circle cx="250" cy="235" r="32" fill="#fb923c" />

                            {/* Garnish */}
                            <ellipse
                              cx="300"
                              cy="150"
                              rx="12"
                              ry="30"
                              fill="#22c55e"
                              transform="rotate(35 300 150)"
                            />
                            <ellipse
                              cx="320"
                              cy="150"
                              rx="10"
                              ry="26"
                              fill="#16a34a"
                              transform="rotate(-30 320 150)"
                            />

                            {/* Small ingredients */}
                            <circle cx="185" cy="320" r="10" fill="#ef4444" />
                            <circle cx="210" cy="335" r="7" fill="#f59e0b" />
                            <circle cx="415" cy="80" r="9" fill="#ef4444" />

                            {/* Fork */}
                            <rect x="95" y="160" width="7" height="150" rx="3" fill="#94a3b8" />
                            <rect x="82" y="145" width="5" height="45" rx="2" fill="#94a3b8" />
                            <rect x="94" y="145" width="5" height="45" rx="2" fill="#94a3b8" />
                            <rect x="106" y="145" width="5" height="45" rx="2" fill="#94a3b8" />
                          </svg>

                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/20 to-transparent p-4">
                            <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-slate-700 shadow-sm backdrop-blur">
                              Recipe
                            </span>
                          </div>
                        </div>
                        )}

                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-orange-500 shadow-sm backdrop-blur">
                          Recipe #{recipe.id}
                        </span>

                        {recipe.category && (
                          <span className="absolute bottom-4 left-4 rounded-full bg-orange-500 px-3 py-1.5 text-xs font-bold text-white">
                            {typeof recipe.category === "object"
                              ? recipe.category.name
                              : recipe.category}
                          </span>
                        )}
                      </div>

                      {/* Card body */}
                      <div className="p-6">
                        <h3 className="line-clamp-1 text-xl font-black transition group-hover:text-orange-500">
                          {title}
                        </h3>

                        <p className="mt-3 line-clamp-2 min-h-12 text-sm leading-6 text-slate-500">
                          {recipe.description ||
                            "Discover the ingredients and instructions needed to prepare this delicious recipe."}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2">
                          <div className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-2 text-xs font-bold text-orange-600">
                            <span>🥕</span>
                            <span>
                              {
                                recipe.recipe_ingredients?.length ||
                                recipe.recipe_ingredients ||
                                0
                              }
                {' '}
                              Ingredients
                            </span>
                          </div>

                          {cookingTime && (
                            <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-2 text-xs font-bold text-amber-700">
                              <span>⏱️</span>
                              <span>
                                {typeof cookingTime === "number"
                                  ? `${cookingTime} min`
                                  : cookingTime}
                              </span>
                            </div>
                          )}

                          {recipe.difficulty && (
                            <div className="inline-flex items-center gap-2 rounded-full bg-yellow-50 px-3 py-2 text-xs font-bold capitalize text-yellow-700">
                              <span>⭐</span>
                              <span>{recipe.difficulty}</span>
                            </div>
                          )}
                        </div>

                        <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                          {/* <div className="flex items-center gap-2 text-xs text-slate-400">
                            <span>📅</span>
                            <span>
                              Added {formatDate(recipe.created_at)}
                            </span>
                          </div> */}

                          <div
                          onClick={() => openRecipe(recipe.id)}
                           className="flex items-center gap-1 text-sm font-bold text-orange-500 transition group-hover:gap-2">
                            View recipe

                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-4 w-4"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="m9 18 6-6-6-6"
                              />
                            </svg>
                          </div>
                          <div
                           onClick={() => setRecipeToDelete(recipe)}
                            className="flex items-center gap-1"
                          >
                         
                           <RiDeleteBin2Line size={23} className="text-red-500 cursor-pointer"/>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Empty result */}
            {!loading && !error && filteredRecipes.length === 0 && (
              <div className="mt-10 rounded-3xl border border-orange-100 bg-white px-6 py-16 text-center shadow-sm">
                <div className="text-6xl">
                  {search ? "🔍" : "🍽️"}
                </div>

                <h3 className="mt-5 text-2xl font-black">
                  {search ? "No recipes found" : "No recipes available"}
                </h3>

                <p className="mt-3 text-slate-500">
                  {search
                    ? `No recipes matched "${search}". Try another search term.`
                    : "Create your first recipe to begin your collection."}
                </p>

                {search ? (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="mt-6 cursor-pointer rounded-full bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
                  >
                    Clear Search
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      navigate("/dashboard/recipes/create")
                    }
                    className="mt-6 cursor-pointer rounded-full bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
                  >
                    Create First Recipe
                  </button>
                )}
              </div>
            )}
          </div>
        </section>
      </main>

        <ConfirmDeleteModal
        isOpen={Boolean(recipeToDelete)}
        title="Delete recipe?"
        message={
          recipeToDelete
            ? `Are you sure you want to delete "${recipeToDelete.title}"? This action cannot be undone.`
            : ""
        }
        isLoading={isDeleting}
        onCancel={() => {
          if (!isDeleting) {
            setRecipeToDelete(null);
          }
        }}
        onConfirm={deleteRecipe}
      />
    </div>
  );
};

export default UserRecipesIndex;