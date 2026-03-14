import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Greeting } from "./pages/Greeting";
import { Quiz } from "./pages/Quiz";
import { Result } from "./pages/Result";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "greeting", Component: Greeting },
      { path: "quiz", Component: Quiz },
      { path: "result", Component: Result },
    ],
  },
]);
