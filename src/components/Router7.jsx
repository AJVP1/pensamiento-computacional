import { lazy, Suspense } from "react";
import { useParams } from "react-router-dom";

const ejerciciosMap = {
  "ejercicio-1": lazy(() => import("../pages/Unidad7/E1.jsx")),
  "ejercicio-2": lazy(() => import("../pages/Unidad7/E2.jsx")),
  "ejercicio-3": lazy(() => import("../pages/Unidad7/E3.jsx")),
  "ejercicio-4": lazy(() => import("../pages/Unidad7/E4.jsx")),
  "ejercicio-5": lazy(() => import("../pages/Unidad7/E5.jsx")),
  "ejercicio-6": lazy(() => import("../pages/Unidad7/E6.jsx")),
  "ejercicio-7": lazy(() => import("../pages/Unidad7/E7.jsx")),
  "ejercicio-8": lazy(() => import("../pages/Unidad7/E8.jsx")),
  "ejercicio-9": lazy(() => import("../pages/Unidad7/E9.jsx")),
  "ejercicio-10": lazy(() => import("../pages/Unidad7/E10.jsx")),
  "ejercicio-11": lazy(() => import("../pages/Unidad7/E11.jsx")),
  "ejercicio-12": lazy(() => import("../pages/Unidad7/E12.jsx")),
};

function Router7() {
  const { slug } = useParams();

  const EjercicioComponent = ejerciciosMap[slug];

  if (!EjercicioComponent) {
    return (
      <section className="bg-[#fafafa] max-w-270 mx-auto p-6">
        <h2 className="text-2xl font-semibold text-center mt-6">
          Ejercicio no encontrado
        </h2>
      </section>
    );
  }

  return (
    <Suspense
      fallback={
        <div className="text-center p-6 text-[#1d2554]">Cargando...</div>
      }
    >
      <EjercicioComponent />
    </Suspense>
  );
}

export default Router7;
