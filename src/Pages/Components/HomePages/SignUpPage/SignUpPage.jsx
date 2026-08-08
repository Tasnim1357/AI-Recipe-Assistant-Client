import React, { useState } from "react";
import { useForm } from "react-hook-form";
import '../SignIn.css'
import { useNavigate } from "react-router-dom";
import Api from "../../../../utilities/Api";
import { toast } from "sonner";

const SignUpPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [accountCreated, setAccountCreated] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onTouched",
    defaultValues: {
      email: "",
      user_name: "",
      password: "",
    },
  });

const onSubmit = async (data) => {
  setAccountCreated(false);

  console.log("Form data:", data);

  try {
    const response = await Api.post("/api/users/register/", {
      email: data.email,
      user_name: data.user_name,
      password: data.password,
    });

    if (response?.message){
      toast.success("Account created successfully! Please check your email to verify your account.");
      navigate("/login");
      }
    // DRF validation errors
    if (
      response?.email ||
      response?.user_name ||
      response?.password ||
      response?.detail
    ) {
      console.error("Registration error:", response);
      toast.error("Unable to create account. Please check your input and try again.");
      
      return;
    }

    console.log("Account created:", response);

    setAccountCreated(true);
    reset();
  } catch (error) {
    console.error("Unable to create account:", error);
  }
};

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#fffaf4] px-4 py-10">
      {/* Animated background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-24 -top-24 h-80 w-80 animate-blob rounded-full bg-orange-200/70 blur-3xl" />

        <div className="animation-delay-2000 absolute -right-24 top-1/4 h-96 w-96 animate-blob rounded-full bg-yellow-200/60 blur-3xl" />

        <div className="animation-delay-4000 absolute -bottom-28 left-1/3 h-80 w-80 animate-blob rounded-full bg-red-100/70 blur-3xl" />

        <span className="absolute left-[7%] top-[15%] animate-float text-4xl">
          🍅
        </span>

        <span className="animation-delay-1000 absolute right-[9%] top-[13%] animate-float text-4xl">
          🥑
        </span>

        <span className="animation-delay-2000 absolute bottom-[14%] left-[10%] animate-float text-4xl">
          🥕
        </span>

        <span className="animation-delay-3000 absolute bottom-[17%] right-[8%] animate-float text-4xl">
          🍓
        </span>
      </div>

      <section className="relative z-10 grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/80 bg-white shadow-2xl shadow-orange-200/50 lg:grid-cols-2">
        {/* Left section */}
        <div className="relative hidden min-h-[750px] overflow-hidden bg-gradient-to-br from-orange-500 via-orange-500 to-amber-400 p-12 text-white lg:flex lg:flex-col lg:justify-between">
          {/* Decorative circles */}
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border-[45px] border-white/10" />

          <div className="absolute -bottom-36 -left-32 h-96 w-96 rounded-full border-[60px] border-white/10" />

          <div className="absolute right-16 top-[38%] h-24 w-24 animate-pulse rounded-full bg-white/10" />

          {/* Logo */}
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

          {/* Main content */}
          <div className="relative z-10 my-auto py-12">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur">
              <span>✨</span>
              Your cooking journey starts here
            </div>

            <h1 className="max-w-lg text-5xl font-black leading-tight">
              Create your account and
              <span className="block text-orange-100">
                cook something amazing.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-lg leading-8 text-orange-50">
              Generate personalized recipes, save your favorite dishes and
              discover new meals using ingredients you already have.
            </p>

            <div className="mt-10 space-y-4">
              {[
                {
                  icon: "🤖",
                  title: "Personalized AI recipes",
                  description: "Recipes created around your ingredients.",
                },
                {
                  icon: "❤️",
                  title: "Save your favorites",
                  description: "Build your own digital recipe collection.",
                },
                {
                  icon: "🥗",
                  title: "Discover new meals",
                  description: "Find fresh cooking inspiration every day.",
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="flex max-w-md items-center gap-4 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm transition duration-300 hover:translate-x-2 hover:bg-white/20"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/20 text-xl">
                    {feature.icon}
                  </div>

                  <div>
                    <p className="font-bold">{feature.title}</p>
                    <p className="mt-1 text-sm text-orange-100">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="relative z-10 text-sm text-orange-100">
            Join thousands of creative home cooks.
          </p>
        </div>

        {/* Form section */}
        <div className="flex min-h-[680px] items-center justify-center px-6 py-12 sm:px-12 lg:min-h-[750px]">
          <div className="w-full max-w-md animate-fade-in-up">
            {/* Mobile logo */}
            <a
              href="/"
              className="mb-9 flex items-center justify-center gap-3 lg:hidden"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500 text-2xl shadow-lg shadow-orange-200">
                👨‍🍳
              </div>

              <div>
                <p className="text-xl font-black text-slate-900">
                  Recipe<span className="text-orange-500">AI</span>
                </p>

                <p className="text-xs text-slate-500">
                  Your smart kitchen assistant
                </p>
              </div>
            </a>

            {/* Heading */}
            <div className="mb-8">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-orange-600">
                <span className="h-2 w-2 animate-pulse rounded-full bg-orange-500" />
                Join RecipeAI
              </div>

              <h2 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                Create your account
              </h2>

              <p className="mt-3 leading-7 text-slate-500">
                Enter your details and begin generating personalized recipes.
              </p>
            </div>

            {/* Success message */}
            {accountCreated && (
              <div
                role="status"
                className="mb-6 flex items-start gap-3 rounded-2xl border border-green-200 bg-green-50 p-4 text-sm text-green-700"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-100">
                  ✓
                </span>

                <div>
                  <p className="font-bold">Account created!</p>
                  <p className="mt-1 text-green-600">
                    You can now sign in to RecipeAI.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <div className="space-y-5">
                {/* Username */}
                <div>
                  <label
                    htmlFor="user_name"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Username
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
                          d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.12a7.5 7.5 0 0 1 15 0A17.9 17.9 0 0 1 12 21.75a17.9 17.9 0 0 1-7.5-1.63Z"
                        />
                      </svg>
                    </span>

                    <input
                      id="user_name"
                      type="text"
                      autoComplete="username"
                      placeholder="Choose a username"
                      aria-invalid={errors.user_name ? "true" : "false"}
                      {...register("user_name", {
                        required: "Username is required.",
                        minLength: {
                          value: 3,
                          message:
                            "Username must contain at least 3 characters.",
                        },
                        maxLength: {
                          value: 20,
                          message:
                            "Username cannot contain more than 20 characters.",
                        },
                        pattern: {
                          value: /^[a-zA-Z0-9_]+$/,
                          message:
                            "Use only letters, numbers and underscores.",
                        },
                      })}
                      className={`w-full rounded-2xl border bg-slate-50 py-3.5 pl-12 pr-4 text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:bg-white focus:ring-4 ${
                        errors.user_name
                          ? "border-red-400 focus:border-red-400 focus:ring-red-100"
                          : "border-slate-200 focus:border-orange-400 focus:ring-orange-100"
                      }`}
                    />
                  </div>

                  {errors.user_name && (
                    <p
                      role="alert"
                      className="mt-2 flex items-center gap-1.5 text-sm text-red-500"
                    >
                      <span>●</span>
                      {errors.user_name.message}
                    </p>
                  )}
                </div>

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
                      type="email"
                      autoComplete="email"
                      placeholder="chef@example.com"
                      aria-invalid={errors.email ? "true" : "false"}
                      {...register("email", {
                        required: "Email address is required.",
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Enter a valid email address.",
                        },
                      })}
                      className={`w-full rounded-2xl border bg-slate-50 py-3.5 pl-12 pr-4 text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:bg-white focus:ring-4 ${
                        errors.email
                          ? "border-red-400 focus:border-red-400 focus:ring-red-100"
                          : "border-slate-200 focus:border-orange-400 focus:ring-orange-100"
                      }`}
                    />
                  </div>

                  {errors.email && (
                    <p
                      role="alert"
                      className="mt-2 flex items-center gap-1.5 text-sm text-red-500"
                    >
                      <span>●</span>
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <label
                    htmlFor="password"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Password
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
                          d="M16.5 10.5V6.75a4.5 4.5 0 0 0-9 0v3.75m-.75 9h10.5a2.25 2.25 0 0 0 2.25-2.25v-4.5a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v4.5a2.25 2.25 0 0 0 2.25 2.25Z"
                        />
                      </svg>
                    </span>

                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="Create a strong password"
                      aria-invalid={errors.password ? "true" : "false"}
                      {...register("password", {
                        required: "Password is required.",
                        minLength: {
                          value: 8,
                          message:
                            "Password must contain at least 8 characters.",
                        },
                        validate: {
                          hasUppercase: (value) =>
                            /[A-Z]/.test(value) ||
                            "Include at least one uppercase letter.",
                          hasLowercase: (value) =>
                            /[a-z]/.test(value) ||
                            "Include at least one lowercase letter.",
                          hasNumber: (value) =>
                            /\d/.test(value) ||
                            "Include at least one number.",
                        },
                      })}
                      className={`w-full rounded-2xl border bg-slate-50 py-3.5 pl-12 pr-12 text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:bg-white focus:ring-4 ${
                        errors.password
                          ? "border-red-400 focus:border-red-400 focus:ring-red-100"
                          : "border-slate-200 focus:border-orange-400 focus:ring-orange-100"
                      }`}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword((previousValue) => !previousValue)
                      }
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

                  {errors.password ? (
                    <p
                      role="alert"
                      className="mt-2 flex items-center gap-1.5 text-sm text-red-500"
                    >
                      <span>●</span>
                      {errors.password.message}
                    </p>
                  ) : (
                    <p className="mt-2 text-xs leading-5 text-slate-400">
                      Use 8 or more characters with uppercase, lowercase and a
                      number.
                    </p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-2xl bg-orange-500 px-5 py-4 font-bold text-white shadow-lg shadow-orange-200 transition duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                  {isSubmitting ? (
                    <span className="relative flex items-center gap-3">
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      Creating account...
                    </span>
                  ) : (
                    <span className="relative flex items-center gap-2">
                      Create Account
                      <span className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                  )}
                </button>
              </div>
            </form>

            <p className="mt-8 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <a
                onClick={() => navigate("/login")}
                className="cursor-pointer font-bold text-orange-500 transition hover:text-orange-600"
              >
                Sign in
              </a>
            </p>

            <p className="mt-7 text-center text-xs leading-5 text-slate-400">
              By creating an account, you agree to RecipeAI&apos;s{" "}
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

export default SignUpPage;