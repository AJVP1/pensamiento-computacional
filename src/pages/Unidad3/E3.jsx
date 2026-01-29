import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio3() {
  return (
    <ExerciseLayout number={3}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Crear un programa que le solicite al usuario un entero y determine si es
        par, mostrando por pantalla un mensaje que indique el resultado. Para
        determinar si un número es par o impar, se puede determinar con el uso
        del operador %, les dejamos a ustedes el cómo.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
    </ExerciseLayout>
  );
}

export default Ejercicio3;
