import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Api from "../../../../utilities/Api";
import { toast } from "sonner";
import { RiDeleteBin2Line } from "react-icons/ri";
import ConfirmDeleteModal from "../../CustomComponents/ConfirmationModal/ConfirmDeleteModal";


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
    { keywords: ["fish"], icon: "🐟" }
  ];

  const matchedRule = iconRules.find((rule) =>
    rule.keywords.some((keyword) => normalizedName.includes(keyword))
  );

  return matchedRule?.icon || name.charAt(0).toUpperCase() || "🥕";
};
const IngredientsIndex = () => {
  const [ingredients, setIngredients] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [ingredientToDelete, setIngredientToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fetchIngredients = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await Api.get("/api/recipes/ingredients/");


        setIngredients(
          Array.isArray(response)
            ? response
            : response?.results || []
        );
      } catch (error) {
        console.error("Error fetching ingredients:", error);

        setError(
          error.response?.data?.detail ||
            "Unable to load ingredients. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchIngredients();
  }, []);

  const filteredIngredients = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    if (!searchValue) {
      return ingredients;
    }

    return ingredients.filter((ingredient) =>
      ingredient.name.toLowerCase().includes(searchValue)
    );
  }, [ingredients, search]);

  const formatDate = (dateValue) => {
    if (!dateValue) {
      return "Unknown date";
    }

    return new Intl.DateTimeFormat("en", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(dateValue));
  };


// const onSubmit = async (event) => {
//   event.preventDefault();

//   const formData = new FormData(event.currentTarget);
//   const name = formData.get("name")?.trim();

//   if (!name) {
//     toast.error("Please enter an ingredient name.");
//     return;
//   }

//   try {
//     const response = await Api.post("/api/recipes/ingredients/", {
//       name,
//     });

//     console.log("Ingredient created:", response);

//     if (response?.id) {
//       setIngredients((previousIngredients) => [
//         ...previousIngredients,
//         response,
//       ]);

//       toast.success("Ingredient created successfully!");

//       document.getElementById("my_modal_5")?.close();
//     }
//     const nameError = response?.name?.[0];

//     if (
//       nameError?.toLowerCase() ===
//       "ingredient with this name already exists."
//     ) {
//       toast.error(`Ingredient "${name}" already exists.`);
//     }
//   } catch (error) {
//     console.error("Error creating ingredient:", error);

//     toast.error(
//       error.response?.data?.detail ||
//         "Unable to create ingredient. Please try again."
//     );
//   }
// };


