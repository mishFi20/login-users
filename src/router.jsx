import { createBrowserRouter } from "react-router";

import App from "./App";
import Login from "./pages/Login";
import Posts from "./pages/Posts";
import Perfil from "./pages/Perfil";

import Comments from "./components/Comments";


const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {index: true, Component: Login},
      {path: 'posts', Component: Posts},
      {path: 'perfil', Component: Perfil},
      {path: 'comentarios/:postId', Component: Comments}
    ]
  },
]);

export default router