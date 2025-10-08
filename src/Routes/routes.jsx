import { createBrowserRouter } from "react-router";
import Root from "../pages/Root/Root";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import BookDetails from "../component/Book/BookDetails";
import ReadLists from "../pages/Books/ReadLists";

export const route = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        path: "/",
        loader: () => fetch("/data/booksData.json"),
        Component: Home,
      },

      {
        path: "/book-details/:id",
        loader: () => fetch("/data/booksData.json"),
        Component: BookDetails,
      },
      {
        path: "/read-list",
        loader: () => fetch("/data/booksData.json"),
        Component: ReadLists,
      },

      {
        path: "/about",
        Component: About,
      },
    ],
  },
]);
