import CodeBox from "../../components/CodeBox";
import ExerciseLayout from "../../components/ExerciseLayout";

function Ejercicio12() {
  return (
    <ExerciseLayout number={12}>
      <h3 className="text-2xl font-semibold mt-4">Enunciado</h3>
      <p className="mt-2">
        Escribir la expresión para saber si un número es más grande que otro.
        Guardarla en una variable de tipo bool e imprimirla por pantalla para
        ver su valor.
      </p>

      <h3 className="text-2xl font-semibold mt-4">Solución</h3>
      <CodeBox title="Python">
        esMayor = 5 &gt; 3<br />
        <span className="function">print</span>(esMayor)
      </CodeBox>
    </ExerciseLayout>
  );
}

export default Ejercicio12;
