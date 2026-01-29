import ExerciseLayout from "../../components/ExerciseLayout";
import CodeBox from "../../components/CodeBox";

function Ejercicio12() {
  return (
    <ExerciseLayout number={12}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Obtener una palabra, borrarle todas las 'a' e imprimirla por pantalla
        (pista: usar una función predefinida de Python).
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        palabra = <span className="function">input</span>("Ingresa una palabra:
        ")
        <br />
        palabra_sin_a = palabra.<span className="function">replace</span>(
        <span className="string">'a'</span>, <span className="string">''</span>)
        <br />
        <span className="function">print</span>&#40;"Palabra sin 'a':",
        palabra_sin_a&#41;
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio12;
