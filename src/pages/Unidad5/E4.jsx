import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio4() {
  return (
    <ExerciseLayout number={4}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Ordenar la secuencia del ejercicio anterior, e imprimirla por pantalla.
        (ver funciones de listas)
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        secuencia = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5]
        <br />
        secuencia.sort()
        <br />
        <span className="function">print</span>(secuencia)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio4;
