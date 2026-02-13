import { lazy, Suspense } from "react";
import { useParams } from "react-router-dom";

const ejerciciosMap = {
  "ejercicio-1": lazy(() => import("../pages/Unidad5/E1")),
  "ejercicio-2": lazy(() => import("../pages/Unidad5/E2")),
  "ejercicio-3": lazy(() => import("../pages/Unidad5/E3")),
  "ejercicio-4": lazy(() => import("../pages/Unidad5/E4")),
  "ejercicio-5": lazy(() => import("../pages/Unidad5/E5")),
  "ejercicio-6": lazy(() => import("../pages/Unidad5/E6")),
  "ejercicio-7": lazy(() => import("../pages/Unidad5/E7")),
  "ejercicio-8": lazy(() => import("../pages/Unidad5/E8")),
  "ejercicio-9": lazy(() => import("../pages/Unidad5/E9")),
  "ejercicio-10": lazy(() => import("../pages/Unidad5/E10")),
  "ejercicio-11": lazy(() => import("../pages/Unidad5/E11")),
  "ejercicio-12": lazy(() => import("../pages/Unidad5/E12")),
  "ejercicio-13": lazy(() => import("../pages/Unidad5/E13")),
  "ejercicio-14": lazy(() => import("../pages/Unidad5/E14")),
  "ejercicio-15": lazy(() => import("../pages/Unidad5/E15")),
  "ejercicio-16": lazy(() => import("../pages/Unidad5/E16")),
  "ejercicio-17": lazy(() => import("../pages/Unidad5/E17")),
  "ejercicio-18": lazy(() => import("../pages/Unidad5/E18")),
  "ejercicio-19": lazy(() => import("../pages/Unidad5/E19")),
  "ejercicio-20": lazy(() => import("../pages/Unidad5/E20")),
  "ejercicio-21": lazy(() => import("../pages/Unidad5/E21")),
  "ejercicio-22": lazy(() => import("../pages/Unidad5/E22")),
  "ejercicio-23": lazy(() => import("../pages/Unidad5/E23")),
  "ejercicio-24": lazy(() => import("../pages/Unidad5/E24")),
  "ejercicio-25": lazy(() => import("../pages/Unidad5/E25")),
  "ejercicio-26": lazy(() => import("../pages/Unidad5/E26")),
  "ejercicio-27": lazy(() => import("../pages/Unidad5/E27")),
  "ejercicio-28": lazy(() => import("../pages/Unidad5/E28")),
  "ejercicio-29": lazy(() => import("../pages/Unidad5/E29")),
};

function Router5() {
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

export default Router5;
