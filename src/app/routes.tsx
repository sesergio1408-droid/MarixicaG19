import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./pages/Home";
import { Encomendas } from "./pages/Encomendas";
import { Galeria } from "./pages/Galeria";
import { Contactos } from "./pages/Contactos";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "encomendas", Component: Encomendas },
      { path: "galeria", Component: Galeria },
      { path: "contactos", Component: Contactos },
    ],
  },
]);
