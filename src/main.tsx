import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LoginPage from "./components/Auth/Login.tsx";
import RegisterPage from "./components/Auth/Register.tsx";
import { AppProvider } from "./context/app.context.tsx";
import Recommendations from "./components/Trending/Recommendation.tsx";
import Trending from "./components/Trending";
import MovieDetail from "./components/Trending/MovieDetail.tsx";
let router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Trending />,
      },
      {
        path: "recommendation",
        element: <Recommendations />,
      },
      {
        path: "movie/:movieId",
        element: <MovieDetail />,
      },
    ],
  },
  {
    path: "login",
    element: <LoginPage />,
  },
  {
    path: "register",
    element: <RegisterPage />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>
  </React.StrictMode>
);
