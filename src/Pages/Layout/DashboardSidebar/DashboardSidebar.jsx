import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Api from "../../../utilities/Api";

const sidebarLinks = [
  {
    name: "Dashboard",
    path: "/user-dashboard",
    end: true,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="h-5 w-5"
      >
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    name: "Generate Recipe",
    path: "/user-dashboard/generate-recipe",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="h-5 w-5"
      >
        <path d="M12 3v18M3 12h18" />
      </svg>
    ),
  },
  {
    name: "My Recipes",
    path: "/user-dashboard/my-recipes",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="h-5 w-5"
      >
        <path d="M4 4h16v16H4z" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </svg>
    ),
  },
//   {
//     name: "Saved Recipes",
//     path: "/user-dashboard/saved-recipes",
//     icon: (
//       <svg
//         viewBox="0 0 24 24"
//         fill="none"
//         stroke="currentColor"
//         strokeWidth="2"
//         className="h-5 w-5"
//       >
//         <path d="M6 3h12v18l-6-4-6 4V3z" />
//       </svg>
//     ),
//   },
{
  name: "Ingredients",
  path: "/user-dashboard/ingredients",
  icon: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 18 2 18 2c1 5.5-1 10-5 12.5" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6.94C9.71 12.77 12 11 13 8" />
    </svg>
  ),
},
  {
    name: "Profile",
    path: "/user-dashboard/profile",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="h-5 w-5"
      >
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </svg>
    ),
  },
  // {
  //   name: "Settings",
  //   path: "/user-dashboard/settings",
  //   icon: (
  //     <svg
  //       viewBox="0 0 24 24"
  //       fill="none"
  //       stroke="currentColor"
  //       strokeWidth="2"
  //       className="h-5 w-5"
  //     >
  //       <circle cx="12" cy="12" r="3" />
  //       <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21h-4v-.1A1.7 1.7 0 0 0 8 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 3.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H2v-4h.1A1.7 1.7 0 0 0 3.6 8a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 8 3.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V2h4v.1A1.7 1.7 0 0 0 15 3.6a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 8a1.7 1.7 0 0 0 .6 1 1.7 1.7 0 0 0 1.1.4h.1v4h-.1a1.7 1.7 0 0 0-1.7 1.6z" />
  //     </svg>
  //   ),
  // },
];

const DashboardSidebar = ({ isOpen, setIsOpen }) => {
  const closeSidebar = () => {
    setIsOpen(false);
  };
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));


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
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={closeSidebar}
          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-72 flex-col border-r border-orange-100 bg-white shadow-2xl shadow-orange-100/50 transition-transform duration-300 lg:sticky lg:z-30 lg:translate-x-0 lg:shadow-none ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b border-orange-100 px-5">
          <NavLink
            to="/"
            onClick={closeSidebar}
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-500 text-2xl shadow-lg shadow-orange-200">
              👨‍🍳
            </div>

            <div>
              <h1 className="text-xl font-black leading-none text-slate-900">
                Recipe<span className="text-orange-500">AI</span>
              </h1>

              <p className="mt-1 text-xs text-slate-500">
                User dashboard
              </p>
            </div>
          </NavLink>

          {/* Mobile close button */}
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={closeSidebar}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-orange-50 hover:text-orange-500 lg:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-6 w-6"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        {/* User information */}
        <div className="mx-4 mt-5 rounded-3xl bg-gradient-to-br from-orange-500 to-amber-400 p-4 text-white shadow-lg shadow-orange-200">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-xl font-black backdrop-blur">
              T
            </div>

            <div className="min-w-0">
              <p className="truncate font-bold">{user?.user_name}</p>
              <p className="truncate text-xs text-orange-50">
                Recipe creator
              </p>
            </div>
          </div>


        </div>

        {/* Navigation */}
        <nav className="mt-6 flex-1 overflow-y-auto px-4 pb-4">
          <p className="mb-3 px-3 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
            Menu
          </p>

          <div className="space-y-2">
            {sidebarLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.end}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-orange-500 text-white shadow-lg shadow-orange-200"
                      : "text-slate-600 hover:translate-x-1 hover:bg-orange-50 hover:text-orange-600"
                  }`
                }
              >
                <span className="shrink-0">{link.icon}</span>
                <span>{link.name}</span>
              </NavLink>
            ))}
          </div>
        </nav>

        {/* Bottom section */}
        <div className="border-t border-orange-100 p-4">
          <div className="mb-3 rounded-2xl bg-[#fffaf4] p-4">
            <p className="text-sm font-bold text-slate-900">
              Need recipe ideas?
            </p>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              Enter your ingredients and let AI prepare something delicious.
            </p>

            <NavLink
              to="/user-dashboard/generate-recipe"
              onClick={closeSidebar}
              className="mt-3 inline-flex text-xs font-bold text-orange-500 hover:text-orange-600"
            >
              Generate now →
            </NavLink>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-50"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-5 w-5"
            >
              <path d="M10 17l5-5-5-5" />
              <path d="M15 12H3" />
              <path d="M14 3h7v18h-7" />
            </svg>

            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default DashboardSidebar;