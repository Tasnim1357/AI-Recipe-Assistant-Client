// import React, { useEffect, useState } from 'react';
// import Api from '../../../../utilities/Api';



import React, { useEffect, useState } from "react";
import { BookOpen, Salad, Sparkles, TrendingUp } from "lucide-react";
import Api from "../../../../utilities/Api";

const DashboardHome = () => {
  const [totalIngredients, setTotalIngredients] = useState(0);
  const [totalRecipes, setTotalRecipes] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await Api.get("/api/recipes/stats/");

        setTotalIngredients(response.total_ingredients);
        setTotalRecipes(response.total_recipes);
      } catch (error) {
        console.error("Error fetching dashboard stats:", error);

        setError(
          error.response?.data?.detail ||
            "Unable to load dashboard data. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const stats = [
    {
      title: "Total Recipes",
      value: totalRecipes,
      description: "Recipes available in your collection",
      icon: BookOpen,
      gradient: "from-orange-500 to-amber-500",
      lightBg: "bg-orange-50",
      iconColor: "text-orange-600",
    },
    {
      title: "Total Ingredients",
      value: totalIngredients,
      description: "Ingredients used across your recipes",
      icon: Salad,
      gradient: "from-emerald-500 to-green-500",
      lightBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
       <section className="relative overflow-hidden px-5 py-8 md:px-8 md:py-10">
        <div className="absolute -left-20 top-0 h-48 w-48 rounded-full bg-orange-200/30 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-52 w-52 rounded-full bg-yellow-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="rounded-3xl bg-gradient-to-r from-orange-500 to-amber-400 px-6 py-7 text-white shadow-xl shadow-orange-200 md:px-9">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1.5 text-xs font-semibold backdrop-blur">
                  <span>🥕</span>
                    <span>Welcome to your dashboard!</span>
                </div>

                <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
                 Dashboard Overview
                </h2>

                <p className="mt-2 max-w-xl text-sm leading-6 text-orange-50 sm:text-base">
                    Get a quick overview of your recipe collection and ingredient usage.
                </p>
              </div>

        
            </div>
          </div>
        </div>
      </section>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Stats */}
        <div className="grid gap-5 sm:grid-cols-2">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Decorative glow */}
                <div
                  className={`absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br ${stat.gradient} opacity-10 blur-2xl transition duration-300 group-hover:opacity-20`}
                />

                <div className="relative">
                  <div className="mb-6 flex items-start justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${stat.lightBg}`}
                    >
                      <Icon className={stat.iconColor} size={24} />
                    </div>

                    <div className="flex items-center gap-1 rounded-full bg-slate-50 px-3 py-1 text-xs font-medium text-slate-500">
                      <TrendingUp size={14} />
                      Overview
                    </div>
                  </div>

                  {loading ? (
                    <div>
                      <div className="mb-3 h-9 w-24 animate-pulse rounded-lg bg-slate-200" />
                      <div className="h-4 w-48 animate-pulse rounded bg-slate-100" />
                    </div>
                  ) : (
                    <>
                      <p className="text-sm font-medium text-slate-500">
                        {stat.title}
                      </p>

                      <h2 className="mt-1 text-4xl font-bold tracking-tight text-slate-900">
                        {stat.value.toLocaleString()}
                      </h2>

                      <p className="mt-3 text-sm leading-6 text-slate-500">
                        {stat.description}
                      </p>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom overview */}
        <div className="mt-6 overflow-hidden rounded-3xl bg-gradient-to-r from-gray-900 to-gray-800 p-6 text-white  sm:p-8">
          <div className="relative z-10">
            <p className="text-sm font-medium text-orange-300">
              Recipe Collection
            </p>

            <h3 className="mt-2 text-2xl font-bold">
              Keep building your recipe library
            </h3>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
              You currently have{" "}
              <span className="font-semibold text-white">
                {totalRecipes} recipes
              </span>{" "}
              using{" "}
              <span className="font-semibold text-white">
                {totalIngredients} ingredients
              </span>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;