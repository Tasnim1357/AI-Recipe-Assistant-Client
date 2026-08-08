import React, { useEffect, useState } from "react";
import Api from "../../../../utilities/Api";

const UserProfile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await Api.get("/api/users/me/");

        setUser(response);
      } catch (error) {
        console.error("Error fetching profile:", error);

        setError(
          error.response?.data?.detail ||
            "Unable to load your profile."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#fffaf4] px-5">
        <div className="w-full max-w-md animate-pulse rounded-3xl border border-orange-100 bg-white p-7 shadow-sm">
          <div className="mx-auto h-20 w-20 rounded-full bg-orange-100" />
          <div className="mx-auto mt-5 h-6 w-40 rounded bg-slate-200" />
          <div className="mx-auto mt-3 h-4 w-56 rounded bg-slate-100" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#fffaf4] px-5">
        <div className="w-full max-w-md rounded-3xl border border-red-200 bg-white p-7 text-center shadow-sm">
          <div className="text-4xl">⚠️</div>

          <h2 className="mt-4 text-xl font-black text-slate-900">
            Unable to load profile
          </h2>

          <p className="mt-2 text-sm text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  const username =
    user?.user_name ||
    "RecipeAI User";

  const email = user?.email || "No email available";

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-[#fffaf4] px-5 py-10">
      <section className="w-full max-w-md overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-xl shadow-orange-100">
        <div className="h-24 bg-gradient-to-r from-orange-500 to-amber-400" />

        <div className="-mt-12 px-7 pb-8 text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-orange-100 text-4xl font-black text-orange-500 shadow-md">
            {username.charAt(0).toUpperCase()}
          </div>

          <h1 className="mt-4 text-2xl font-black text-slate-900">
            {username}
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            RecipeAI profile
          </p>

          <div className="mt-7 space-y-3 text-left">
            <ProfileItem
              icon="👤"
              label="Username"
              value={username}
            />

            <ProfileItem
              icon="✉️"
              label="Email address"
              value={email}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const ProfileItem = ({ icon, label, value }) => {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-orange-100 bg-orange-50/50 px-4 py-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-xl">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
          {label}
        </p>

        <p className="mt-1 truncate text-sm font-bold text-slate-800">
          {value}
        </p>
      </div>
    </div>
  );
};

export default UserProfile;