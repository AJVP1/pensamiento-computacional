// importar librerias
import { HashRouter, Routes, Route } from "react-router-dom";

// importar componentes
import Header from "./components/Header";
import Router2 from "./components/Router2";
import Router3 from "./components/Router3";
import Router4 from "./components/Router4";
import Router5 from "./components/Router5";
import Router6 from "./components/Router6";
import Router7 from "./components/Router7";

// importar paginas
import Bienvenida from "./pages/Bienvenida";
import Introduccion from "./pages/Introduccion";
import Unidad2 from "./pages/Unidad2/Teoria";
import Unidad3 from "./pages/Unidad3/Teoria";
import Unidad4 from "./pages/Unidad4/Teoria";
import Unidad5 from "./pages/Unidad5/Teoria";
import { Unidad6 } from "./pages/Unidad6/Teoria";
import { Unidad7 } from "./pages/Unidad7/Teoria";

// importar auth
import { AuthProvider, AuthRoute } from "./auth/auth";
import LoginPage from "./auth/LoginPage";
import LogoutPage from "./auth/LogoutPage";

function App() {
  return (
    <HashRouter>
      <AuthProvider>
        <Header />

        <Routes>
          <Route path="/" element={<Bienvenida />} />
          <Route path="/introduccion" element={<Introduccion />} />

          <Route
            path="/introduccion-algoritmia-programacion"
            element={
              <AuthRoute>
                <Unidad2 />
              </AuthRoute>
            }
          >
            <Route path=":slug" element={<Router2 />} />
          </Route>

          <Route
            path="/tipos-datos-expresiones-funciones"
            element={
              <AuthRoute>
                <Unidad3 />
              </AuthRoute>
            }
          >
            <Route path=":slug" element={<Router3 />} />
          </Route>

          <Route
            path="/estructuras-control"
            element={
              <AuthRoute>
                <Unidad4 />
              </AuthRoute>
            }
          >
            <Route path=":slug" element={<Router4 />} />
          </Route>

          <Route
            path="/tipos-datos-estructurados"
            element={
              <AuthRoute>
                <Unidad5 />
              </AuthRoute>
            }
          >
            <Route path=":slug" element={<Router5 />} />
          </Route>

          <Route
            path="/entrada-salida-informacion"
            element={
              <AuthRoute>
                <Unidad6 />
              </AuthRoute>
            }
          >
            <Route path=":slug" element={<Router6 />} />
          </Route>

          <Route
            path="/bibliotecas"
            element={
              <AuthRoute>
                <Unidad7 />
              </AuthRoute>
            }
          >
            <Route path=":slug" element={<Router7 />} />
          </Route>

          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/logout"
            element={
              <AuthRoute>
                <LogoutPage />
              </AuthRoute>
            }
          />
          <Route path="*" element={<p>Página no encontrada</p>} />
        </Routes>
      </AuthProvider>
    </HashRouter>
  );
}

export default App;
