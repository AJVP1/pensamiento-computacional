import ExerciseLayout from "../../components/ExerciseLayout";
import CodeBox from "../../components/CodeBox";

function Ejercicio10() {
  return (
    <ExerciseLayout number={10}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Obtener una palabra e imprimir la cantidad de letras.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        palabra = <span className="function">input</span>("Ingresa una palabra:
        ")
        <br />
        <span className="function">print</span>&#40;"La cantidad de letras es:",
        <span className="function">len</span>&#40;palabra&#41;&#41;
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio10;
