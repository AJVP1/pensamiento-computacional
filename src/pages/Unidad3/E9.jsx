import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio9() {
  return (
    <ExerciseLayout number={9}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Pedirle nombre y apellido por separado e imprimir “Apellido, Nombre”.
        Este proceso se llama concatenar cadenas.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
    </ExerciseLayout>
  );
}

export default Ejercicio9;
