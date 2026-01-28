import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio1() {
  return (
    <ExerciseLayout number={1}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Se tiene que explicar a una máquina exactamente cómo servir un vaso de
        jugo (de los que vienen en cartón) de la heladera. Recordando la
        definición de algoritmo, hacer una descripción paso a paso de lo que se
        tiene que hacer y usar para lograr el objetivo. Pista: No vas a
        necesitar nada de código en este ejercicio, sólo nombrar los pasos.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <ol className="list-decimal list-inside mt-2 space-y-1">
        <li>Abrir la heladera.</li>
        <li>Sacar el cartón de jugo.</li>
        <li>Cerrar la heladera.</li>
        <li>Abrir el cartón de jugo.</li>
        <li>Tomar un vaso limpio.</li>
        <li>Verter el jugo del cartón en el vaso hasta llenarlo.</li>
        <li>Colocar el cartón de jugo de vuelta en la heladera.</li>
        <li>Servir el vaso de jugo.</li>
      </ol>
    </ExerciseLayout>
  );
}

export default Ejercicio1;