const onSubmit = async (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);
  const name = formData.get("name")?.trim();

  if (!name) {
    toast.error("Please enter an ingredient name.");
    return;
  }

  try {
    const response = await Api.post(
      "/api/recipes/ingredients/",
      { name }
    );



    if (!response?.id) {
      throw new Error("The API returned an invalid ingredient.");
    }

    setIngredients((previousIngredients) => [
      ...previousIngredients,
      response,
    ]);

    toast.success("Ingredient created successfully!");

    document.getElementById("my_modal_5")?.close();
    form.reset();
  } catch (error) {
    console.error("Error creating ingredient:", error);

    const errorData = error.response?.data;
    const nameError = errorData?.name?.[0];

    if (nameError?.toLowerCase().includes("already exists")) {
      toast.error(`Ingredient "${name}" already exists.`);
      document.getElementById("my_modal_5")?.close();
      return;

    }

    toast.error(
      errorData?.detail ||
        nameError ||
        error.message ||
        "Unable to create ingredient. Please try again."
    );
  }
};
  const deleteIngredient = async () => {
    if (!ingredientToDelete) return;

    try {
      setIsDeleting(true);

      await Api.delete(
        `/api/recipes/ingredients/${ingredientToDelete.id}/`
      );

      setIngredients((previousIngredients) =>
        previousIngredients.filter(
          (ingredient) =>
            ingredient.id !== ingredientToDelete.id
        )
      );

      toast.success("Ingredient deleted successfully!");

      setIngredientToDelete(null);
    } catch (error) {
      console.error("Error deleting ingredient:", error);

      toast.error(
        error.response?.data?.detail ||
          "Unable to delete ingredient. Please try again."
      );
    } finally {
      setIsDeleting(false);
    }
  };




  return (
  <div>
    {/* Open the modal using document.getElementById('ID').showModal() method */}

<dialog id="my_modal_5" className="modal modal-bottom sm:modal-middle">
  <div className="modal-box ">
    <h3 className="font-bold text-lg ">Create Ingredient</h3>

    <div className="modal-action ">
      <form method="dialog" className="w-full" onSubmit={onSubmit}>
        {/* if there is a button in form, it will close the modal */}
        <div className="w-full ">
          <label htmlFor="ingredientName" className="block text-sm font-semibold text-gray-700">
            Ingredient Name
          </label>
          <input
            type="text"
            name="name"
            id="name"
            className="mt-1 block w-full p-3 rounded-md border border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm"
            placeholder="Enter ingredient name"
          />
        </div>
     
     <div className="mt-4 flex items-center justify-end gap-2">
      <button type="submit"  className="cursor-pointer rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600 sm:w-auto">Create Ingredient</button>
        <button 
        type="button"
         onClick={() => document.getElementById("my_modal_5")?.close()}
        className="btn border-2 border-red-600 text-red-600 rounded-xl cursor-pointer">Close</button>
      </div>
      </form>
    </div>
  </div>
</dialog>
      <div className="min-h-screen bg-[#fffaf4] text-slate-900">
      <main>
          {/* Compact Hero */}
      <section className="relative overflow-hidden px-5 py-8 md:px-8 md:py-10">
        <div className="absolute -left-20 top-0 h-48 w-48 rounded-full bg-orange-200/30 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-52 w-52 rounded-full bg-yellow-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="rounded-3xl bg-gradient-to-r from-orange-500 to-amber-400 px-6 py-7 text-white shadow-xl shadow-orange-200 md:px-9">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1.5 text-xs font-semibold backdrop-blur">
                  <span>🥕</span>
                  Recipe ingredients
                </div>

                <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
                  Explore ingredients
                </h2>

                <p className="mt-2 max-w-xl text-sm leading-6 text-orange-50 sm:text-base">
                  Browse available ingredients and discover ideas for your next
                  recipe.
                </p>
              </div>

              <div className="flex w-fit items-center gap-3 rounded-2xl border border-white/30 bg-white/15 px-5 py-3 backdrop-blur">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 text-xl">
                  🧺
                </div>

                <div>
                  <p className="text-2xl font-black leading-none">
                    {ingredients.length}
                  </p>
                  <p className="mt-1 text-xs font-medium text-orange-50">
                    Total ingredients
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

        {/* Ingredients */}
        <section className="px-5 pb-20 md:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>

                <h3 className="mt-2 text-lg font-black sm:text-xl">
                  All ingredients
                </h3>

                <p className="mt-3 text-slate-500">
                  Search and view ingredients available in RecipeAI.
                </p>
              </div>

          <div className="mt-5 flex w-full flex-col gap-3 sm:mt-0 sm:flex-row sm:items-center justify-end">
                {/* Search */}
              <div className="flex w-full items-center gap-3 rounded-2xl border border-orange-100 bg-white px-4 shadow-sm sm:max-w-sm">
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
                  placeholder="Search ingredients..."
                  className="w-full bg-transparent py-4 text-sm outline-none placeholder:text-slate-400"
                />
              </div>

              <button
                type="button"
                onClick={()=>document.getElementById('my_modal_5').showModal()}
                className="w-full cursor-pointer rounded-2xl bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600 sm:w-auto"
              >
                Create new ingredient
              </button>
          </div>
            </div>

            {/* Loading */}
            {loading && (
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3, 4, 5, 6].map((item) => (
                  <div
                    key={item}
                    className="animate-pulse rounded-3xl border border-orange-100 bg-white p-6"
                  >
                    <div className="h-16 w-16 rounded-2xl bg-orange-100" />
                    <div className="mt-5 h-5 w-32 rounded bg-slate-200" />
                    <div className="mt-3 h-4 w-44 rounded bg-slate-100" />
                  </div>
                ))}
              </div>
            )}

            {/* Error */}
            {!loading && error && (
              <div className="mt-10 rounded-3xl border border-red-200 bg-red-50 p-8 text-center">
                <div className="text-4xl">⚠️</div>

                <h4 className="mt-4 text-xl font-bold text-red-700">
                  Something went wrong
                </h4>

                <p className="mt-2 text-red-600">{error}</p>

                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="mt-5 rounded-full bg-red-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-600"
                >
                  Try Again
                </button>
              </div>
            )}

            {/* Ingredient cards */}
            {!loading && !error && filteredIngredients.length > 0 && (
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredIngredients?.map((ingredient) => (
                  <article
                    key={ingredient.id}
                    className="group relative overflow-hidden rounded-3xl border border-orange-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-orange-200 hover:shadow-2xl hover:shadow-orange-100"
                  >
                    <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-orange-100/70 transition duration-300 group-hover:scale-125" />

                    <div className="relative">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-3xl transition duration-300 group-hover:rotate-6 group-hover:scale-110">
                          {getIngredientIcon(ingredient.name)}
                        </div>

                        <span className="rounded-full bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-500">
                          #{ingredient.id}
                        </span>
                      </div>

                      <h4 className="mt-6 text-xl font-black transition group-hover:text-orange-500">
                        {ingredient.name}
                      </h4>

                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        Use {ingredient.name.toLowerCase()} to create delicious
                        and personalized recipes.
                      </p>

                      <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-400">
                        <div>
                          <span>📅</span>
                        <span>Added {formatDate(ingredient.created_at)}</span>
                        </div>
                        <div 
                          onClick={() => setIngredientToDelete(ingredient)} className="flex items-center gap-1">
                          <RiDeleteBin2Line size={23} className="text-red-500 cursor-pointer"/>
                            
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Empty result */}
            {!loading && !error && filteredIngredients.length === 0 && (
              <div className="mt-10 rounded-3xl border border-orange-100 bg-white px-6 py-16 text-center shadow-sm">
                <div className="text-6xl">🔍</div>

                <h4 className="mt-5 text-2xl font-black">
                  No ingredients found
                </h4>

                <p className="mt-3 text-slate-500">
                  Try searching with a different ingredient name.
                </p>

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="mt-6 rounded-full bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
                  >
                    Clear Search
                  </button>
                )}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>

      <ConfirmDeleteModal
        isOpen={Boolean(ingredientToDelete)}
        title="Delete ingredient?"
        message={
          ingredientToDelete
            ? `Are you sure you want to delete "${ingredientToDelete.name}"? This action cannot be undone.`
            : ""
        }
        isLoading={isDeleting}
        onCancel={() => {
          if (!isDeleting) {
            setIngredientToDelete(null);
          }
        }}
        onConfirm={deleteIngredient}
      />
  </div>
  );
};

export default IngredientsIndex;