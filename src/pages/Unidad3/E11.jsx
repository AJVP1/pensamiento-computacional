import ExerciseLayout from "../../components/ExerciseLayout";
import CodeBox from "../../components/CodeBox";

function Ejercicio11() {
  return (
    <ExerciseLayout number={11}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Obtener una palabra e imprimir los primeros 5 caracteres (pista: slicear
        la palabra).
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        palabra = <span className="function">input</span>("Ingresa una palabra:
        ")
        <br />
        primeros_cinco = palabra[<span className="number">0</span>:
        <span className="number">5</span>]
        <br />
        <span className="function">print</span>&#40;"Los primeros 5 caracteres
        son:", primeros_cinco&#41;
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio11;
