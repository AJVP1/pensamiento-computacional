import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio8() {
  return (
    <ExerciseLayout number={8}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Crear una función que reciba dos enteros y que retorne (devuelva) el
        resto y el cociente.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        <span className="keyword">def</span> resto_cociente(a, b): <br />
        &nbsp;&nbsp;&nbsp;&nbsp;resto = a % b <br />
        &nbsp;&nbsp;&nbsp;&nbsp;cociente = a // b <br />
        &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">return</span> resto,
        cociente
        <br />
        <br />
        r, c = resto_cociente(<span className="number">10</span>,
        <span className="number"> 3</span>) <br />
        <span className="comment">
          # r ahora contiene 1 (el resto) y c contiene 3 (el cociente)
        </span>
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio8;
