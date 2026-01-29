import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio5() {
  return (
    <ExerciseLayout number={5}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Crear un programa que le solicite al usuario 5 enteros y muestre por
        pantalla el promedio de ellos. Es muy común usar variables para acumular
        valores.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
    </ExerciseLayout>
  );
}

export default Ejercicio5;
