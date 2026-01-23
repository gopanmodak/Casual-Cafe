import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./MainLayout/MainLayout";
import Products from "./Components/Products/Products";
import Favourite from "./Components/Favourite/Favourite";
import About from "./Components/About/About";
import { lazy } from "react";
import OurMostPopularDetails from "./Pages/OurMostPopularDetails";
const Home = lazy(() => import("./Components/Home/Home"));
import Error from "./Pages/Error.jsx";
import ProductDetailsPages from "./Pages/ProductDetailsPages.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <Error />,
    children: [
      {
        index: true,
        element: <Home />,
        loader: () => fetch("../public/MostPopular.json"),
      },

      {
        path: "/popular/:id",
        element: <OurMostPopularDetails />,
        loader: () => fetch("../public/MostPopular.json"),
      },
      {
        path: "product",
        element: <Products />,
        loader: () => fetch("../public/Coffees.json"),
      },
      {
        path: "product/:id",
        element: <ProductDetailsPages />,
        loader: () => fetch("../public/Coffees.json"),
      },

      {
        path: "about",
        element: <About />,
      },
      {
        path: "favourite",
        element: <Favourite />,
        loader:() => {return Promise.all([
          fetch("../public/Coffees.json"),
          fetch("../public/MostPopular.json"),
          ])}
      },
    ],
  },
]);
