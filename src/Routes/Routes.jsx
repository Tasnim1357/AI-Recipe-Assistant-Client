import {
  createBrowserRouter,

} from "react-router-dom";
import MainLayout from "../Pages/Layout/MainLayout";
import New from "../assets/New";
import HomePage from "../Pages/Components/HomePages/HomePage";
import SignInPage from "../Pages/Components/HomePages/SignInPage";
import SignUpPage from "../Pages/Components/HomePages/SignUpPage/SignUpPage";
import UserDashboardLayout from "../Pages/Layout/UserDashboardLayout";
import ProtectedRoute from "../Pages/Components/ProtectedRoute/ProtectedRoute";
import IngredientsIndex from "../Pages/Components/UserDashboard/Ingredients/IngredientsIndex";
import GeneratedRecipesIndex from "../Pages/Components/UserDashboard/GeneratedRecipes/GeneratedRecipesIndex";
import UserRecipesIndex from "../Pages/Components/UserDashboard/UserRecipes/UserRecipesIndex";
import UserRecipeShow from "../Pages/Components/UserDashboard/UserRecipes/UserRecipeShow";
import UserProfile from "../Pages/Components/UserDashboard/UserProfile/UserProfile";
import DashboardHome from "../Pages/Components/UserDashboard/DashboardHome/DashboardHome";
import RecipeCardDetails from "../Pages/Components/HomePages/RecipeDetails/RecipeCardDetails";


 export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children: [
      {
        path: "/",
        element: <HomePage></HomePage>
      },
      {
        path: "/recipe/:id",
        element: <RecipeCardDetails></RecipeCardDetails>
      },
      {
        path: "/login",
        element: <SignInPage></SignInPage>
      },
      {
        path: "/signup",
        element: <SignUpPage></SignUpPage>
      },
    ],
    },

    
  // {
  //   path: "/user-dashboard",
  //   element: <ProtectedRoute><UserDashboardLayout></UserDashboardLayout></ProtectedRoute>,

  // },
    {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/user-dashboard",
        element: <UserDashboardLayout />,
        children: [
          {
            index: true,
            element: <DashboardHome />
          },

    

          {
            path: "ingredients",
            element : <IngredientsIndex />
          },
          {
            path: "generate-recipe",
            element : <GeneratedRecipesIndex />
          },
          {
            path: "my-recipes",
            element : <UserRecipesIndex />
          },
          {
            path: "my-recipes/:id",
            element : <UserRecipeShow />
          },
          {
            path: "profile",
            element : <UserProfile />
          },

 
        ],
      },
    ],
  },
 
]);