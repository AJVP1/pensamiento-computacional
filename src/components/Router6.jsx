import { lazy, Suspense } from "react";
import { useParams } from "react-router-dom";

const ejerciciosMap = {
  "ejercicio-1": lazy(() => import("../pages/Unidad6/E1")),
  "ejercicio-2": lazy(() => import("../pages/Unidad6/E2")),
  "ejercicio-3": lazy(() => import("../pages/Unidad6/E3")),
  "ejercicio-4": lazy(() => import("../pages/Unidad6/E4")),
  "ejercicio-5": lazy(() => import("../pages/Unidad6/E5")),
  "ejercicio-6": lazy(() => import("../pages/Unidad6/E6")),
  "ejercicio-7": lazy(() => import("../pages/Unidad6/E7")),
  "ejercicio-8": lazy(() => import("../pages/Unidad6/E8")),
  "ejercicio-9": lazy(() => import("../pages/Unidad6/E9")),
  "ejercicio-10": lazy(() => import("../pages/Unidad6/E10")),
  "ejercicio-11": lazy(() => import("../pages/Unidad6/E11")),
  "ejercicio-12": lazy(() => import("../pages/Unidad6/E12")),
  "ejercicio-13": lazy(() => import("../pages/Unidad6/E13")),
  "ejercicio-14": lazy(() => import("../pages/Unidad6/E14")),
  "ejercicio-15": lazy(() => import("../pages/Unidad6/E15")),
  "ejercicio-16": lazy(() => import("../pages/Unidad6/E16")),
};

function Router6() {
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

export default Router6;
