import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Api from "../../../utilities/Api";

const categories = [
  { name: "Breakfast", icon: "🍳", color: "bg-orange-100" },
  { name: "Lunch", icon: "🥗", color: "bg-green-100" },
  { name: "Dinner", icon: "🍝", color: "bg-red-100" },
  { name: "Desserts", icon: "🧁", color: "bg-pink-100" },
  { name: "Healthy", icon: "🥑", color: "bg-lime-100" },
  { name: "Quick Meals", icon: "⚡", color: "bg-yellow-100" },
];

const recipes = [
  {
    id: 1,
    name: "Creamy Tomato Pasta",
    description: "A rich and creamy pasta made with tomatoes and herbs.",
    time: "25 min",
    difficulty: "Easy",
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "Fresh Avocado Salad",
    description: "A colorful and healthy salad packed with fresh ingredients.",
    time: "15 min",
    difficulty: "Easy",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "Fluffy Berry Pancakes",
    description: "Soft pancakes topped with berries and a touch of honey.",
    time: "20 min",
    difficulty: "Medium",
    image:
      "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=900&q=80",
  },
];

const HomePage = () => {
  const [search, setSearch] = useState("");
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

            {/* Hero Image */}
            {/* <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute inset-5 rotate-6 rounded-[3rem] bg-orange-300/50" />

              <img
                src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=80"
                alt="Healthy food ingredients displayed on a table"
                className="relative h-[430px] w-full rounded-[3rem] object-cover shadow-2xl"
              />

              <div className="absolute -bottom-5 -left-4 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-xl backdrop-blur">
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

              <div className="absolute -right-3 top-8 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-xl backdrop-blur">
                <p className="text-sm font-bold text-orange-500">
                  ⚡ Ready in seconds
                </p>
              </div>
            </div> */}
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

              {/* <button
                type="button"
                className="w-fit font-semibold text-orange-500 hover:text-orange-600"
              >
                View all categories →
              </button> */}
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {categories.map((category) => (
                <button
                  key={category.name}
                  type="button"
                  className="group rounded-3xl border border-slate-100 bg-white p-5 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:border-orange-200 hover:shadow-xl"
                >
                  <div
                    className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl text-3xl ${category.color} transition group-hover:scale-110`}
                  >
                    {category.icon}
                  </div>

                  <h3 className="mt-4 font-bold">{category.name}</h3>
                </button>
              ))}
            </div>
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
              {recipes.map((recipe) => (
                <article
                  key={recipe.id}
                  className="group overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-orange-100"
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