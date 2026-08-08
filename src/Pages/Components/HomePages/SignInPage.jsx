import React, { useState } from "react";
import './SignIn.css'
import { useNavigate } from "react-router-dom";
import Api from "../../../utilities/Api";
import { toast } from "sonner";

const SignInPage = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loginError, setLoginError] = useState("");
  const handleChange = (event) => {
    const { name, value, checked, type } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

const handleSubmit = async (event) => {
  event.preventDefault();

  if (!formData.email || !formData.password) {
    setLoginError("Please enter your email and password.");
    return;
  }

  setIsSubmitting(true);
  setLoginError("");

  try {
    const loginResponse = await Api.post("/api/token/", {
      email: formData.email.trim(),
      password: formData.password,
    });

    console.log("Login response:", loginResponse);
    if(loginResponse?.user?.id) {
      toast.success(`Welcome back, ${loginResponse.user.user_name}!`);
    }
    if (
      loginResponse?.detail &&
      !loginResponse?.user
    ) {
      throw new Error(loginResponse.detail);
    }

    /*
     * Use the user returned by login. If login does not return
     * user information, request it from /api/users/me/.
     */
    const user =
      loginResponse?.user ||
      (await Api.get("/api/users/me/"));

    if (!user?.id || !user?.user_name) {
      throw new Error(
        user?.detail || "Could not load the logged-in user.",
      );
    }

    const userData = {
      id: user.id,
      user_name: user.user_name,
    };

    localStorage.setItem("user", JSON.stringify(userData));

    navigate("/user-dashboard", {
      replace: true,
    });
  } catch (error) {
    console.error("Login failed:", error);

    setLoginError(
      error.message ||
        "Invalid email or password. Please try again.",
    );
  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#fffaf4] px-4 py-10">
      {/* Animated background decorations */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 -top-20 h-72 w-72 animate-blob rounded-full bg-orange-200/70 blur-3xl" />

        <div className="animation-delay-2000 absolute -right-20 top-1/4 h-80 w-80 animate-blob rounded-full bg-yellow-200/60 blur-3xl" />

        <div className="animation-delay-4000 absolute bottom-[-100px] left-1/3 h-80 w-80 animate-blob rounded-full bg-red-100/70 blur-3xl" />

        <span className="absolute left-[8%] top-[18%] animate-float text-4xl">
          🍅
        </span>

        <span className="animation-delay-1000 absolute right-[10%] top-[15%] animate-float text-4xl">
          🥑
        </span>

        <span className="animation-delay-2000 absolute bottom-[15%] left-[12%] animate-float text-4xl">
          🥕
        </span>

        <span className="animation-delay-3000 absolute bottom-[18%] right-[8%] animate-float text-4xl">
          🍋
        </span>
      </div>

      <section className="relative z-10 grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/80 bg-white shadow-2xl shadow-orange-200/50 lg:grid-cols-2">
        {/* Left presentation section */}
        <div className="relative hidden min-h-[700px] overflow-hidden bg-gradient-to-br from-orange-500 via-orange-500 to-amber-400 p-12 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border-[45px] border-white/10" />

          <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full border-[60px] border-white/10" />

          <div className="absolute right-14 top-1/3 h-24 w-24 animate-pulse rounded-full bg-white/10" />

          <a href="/" className="relative z-10 flex w-fit items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-2xl shadow-lg">
              👨‍🍳
            </div>

            <div>
              <p className="text-xl font-black">
                Recipe<span className="text-orange-100">AI</span>
              </p>
              <p className="text-xs text-orange-100">
                Your smart kitchen assistant
              </p>
            </div>
          </a>

          <div className="relative z-10 my-auto py-12">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur">
              <span>✨</span>
              AI-powered cooking inspiration
            </div>

            <h1 className="max-w-lg text-5xl font-black leading-tight">
              Welcome back to your
              <span className="block text-orange-100">
                smarter kitchen.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-lg leading-8 text-orange-50">
              Sign in to generate personalized recipes, save your favorite
              meals, and turn everyday ingredients into something delicious.
            </p>

            <div className="mt-10 grid max-w-md grid-cols-3 gap-3">
              {[
                { icon: "🤖", value: "AI", label: "Generated" },
                { icon: "⚡", value: "Fast", label: "Recipes" },
                { icon: "❤️", value: "Saved", label: "Favorites" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/20 bg-white/10 p-4 text-center backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white/20"
                >
                  <div className="text-2xl">{item.icon}</div>
                  <p className="mt-2 font-bold">{item.value}</p>
                  <p className="mt-1 text-xs text-orange-100">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="relative z-10 text-sm text-orange-100">
            Discover a new recipe every day.
          </p>
        </div>

        {/* Sign-in form section */}
        <div className="flex min-h-[620px] items-center justify-center px-6 py-12 sm:px-12 lg:min-h-[700px]">
          <div className="w-full max-w-md animate-fade-in-up">
            {/* Mobile logo */}
            <a
              href="/"
              className="mb-10 flex items-center justify-center gap-3 lg:hidden"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500 text-2xl shadow-lg shadow-orange-200">
                👨‍🍳
              </div>

              <div>
                <p className="text-xl font-black">
                  Recipe<span className="text-orange-500">AI</span>
                </p>
                <p className="text-xs text-slate-500">
                  Your smart kitchen assistant
                </p>
              </div>
            </a>

            <div className="mb-8">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-orange-600">
                <span className="h-2 w-2 animate-pulse rounded-full bg-orange-500" />
                Welcome back
              </div>

              <h2 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                Sign in to RecipeAI
              </h2>

              <p className="mt-3 leading-7 text-slate-500">
                Enter your account details to continue creating delicious
                recipes.
              </p>
            </div>

            {/* Social sign-in */}
            {/* <button
              type="button"
              className="flex w-full items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 font-semibold text-slate-700 transition duration-300 hover:-translate-y-0.5 hover:border-orange-300 hover:bg-orange-50 hover:shadow-lg"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-5 w-5"
              >
                <path
                  fill="#4285F4"
                  d="M21.6 12.23c0-.71-.06-1.4-.18-2.07H12v3.92h5.38a4.6 4.6 0 0 1-2 3.02v2.54h3.24c1.9-1.75 2.98-4.33 2.98-7.41Z"
                />
                <path
                  fill="#34A853"
                  d="M12 22c2.7 0 4.98-.9 6.64-2.43l-3.24-2.54c-.9.6-2.05.96-3.4.96-2.61 0-4.82-1.76-5.61-4.13H3.04v2.62A10 10 0 0 0 12 22Z"
                />
                <path
                  fill="#FBBC05"
                  d="M6.39 13.86A6 6 0 0 1 6.08 12c0-.65.11-1.28.31-1.86V7.52H3.04A10 10 0 0 0 2 12c0 1.61.39 3.14 1.04 4.48l3.35-2.62Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 6.01c1.47 0 2.79.51 3.83 1.5l2.88-2.88C16.97 3.01 14.7 2 12 2a10 10 0 0 0-8.96 5.52l3.35 2.62C7.18 7.77 9.39 6.01 12 6.01Z"
                />
              </svg>

              Continue with Google
            </button> */}

            <div className="my-7 flex items-center gap-4">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
               Continue with email
              </span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Email address
                </label>

                <div className="group relative">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 transition group-focus-within:text-orange-500">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 7.5 10.7 13a2.2 2.2 0 0 0 2.6 0L21 7.5M5.25 19.5h13.5A2.25 2.25 0 0 0 21 17.25V6.75a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6.75v10.5a2.25 2.25 0 0 0 2.25 2.25Z"
                      />
                    </svg>
                  </span>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    placeholder="chef@example.com"
                    required
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Password
                  </label>

                  <a
                    href="/forgot-password"
                    className="text-sm font-semibold text-orange-500 transition hover:text-orange-600"
                  >
                    Forgot password?
                  </a>
                </div>

                <div className="group relative">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 transition group-focus-within:text-orange-500">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M16.5 10.5V6.75a4.5 4.5 0 0 0-9 0v3.75m-.75 9h10.5a2.25 2.25 0 0 0 2.25-2.25v-4.5a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v4.5a2.25 2.25 0 0 0 2.25 2.25Z"
                      />
                    </svg>
                  </span>

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    required
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-12 text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((previous) => !previous)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 transition hover:text-orange-500"
                  >
                    {showPassword ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3.98 8.22A10.48 10.48 0 0 0 1.5 12s3.75 6 10.5 6c1.4 0 2.65-.26 3.76-.67M6.23 6.23A9.57 9.57 0 0 1 12 6c6.75 0 10.5 6 10.5 6a14.1 14.1 0 0 1-2.05 2.7M6.23 6.23 3 3m3.23 3.23 4.18 4.18m0 0a2.25 2.25 0 0 0 3.18 3.18m-3.18-3.18 3.18 3.18m0 0L21 21"
                        />
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.04 12.32a1.01 1.01 0 0 1 0-.64C3.42 7.51 7.36 4.5 12 4.5s8.58 3.01 9.96 7.18c.07.21.07.43 0 .64C20.58 16.49 16.64 19.5 12 19.5S3.42 16.49 2.04 12.32Z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                        />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Remember me */}
              <label className="flex cursor-pointer items-center gap-3 text-sm text-slate-600">
                <input
                  name="rememberMe"
                  type="checkbox"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="h-4 w-4 rounded border-slate-300 text-orange-500 accent-orange-500 focus:ring-orange-400"
                />
                Keep me signed in
              </label>
              {loginError && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
                >
                  {loginError}
                </div>
              )}
              {/* Submit button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="group relative flex w-full items-center justify-center overflow-hidden rounded-2xl bg-orange-500 px-5 py-4 font-bold text-white shadow-lg shadow-orange-200 transition duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-70"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                {isSubmitting ? (
                  <span className="relative flex items-center gap-3 cursor-pointer">
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Signing in...
                  </span>
                ) : (
                  <span className="relative flex items-center gap-2 cursor-pointer">
                    Sign In
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                )}
              </button>
            </form>

            <p className="mt-8 text-center text-sm text-slate-500">
              Don&apos;t have an account?{" "}
              <a
                onClick={() => navigate("/signup")}
                className=" cursor-pointer font-bold text-orange-500 transition hover:text-orange-600"
              >
                Create an account
              </a>
            </p>

            <p className="mt-8 text-center text-xs leading-5 text-slate-400">
              By continuing, you agree to RecipeAI&apos;s{" "}
              <a href="/terms" className="underline hover:text-slate-600">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="/privacy" className="underline hover:text-slate-600">
                Privacy Policy
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default SignInPage;