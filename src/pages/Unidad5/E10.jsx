import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio10() {
  return (
    <ExerciseLayout number={10}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Crear una lista que contenga los números del 1 al 10, luego recorrerla y
        guardar en otra lista esos números elevados al cuadrado.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        lista = <span className="function">list</span>(
        <span className="function">range</span>(1, 11))
        <br />
        <br />
        cuadrados = []
        <br />
        <br />
        <span className="keyword">for</span> numero{" "}
        <span className="keyword">in</span> lista:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;cuadrados.append(numero ** 2)
        <br />
        <br />
        <span className="function">print</span>(cuadrados)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio10;
