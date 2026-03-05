import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import FilterPage, { loader } from "./FilterPage";
const router = createBrowserRouter([
  {
    path: "/",
    element: <FilterPage />,
    loader: loader,
  },
]);
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
