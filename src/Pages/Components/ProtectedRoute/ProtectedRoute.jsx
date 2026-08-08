
// import { useEffect, useState } from "react";
// import { Navigate, useLocation } from "react-router-dom";
// import Api from "../../../utilities/Api";

// const ProtectedRoute = ({ children }) => {
//   const location = useLocation();
//   const [authStatus, setAuthStatus] = useState("checking");

//   useEffect(() => {
//     let componentActive = true;

//     const checkAuthentication = async () => {
//       try {
//         const response = await Api.get("/api/users/me/");

//         if (!componentActive) return;

//         // Api.get() already returns response.data
//         const user = response.user || response;

//         localStorage.setItem(
//           "user",
//           JSON.stringify({
//             id: user.id,
//             user_name: user.user_name,
//           }),
//         );

//         setAuthStatus("authenticated");
//       } catch (error) {
//         if (!componentActive) return;

//         console.error("Authentication check failed:", error);
//         localStorage.removeItem("user");
//         setAuthStatus("unauthenticated");
//       }
//     };

//     checkAuthentication();

//     return () => {
//       componentActive = false;
//     };
//   }, []);

//   if (authStatus === "checking") {
//     return (
//       <div className="flex min-h-screen items-center justify-center">
//         <p className="text-gray-500">
//           Checking authentication...
//         </p>
//       </div>
//     );
//   }

//   if (authStatus === "unauthenticated") {
//     return (
//       <Navigate
//         to="/login"
//         replace
//         state={{ from: location }}
//       />
//     );
//   }

//   return children;
// };

// export default ProtectedRoute;


import { useEffect, useState } from "react";
import {
  Navigate,
  Outlet,
  useLocation,
} from "react-router-dom";
import Api from "../../../utilities/Api";



const ProtectedRoute = () => {
  const location = useLocation();
  const [authStatus, setAuthStatus] = useState("checking");

  useEffect(() => {
    let componentActive = true;

    const checkAuthentication = async () => {
      try {
        const user = await Api.get("/api/users/me/");

        if (!componentActive) return;

        // Extra protection against an invalid response
        if (!user?.id) {
          throw new Error("Valid user was not returned");
        }

        localStorage.setItem(
          "user",
          JSON.stringify({
            id: user.id,
            email: user.email,
            user_name: user.user_name,
          }),
        );

        setAuthStatus("authenticated");
      } catch (error) {
        if (!componentActive) return;

        console.error("Authentication failed:", error);

        localStorage.removeItem("user");
        setAuthStatus("unauthenticated");
      }
    };

    checkAuthentication();

    return () => {
      componentActive = false;
    };
  }, []);

  if (authStatus === "checking") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-gray-500">
          Checking authentication...
        </p>
      </div>
    );
  }

  if (authStatus === "unauthenticated") {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return <Outlet />;
};

export default ProtectedRoute;