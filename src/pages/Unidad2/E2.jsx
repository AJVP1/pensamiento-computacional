import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio2() {
  return (
    <ExerciseLayout number={2}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Se tiene que explicar a una máquina exactamente cómo hacer una tostada
        con queso, pensá qué ingredientes se necesitan con sus cantidades, cómo
        tiene que ser el espacio de trabajo y los elementos que va a necesitar
        usar . Recordando la definición de algoritmo, hacer una descripción paso
        a paso de lo que se tiene que hacer y usar para hacer una tostada con
        queso. Pista: No vas a necesitar nada de código en este ejercicio, sólo
        nombrar los pasos.
      </p>
      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <ol className="list-decimal list-inside mt-2 space-y-1">
        <li>Reunir los ingredientes: pan, queso, manteca (opcional).</li>
        <li>Colocar una rebanada de pan en una tostadora o sartén.</li>
        <li>Si se usa manteca, untar una fina capa en un lado del pan.</li>
        <li>Colocar una o dos rebanadas de queso sobre el pan.</li>
        <li>
          Si se usa tostadora, cerrar la tapa y ajustar el nivel de tostado.
        </li>
        <li>
          Si se usa sartén, cubrir con una tapa y cocinar a fuego medio-bajo.
        </li>
        <li>
          Esperar hasta que el pan esté dorado y el queso derretido
          (aproximadamente 3-5 minutos).
        </li>
        <li>Retirar la tostada con queso de la tostadora o sartén.</li>
        <li>
          Colocar la tostada en un plato y dejar enfriar un poco antes de comer.
        </li>
      </ol>
    </ExerciseLayout>
  );
}

export default Ejercicio2;
