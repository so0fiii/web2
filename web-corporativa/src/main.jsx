// Importamos StrictMode para que React avise de posibles problemas durante desarrollo.
import { StrictMode } from "react";
// Importamos createRoot, la API moderna para montar una aplicacion React.
import { createRoot } from "react-dom/client";
// Importamos el componente principal que contiene toda la web corporativa.
import App from "./App.jsx";
// Importamos los estilos globales para que se apliquen en toda la aplicacion.
import "./styles.css";

// Buscamos el div con id root que dejamos preparado en index.html.
const rootElement = document.getElementById("root");
// Creamos una raiz React conectada a ese elemento del DOM.
const root = createRoot(rootElement);

// Renderizamos la aplicacion dentro de StrictMode para trabajar con mejores avisos.
root.render(
  // StrictMode no pinta nada visible; solo ayuda mientras desarrollamos.
  <StrictMode>
    {/* App contiene las rutas, secciones, textos, formularios y animaciones. */}
    <App />
  </StrictMode>,
);
