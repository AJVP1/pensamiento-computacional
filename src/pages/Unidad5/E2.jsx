import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio2() {
  return (
    <ExerciseLayout number={2}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Con la lista del punto anterior, usar la función len() para averiguar su
        longitud, e imprimirla.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        lista = <span className="function">list</span>(
        <span className="function">range</span>(1, 11))
        <br />
        longitud = <span className="function">len</span>(lista)
        <br />
        <span className="function">print</span>(longitud)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio2;
